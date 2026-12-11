import { NextResponse } from "next/server";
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
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as LeadMagnetPayload | null;

  if (!body || typeof body.name !== "string" || typeof body.email !== "string" || typeof body.resource !== "string") {
    return NextResponse.json({ success: false, message: "Missing required fields." }, { status: 400 });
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
