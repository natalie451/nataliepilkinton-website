"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { relocationGuidePath, relocationGuideStorageKey } from "@/lib/content/relocation";
import { submitLead } from "@/lib/leads/submit";

const inputClasses =
  "w-full p-md border border-gray-light rounded-xs text-base font-sans bg-white text-navy focus:outline-none focus:border-blue focus:shadow-[0_0_0_3px_rgba(26,79,191,0.1)]";

const timelines = [
  "Already in the area",
  "Within 30 days",
  "1 to 3 months",
  "3 to 6 months",
  "6 to 12 months",
  "More than a year",
  "Not sure yet",
];

const unlockListeners = new Set<() => void>();

export function markRelocationGuideUnlocked() {
  window.sessionStorage.setItem(relocationGuideStorageKey, "1");
  unlockListeners.forEach((listener) => listener());
}

export function subscribeRelocationGuide(listener: () => void) {
  unlockListeners.add(listener);
  return () => unlockListeners.delete(listener);
}

export function relocationGuideIsUnlocked() {
  return window.sessionStorage.getItem(relocationGuideStorageKey) === "1";
}

export function RelocationGuideForm({ sourcePath }: { sourcePath: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = new FormData(event.currentTarget);
    const movingFrom = String(form.get("movingFrom") || "").trim();
    const timeline = String(form.get("timeline") || "").trim();
    const notes = String(form.get("notes") || "").trim();
    const note = [
      "Free North Houston Relocation Guide.",
      `Moving from: ${movingFrom}.`,
      `Timeline: ${timeline}.`,
      notes ? `Notes: ${notes}.` : "",
      `Page: ${sourcePath}.`,
    ]
      .filter(Boolean)
      .join(" ");

    const result = await submitLead({
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      interest: "buyer",
      resource: "relocation-guide",
      note,
      honeypot: String(form.get("company") || ""),
    });

    if (!result.ok) {
      setStatus("error");
      setMessage(result.message);
      return;
    }

    markRelocationGuideUnlocked();
    if (window.location.pathname !== relocationGuidePath) {
      router.push(relocationGuidePath);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-md">
      <label className="flex flex-col gap-xs text-sm font-semibold text-navy">
        Name
        <input type="text" name="name" autoComplete="name" required maxLength={80} className={inputClasses} />
      </label>
      <label className="flex flex-col gap-xs text-sm font-semibold text-navy">
        Email
        <input type="email" name="email" autoComplete="email" required maxLength={120} className={inputClasses} />
      </label>
      <label className="flex flex-col gap-xs text-sm font-semibold text-navy">
        Phone
        <input type="tel" name="phone" autoComplete="tel" inputMode="tel" required className={inputClasses} />
      </label>
      <label className="flex flex-col gap-xs text-sm font-semibold text-navy">
        Moving from
        <input type="text" name="movingFrom" required maxLength={120} className={inputClasses} />
      </label>
      <label className="flex flex-col gap-xs text-sm font-semibold text-navy">
        Timeline
        <select name="timeline" required defaultValue="" className={inputClasses}>
          <option value="" disabled>
            Select a timeline
          </option>
          {timelines.map((timeline) => (
            <option key={timeline} value={timeline}>
              {timeline}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-xs text-sm font-semibold text-navy">
        Notes
        <textarea name="notes" rows={3} maxLength={1000} className={inputClasses} />
      </label>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] w-px h-px opacity-0"
      />
      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Get the free guide"}
      </Button>
      <p className="mb-0 text-sm text-gray-dark">
        Natalie will follow up at the email or phone you enter. She is a REALTOR, not a lender.
      </p>
      {status === "error" && <p className="text-sm text-red-700 mb-0">{message}</p>}
    </form>
  );
}
