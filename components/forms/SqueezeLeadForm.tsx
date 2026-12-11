"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { submitLead } from "@/lib/leads/submit";
import {
  buyerAreas,
  buyerPriceRanges,
  buyerSqueezeNote,
  buyerSqueezeResource,
  buyerTimelines,
  sellerSqueezeNote,
  sellerSqueezeResource,
  sellerTimelines,
} from "@/lib/content/squeeze";

const inputClasses =
  "w-full min-h-11 px-md py-sm border border-gray-light rounded-xs text-base font-sans bg-white text-ink focus:outline-none focus:border-blue focus:shadow-[0_0_0_3px_rgba(10,26,51,0.12)]";

const labelClasses = "flex flex-col gap-xs text-sm font-semibold text-navy";

type SqueezeLeadFormProps = {
  variant: "buyer" | "seller";
};

export function SqueezeLeadForm({ variant }: SqueezeLeadFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [message, setMessage] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!submitted) return;
    successRef.current?.scrollIntoView({ block: "start" });
  }, [submitted]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const name = [form.get("firstName"), form.get("lastName")]
      .map((value) => String(value || "").trim())
      .filter(Boolean)
      .join(" ");
    const email = String(form.get("email") || "");
    const phone = String(form.get("phone") || "");
    const honeypot = String(form.get("company") || "");

    if (variant === "buyer") {
      const selected = form.getAll("areas").map((value) => String(value).trim()).filter(Boolean);
      const other = String(form.get("otherArea") || "").trim();
      const areas = other ? [...selected, other] : selected;
      const priceRange = String(form.get("priceRange") || "");
      const timeline = String(form.get("timeline") || "");
      if (areas.length === 0) {
        setStatus("error");
        setMessage("Choose at least one area.");
        return;
      }
      const result = await submitLead({
        name,
        email,
        phone,
        interest: "buyer",
        resource: buyerSqueezeResource,
        note: buyerSqueezeNote({ areas, priceRange, timeline }),
        details: {
          preferredAreas: areas.join(", "),
          priceRange,
          timeline,
        },
        honeypot,
      });
      if (!result.ok) {
        setStatus("error");
        setMessage(result.message);
        return;
      }
      setSubmitted(true);
      return;
    }

    const address = String(form.get("address") || "").trim();
    const timeline = String(form.get("timeline") || "");
    const notes = String(form.get("notes") || "").trim();
    const result = await submitLead({
      name,
      email,
      phone,
      address,
      interest: "seller",
      resource: sellerSqueezeResource,
      note: sellerSqueezeNote({ address, timeline, notes: notes || undefined }),
      details: {
        sellingTimeline: timeline,
        ...(notes ? { propertyNotes: notes } : {}),
      },
      honeypot,
    });
    if (!result.ok) {
      setStatus("error");
      setMessage(result.message);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div ref={successRef} className="scroll-mt-32 bg-cream border-l-4 border-blue p-lg rounded-xs" role="status">
        <p className="mb-0 text-gray-dark">
          {variant === "buyer"
            ? "Thanks. Natalie will follow up with a custom list matched to the areas, budget, and timeline you sent."
            : "Thanks. Natalie will follow up with a custom home value and neighborhood comp report. This form does not show an instant price."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative flex flex-col gap-md">
      {variant === "seller" ? (
        <label className={labelClasses}>
          Property address
          <input name="address" type="text" autoComplete="street-address" required className={inputClasses} />
        </label>
      ) : null}
      <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-md">
        <label className={labelClasses}>
          First name
          <input name="firstName" type="text" autoComplete="given-name" required className={inputClasses} />
        </label>
        <label className={labelClasses}>
          Last name
          <input name="lastName" type="text" autoComplete="family-name" required className={inputClasses} />
        </label>
      </div>
      <label className={labelClasses}>
        Email
        <input name="email" type="email" autoComplete="email" required className={inputClasses} />
      </label>
      <label className={labelClasses}>
        Phone
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required className={inputClasses} />
      </label>
      {variant === "buyer" ? <BuyerFields /> : <SellerFields />}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] w-px h-px opacity-0"
      />
      <Button type="submit" disabled={status === "submitting"} className="w-full">
        {status === "submitting" ? "Sending..." : variant === "buyer" ? "Get my home list" : "Get my home value"}
      </Button>
      {status === "error" && (
        <p className="text-sm text-red-700 mb-0" role="alert">
          {message}
        </p>
      )}
      <p className="mb-0 text-sm text-gray-dark">
        Natalie follows up by call, text, or email.{" "}
        <Link href="/privacy-policy" className="font-semibold text-blue underline underline-offset-2">
          Privacy policy
        </Link>
      </p>
    </form>
  );
}

function BuyerFields() {
  return (
    <>
      <fieldset className="border-0 p-0 m-0">
        <legend className="text-sm font-semibold text-navy mb-xs">Preferred areas</legend>
        <div className="grid grid-cols-2 gap-xs">
          {buyerAreas.map((area) => (
            <label key={area} className="flex min-h-11 items-center gap-xs text-sm font-medium text-ink">
              <input type="checkbox" name="areas" value={area} className="h-4 w-4 accent-blue" />
              {area}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={labelClasses}>
        Other area
        <input name="otherArea" type="text" maxLength={80} placeholder="Optional" className={inputClasses} />
      </label>
      <label className={labelClasses}>
        Target price range
        <select name="priceRange" required defaultValue="" className={inputClasses}>
          <option value="" disabled>
            Select a range
          </option>
          {buyerPriceRanges.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className={labelClasses}>
        Timeline
        <select name="timeline" required defaultValue="" className={inputClasses}>
          <option value="" disabled>
            Select timeline
          </option>
          {buyerTimelines.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}

function SellerFields() {
  return (
    <>
      <label className={labelClasses}>
        Selling timeline
        <select name="timeline" required defaultValue="" className={inputClasses}>
          <option value="" disabled>
            Select timeline
          </option>
          {sellerTimelines.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className={labelClasses}>
        Property notes
        <textarea
          name="notes"
          rows={3}
          maxLength={1000}
          placeholder="Optional. Updates, pool, acreage, or anything else Natalie should know."
          className={inputClasses}
        />
      </label>
    </>
  );
}
