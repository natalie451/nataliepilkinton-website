export type VendorSponsorSubmission = {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  category: string;
  website?: string;
  interest: string;
  honeypot?: string;
};

/** Browser helper for the vendor sponsorship squeeze form. */
export async function submitVendorSponsor(
  input: VendorSponsorSubmission,
): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const response = await fetch("/api/vendor-sponsor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const body = (await response.json().catch(() => null)) as { message?: string } | null;
    if (!response.ok) {
      return { ok: false, message: body?.message || "Something went wrong. Please try again." };
    }
    return { ok: true };
  } catch {
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}
