import { syncLeadToGhl, ghlConfigured, toE164 } from "./ghl";
import { classifyLead, crmSource, leadHashtag, leadSource, leadTags } from "./kinds";
import { isLeadInterest, type LeadInterest } from "./interests";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Digits only, when the number is long enough to be a real phone. */
export function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  return digits;
}

type CaptureInput = {
  name: string;
  email: string;
  resource: string;
  phone?: string;
  interest?: string;
  honeypot?: string;
  note?: string;
  address?: string;
  details?: Record<string, string>;
  tags?: string[];
  source?: string;
  /** Which configured deliveries to use. Defaults to both. */
  channels?: { ghl?: boolean; webhook?: boolean };
};

type CaptureResult = { ok: true } | { ok: false; status: number; message: string };

export async function captureLead(input: CaptureInput): Promise<CaptureResult> {
  const name = input.name.trim();
  const email = input.email.trim();
  const resource = input.resource.trim();
  const honeypot = input.honeypot?.trim() ?? "";
  const hashtag = leadHashtag(resource);
  const note = withHashtag(clip(input.note, 2000), hashtag);
  const address = clip(input.address, 200);
  const details = sanitizeLeadDetails(input.details);

  if (!name || name.length > 80 || !EMAIL_PATTERN.test(email) || email.length > 120 || !resource || resource.length > 80) {
    return { ok: false, status: 400, message: "Please provide a valid name and email." };
  }

  let phone: string | undefined;
  if (input.phone !== undefined && input.phone.trim() !== "") {
    const normalized = normalizePhone(input.phone);
    if (!normalized) {
      return { ok: false, status: 400, message: "Please provide a valid phone number." };
    }
    phone = normalized;
  }

  let interest: LeadInterest | undefined;
  if (input.interest !== undefined && input.interest.trim() !== "") {
    if (!isLeadInterest(input.interest)) {
      return { ok: false, status: 400, message: "Please choose buyer, seller, investor, agent, or podcast guest." };
    }
    interest = input.interest;
  }

  if (honeypot) return { ok: true };

  if (hashtag && !phone) {
    return { ok: false, status: 400, message: "Please provide a valid phone number." };
  }
  if (resource.trim().toLowerCase() === "seller-squeeze" && !address) {
    return { ok: false, status: 400, message: "Please provide the property address." };
  }

  const kind = classifyLead({ resource, interest });
  const webhookUrl = input.channels?.webhook === false ? undefined : process.env.LEAD_CAPTURE_WEBHOOK_URL?.trim();
  const boldtrailUrl = process.env.BOLDTRAIL_WEBHOOK_URL?.trim();
  const sendGhl = input.channels?.ghl !== false && ghlConfigured();

  if (!sendGhl && !webhookUrl && !boldtrailUrl) {
    console.error(
      "Lead capture is not configured. Set GoHighLevel keys, LEAD_CAPTURE_WEBHOOK_URL, or BOLDTRAIL_WEBHOOK_URL.",
    );
    return { ok: false, status: 503, message: "This form is not available right now." };
  }

  const deliveries: Promise<boolean>[] = [];
  if (sendGhl) {
    deliveries.push(
      syncLeadToGhl({
        name,
        email,
        phone,
        resource,
        kind,
        note,
        address,
        tags: input.tags,
        source: input.source,
      }).catch((error: unknown) => {
        console.error("GoHighLevel lead sync failed.", error instanceof Error ? error.message : "unknown error");
        return false;
      }),
    );
  }
  if (webhookUrl) {
    deliveries.push(
      postJson(
        webhookUrl,
        {
          name,
          email,
          resource,
          honeypot: "",
          interest: kind,
          source: leadSource(resource),
          ...(phone ? { phone } : {}),
          ...(note ? { note } : {}),
          ...(address ? { address } : {}),
          ...(hashtag ? { hashtag } : {}),
          ...(details ? { details } : {}),
        },
        "Lead webhook",
      ),
    );
  }
  if (boldtrailUrl) {
    deliveries.push(
      postJson(
        boldtrailUrl,
        {
          name,
          email,
          phone: phone ? toE164(phone) : "",
          source: input.source ?? crmSource(resource),
          hashtag: hashtag ?? "",
          tags: [...new Set([...leadTags(kind, resource), ...(input.tags ?? [])])].map((tag) => tag.slice(0, 50)),
          details: {
            resource,
            interest: kind,
            ...(address ? { address } : {}),
            ...(note ? { note } : {}),
            ...(details ?? {}),
          },
        },
        "BoldTrail webhook",
      ),
    );
  }

  const results = await Promise.all(deliveries);
  if (results.some(Boolean)) return { ok: true };

  return { ok: false, status: 502, message: "Something went wrong. Please try again." };
}

function clip(value: string | undefined, max: number) {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, max);
}

function withHashtag(note: string | undefined, hashtag: string | undefined) {
  if (!hashtag) return note;
  if (!note) return hashtag;
  if (note.includes(hashtag)) return note;
  return `${hashtag}\n${note}`;
}

const DETAIL_KEY = /^[a-z][a-zA-Z0-9]{0,40}$/;

/** Keeps optional form fields as short strings. Drops anything else. */
export function sanitizeLeadDetails(value: unknown): Record<string, string> | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const details: Record<string, string> = {};
  for (const [key, item] of Object.entries(value)) {
    if (Object.keys(details).length >= 12) break;
    if (!DETAIL_KEY.test(key) || typeof item !== "string") continue;
    const trimmed = item.trim().slice(0, 500);
    if (trimmed) details[key] = trimmed;
  }
  return Object.keys(details).length ? details : undefined;
}

async function postJson(webhookUrl: string, body: unknown, label: string) {
  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(`${label} failed (${response.status}).`);
      return false;
    }
    return true;
  } catch (error) {
    console.error(`${label} failed.`, error instanceof Error ? error.message : "unknown error");
    return false;
  }
}
