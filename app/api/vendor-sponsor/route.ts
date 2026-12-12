import { NextResponse } from "next/server";
import { captureVendorSponsor } from "@/lib/leads/vendorSponsor";

export const maxDuration = 30;

type VendorPayload = {
  name?: unknown;
  companyName?: unknown;
  email?: unknown;
  phone?: unknown;
  category?: unknown;
  website?: unknown;
  interest?: unknown;
  honeypot?: unknown;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as VendorPayload | null;
  if (!body) {
    return NextResponse.json({ success: false, message: "Missing required fields." }, { status: 400 });
  }

  const result = await captureVendorSponsor({
    name: typeof body.name === "string" ? body.name : "",
    companyName: typeof body.companyName === "string" ? body.companyName : "",
    email: typeof body.email === "string" ? body.email : "",
    phone: typeof body.phone === "string" ? body.phone : "",
    category: typeof body.category === "string" ? body.category : "",
    website: typeof body.website === "string" ? body.website : "",
    interest: typeof body.interest === "string" ? body.interest : "",
    honeypot: typeof body.honeypot === "string" ? body.honeypot : "",
  });

  if (!result.ok) {
    return NextResponse.json({ success: false, message: result.message }, { status: result.status });
  }

  return NextResponse.json({ success: true });
}
