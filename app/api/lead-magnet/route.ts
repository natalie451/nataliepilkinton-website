import { NextResponse } from "next/server";
import { BRIAN_SQUEEZE_RESOURCE, forwardBrianSqueeze, readBrianSqueeze } from "@/lib/leads/brianSqueeze";
import { captureLead, sanitizeLeadDetails } from "@/lib/leads/capture";

export const maxDuration = 30;

type LeadMagnetPayload = {
  name?: unknown;
  email?: unknown;
  resource?: unknown;
  phone?: unknown;
  interest?: unknown;
  honeypot?: unknown;
  note?: unknown;
  address?: unknown;
  details?: unknown;
  firstName?: unknown;
  lastName?: unknown;
  goal?: unknown;
  loan?: unknown;
  timeline?: unknown;
  consent?: unknown;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as LeadMagnetPayload | null;

  if (!body || typeof body.name !== "string" || typeof body.email !== "string" || typeof body.resource !== "string") {
    return NextResponse.json({ success: false, message: "Missing required fields." }, { status: 400 });
  }

  if (body.resource.trim() === BRIAN_SQUEEZE_RESOURCE) {
    const parsed = readBrianSqueeze({
      firstName: typeof body.firstName === "string" ? body.firstName : "",
      lastName: typeof body.lastName === "string" ? body.lastName : "",
      email: body.email,
      phone: typeof body.phone === "string" ? body.phone : "",
      goal: typeof body.goal === "string" ? body.goal : "",
      loan: typeof body.loan === "string" ? body.loan : "",
      timeline: typeof body.timeline === "string" ? body.timeline : "",
      consent: body.consent === true,
    });
    if (!parsed.ok) {
      return NextResponse.json({ success: false, message: parsed.message }, { status: 400 });
    }

    const honeypot = typeof body.honeypot === "string" ? body.honeypot.trim() : "";
    const result = await captureLead({
      name: parsed.lead.name,
      email: parsed.lead.email,
      resource: BRIAN_SQUEEZE_RESOURCE,
      phone: parsed.lead.phone,
      interest: parsed.lead.interest,
      honeypot,
      note: parsed.lead.note,
      tags: parsed.lead.tags,
      source: "lender-squeeze",
    });

    if (result.ok && !honeypot) await forwardBrianSqueeze(parsed.lead);

    if (!result.ok) {
      return NextResponse.json({ success: false, message: result.message }, { status: result.status });
    }
    return NextResponse.json({ success: true });
  }

  const result = await captureLead({
    name: body.name,
    email: body.email,
    resource: body.resource,
    phone: typeof body.phone === "string" ? body.phone : undefined,
    interest: typeof body.interest === "string" ? body.interest : undefined,
    honeypot: typeof body.honeypot === "string" ? body.honeypot : "",
    note: typeof body.note === "string" ? body.note : undefined,
    address: typeof body.address === "string" ? body.address : undefined,
    details: sanitizeLeadDetails(body.details),
  });

  if (!result.ok) {
    return NextResponse.json({ success: false, message: result.message }, { status: result.status });
  }

  return NextResponse.json({ success: true });
}
