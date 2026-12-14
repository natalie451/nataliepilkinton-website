import { captureLead, normalizePhone } from "./capture";
import { ghlConfigured, syncLeadToGhl, toE164 } from "./ghl";
import { isSponsorInterest, isVendorCategory } from "./vendorSponsorOptions";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESOURCE = "vendor-sponsor-squeeze";

const GHL_TAGS = [
  "vendor-sponsor-squeeze",
  "investor-vendor-inquiry",
  "vendor-sponsor",
  "advertise-to-investors",
];

export type VendorSponsorInput = {
  name?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  category?: string;
  website?: string;
  interest?: string;
  honeypot?: string;
};

type CaptureResult = { ok: true } | { ok: false; status: number; message: string };

export async function captureVendorSponsor(input: VendorSponsorInput): Promise<CaptureResult> {
  const name = input.name?.trim() ?? "";
  const companyName = input.companyName?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const category = input.category?.trim() ?? "";
  const interest = input.interest?.trim() ?? "";
  const honeypot = input.honeypot?.trim() ?? "";
  const website = cleanWebsite(input.website ?? "");

  if (!name || name.length > 80 || !companyName || companyName.length > 120) {
    return { ok: false, status: 400, message: "Please provide your name and company." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    return { ok: false, status: 400, message: "Please provide a valid business email." };
  }
  if (!isVendorCategory(category) || !isSponsorInterest(interest)) {
    return { ok: false, status: 400, message: "Please choose a category and what you want to sponsor." };
  }
  if (website === null) {
    return { ok: false, status: 400, message: "Please provide a valid website, or leave it blank." };
  }

  const phoneRaw = input.phone?.trim() ?? "";
  if (!phoneRaw) {
    return { ok: false, status: 400, message: "Please provide a phone number." };
  }
  const phone = normalizePhone(phoneRaw);
  if (!phone) {
    return { ok: false, status: 400, message: "Please provide a valid phone number." };
  }

  if (honeypot) return { ok: true };

  const [firstName, ...rest] = name.split(/\s+/);
  const lastName = rest.join(" ");
  const note = [
    "Vendor sponsorship inquiry",
    `Company: ${companyName}`,
    `Category: ${category}`,
    `Website: ${website || "not provided"}`,
    `Interest: ${interest}`,
    "Source: vendor-sponsor-squeeze",
  ].join("\n");

  const ghl = ghlConfigured();
  const leadWebhook = process.env.LEAD_CAPTURE_WEBHOOK_URL?.trim() ?? "";
  const vendorWebhook = process.env.CLOSER_CONTROL_VENDOR_WEBHOOK_URL?.trim() ?? "";

  if (!ghl && !leadWebhook && !vendorWebhook) {
    console.error(
      "Vendor sponsor form is not configured. Set GoHighLevel keys, LEAD_CAPTURE_WEBHOOK_URL, or CLOSER_CONTROL_VENDOR_WEBHOOK_URL.",
    );
    return { ok: false, status: 503, message: "This form is not available right now." };
  }

  const deliveries: Promise<boolean>[] = [];

  if (ghl) {
    deliveries.push(
      syncLeadToGhl({
        name,
        email,
        phone,
        resource: RESOURCE,
        kind: "general",
        note,
        companyName,
        website: website || undefined,
        tags: GHL_TAGS,
        source: RESOURCE,
      }).catch((error: unknown) => {
        console.error("GoHighLevel vendor lead failed.", error instanceof Error ? error.message : "unknown error");
        return false;
      }),
    );
  }

  if (leadWebhook) {
    deliveries.push(
      captureLead({
        name,
        email,
        phone,
        resource: RESOURCE,
        note,
        honeypot: "",
        channels: { ghl: false, webhook: true },
      }).then((result) => result.ok),
    );
  }

  if (vendorWebhook) {
    deliveries.push(
      postVendorWebhook(vendorWebhook, {
        firstName,
        lastName,
        name,
        companyName,
        email,
        phone: toE164(phone),
        category,
        website,
        interest,
        source: RESOURCE,
        tags: ["vendor-sponsor", "advertise-to-investors"],
      }),
    );
  }

  const results = await Promise.all(deliveries);
  if (results.some(Boolean)) return { ok: true };
  return { ok: false, status: 502, message: "Something went wrong. Please try again." };
}

function cleanWebsite(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.length > 200 || /\s/.test(trimmed)) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed);
  const bareDomain = /^[a-z0-9.-]+\.[a-z]{2,}(\/\S*)?$/i.test(trimmed);
  if (!withProtocol && !bareDomain) return null;
  return trimmed;
}

async function postVendorWebhook(
  webhookUrl: string,
  payload: {
    firstName: string;
    lastName: string;
    name: string;
    companyName: string;
    email: string;
    phone: string;
    category: string;
    website: string;
    interest: string;
    source: "vendor-sponsor-squeeze";
    tags: ["vendor-sponsor", "advertise-to-investors"];
  },
) {
  if (!/^https:\/\//i.test(webhookUrl)) {
    console.error("CLOSER_CONTROL_VENDOR_WEBHOOK_URL must be an https URL.");
    return false;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(`Closer Control vendor webhook failed (${response.status}).`);
      return false;
    }
    return true;
  } catch (error) {
    console.error("Closer Control vendor webhook failed.", error instanceof Error ? error.message : "unknown error");
    return false;
  }
}
