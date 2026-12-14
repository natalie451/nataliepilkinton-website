"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { submitVendorSponsor } from "@/lib/leads/submitVendor";
import { SPONSOR_INTERESTS, VENDOR_CATEGORIES } from "@/lib/leads/vendorSponsorOptions";

const inputClasses =
  "w-full p-md border border-gray-light rounded-xs text-base font-sans bg-white text-navy focus:outline-none focus:border-blue focus:shadow-[0_0_0_3px_rgba(10,26,51,0.12)]";

export function VendorSponsorForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const result = await submitVendorSponsor({
      name: String(form.get("name") || ""),
      companyName: String(form.get("companyName") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      category: String(form.get("category") || ""),
      website: String(form.get("website") || ""),
      interest: String(form.get("interest") || ""),
      honeypot: String(form.get("fax") || ""),
    });

    if (!result.ok) {
      setStatus("error");
      setMessage(result.message);
      return;
    }
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="bg-cream border-l-4 border-blue p-lg rounded-xs">
        <p className="text-navy mb-0">
          Thanks. Natalie will follow up about sponsorship options that are open. This is an advertising inquiry, not a loan partnership.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white text-navy rounded-xs p-lg shadow-brand-md flex flex-col gap-md">
      <p className="font-semibold m-0">Tell Natalie what you want to sponsor</p>
      <label className="text-sm">
        Contact name
        <input name="name" type="text" required autoComplete="name" className={`${inputClasses} mt-xs`} />
      </label>
      <label className="text-sm">
        Company name
        <input name="companyName" type="text" required autoComplete="organization" className={`${inputClasses} mt-xs`} />
      </label>
      <label className="text-sm">
        Business email
        <input name="email" type="email" required autoComplete="email" className={`${inputClasses} mt-xs`} />
      </label>
      <label className="text-sm">
        Phone
        <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={`${inputClasses} mt-xs`} />
      </label>
      <label className="text-sm">
        Vendor category
        <select name="category" required defaultValue="" className={`${inputClasses} mt-xs`}>
          <option value="" disabled>
            Select a category
          </option>
          {VENDOR_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm">
        Website URL
        <input name="website" type="text" inputMode="url" autoComplete="url" placeholder="Optional" className={`${inputClasses} mt-xs`} />
      </label>
      <label className="text-sm">
        Sponsorship interest
        <select name="interest" required defaultValue="" className={`${inputClasses} mt-xs`}>
          <option value="" disabled>
            What do you want?
          </option>
          {SPONSOR_INTERESTS.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </label>
      <input type="text" name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] w-px h-px opacity-0" />
      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Request sponsorship details"}
      </Button>
      {status === "error" && (
        <p className="text-sm mb-0" role="alert">
          {message}
        </p>
      )}
      <p className="text-xs text-gray-dark mb-0">
        Natalie is a REALTOR, not a lender. A sponsorship is advertising. It is not an endorsement of a rate, a loan program, or a result.
      </p>
    </form>
  );
}
