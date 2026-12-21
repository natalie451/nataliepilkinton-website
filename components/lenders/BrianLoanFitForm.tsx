"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { brianLupton } from "@/lib/content/academy/providers";
import { BRIAN_GOALS, BRIAN_LOANS, BRIAN_SQUEEZE_RESOURCE, BRIAN_TIMELINES } from "@/lib/leads/brianSqueezeOptions";
import { submitLead } from "@/lib/leads/submit";

const inputClasses =
  "w-full p-md border border-gray-light rounded-xs text-base font-sans bg-white text-navy focus:outline-none focus:border-blue focus:shadow-[0_0_0_3px_rgba(10,26,51,0.12)]";

export function BrianLoanFitForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const firstName = String(form.get("firstName") || "").trim();
    const lastName = String(form.get("lastName") || "").trim();
    const result = await submitLead({
      name: `${firstName} ${lastName}`.trim(),
      firstName,
      lastName,
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      goal: String(form.get("goal") || ""),
      loan: String(form.get("loan") || ""),
      timeline: String(form.get("timeline") || ""),
      consent: form.get("consent") === "yes",
      resource: BRIAN_SQUEEZE_RESOURCE,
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
      <div className="bg-cream text-navy rounded-xs p-lg">
        <h2 className="mt-0 text-2xl">Thanks. Brian can take the next step.</h2>
        <p>This is not a loan application and not an approval. You can choose any lender. Natalie is a REALTOR, not a lender.</p>
        <p>
          <span className="inline-flex max-w-full items-center rounded-xs bg-blue px-sm py-xs text-lg font-semibold leading-snug text-cream">
            {brianLupton.name}, NMLS #{brianLupton.nmls}, {brianLupton.company}, Company NMLS #{brianLupton.companyNmls}
          </span>
        </p>
        <div className="flex flex-wrap items-center gap-sm">
          <Button href={brianLupton.applyUrl} external>
            Apply with Brian
          </Button>
          <a href={brianLupton.cellHref} className="font-semibold underline underline-offset-2">
            Brian (cell) {brianLupton.cellDisplay}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white text-navy rounded-xs p-lg shadow-brand-md flex flex-col gap-lg">
      <p className="m-0">
        <span className="inline-flex max-w-full items-center rounded-xs bg-blue px-sm py-xs text-lg font-semibold leading-snug text-cream">
          {brianLupton.name}, NMLS #{brianLupton.nmls}, {brianLupton.company}, Company NMLS #{brianLupton.companyNmls}
        </span>
      </p>
      <fieldset className="m-0 border-0 p-0">
        <legend className="font-semibold mb-sm">What do you want to do?</legend>
        <div className="flex flex-col gap-xs">
          {BRIAN_GOALS.map((item) => (
            <label key={item.value} className="flex items-center gap-sm text-sm">
              <input type="radio" name="goal" value={item.value} required />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="m-0 border-0 p-0">
        <legend className="font-semibold mb-sm">Which loan are you asking about?</legend>
        <div className="flex flex-col gap-xs">
          {BRIAN_LOANS.map((item) => (
            <label key={item.value} className="flex items-center gap-sm text-sm">
              <input type="radio" name="loan" value={item.value} required />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="m-0 border-0 p-0">
        <legend className="font-semibold mb-sm">When do you want to move?</legend>
        <div className="flex flex-col gap-xs">
          {BRIAN_TIMELINES.map((item) => (
            <label key={item.value} className="flex items-center gap-sm text-sm">
              <input type="radio" name="timeline" value={item.value} required />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-2 max-md:grid-cols-1 gap-md">
        <label className="text-sm">
          First name
          <input name="firstName" type="text" required autoComplete="given-name" className={`${inputClasses} mt-xs`} />
        </label>
        <label className="text-sm">
          Last name
          <input name="lastName" type="text" required autoComplete="family-name" className={`${inputClasses} mt-xs`} />
        </label>
      </div>
      <label className="text-sm">
        Email
        <input name="email" type="email" required autoComplete="email" className={`${inputClasses} mt-xs`} />
      </label>
      <label className="text-sm">
        Phone
        <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={`${inputClasses} mt-xs`} />
      </label>
      <label className="flex items-start gap-sm text-sm">
        <input type="checkbox" name="consent" value="yes" required className="mt-1" />
        <span>
          I agree Natalie may share this with Brian Lupton, NMLS #{brianLupton.nmls}, at HomeRock Mortgage so he can follow up. This is not a loan application or an approval. I can choose any lender.
        </span>
      </label>
      <input type="text" name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] w-px h-px opacity-0" />
      <div>
        <p className="m-0 mb-md">
          <span className="inline-flex max-w-full items-center rounded-xs bg-blue px-sm py-xs text-lg font-semibold leading-snug text-cream">
            {brianLupton.name}, NMLS #{brianLupton.nmls}, {brianLupton.company}, Company NMLS #{brianLupton.companyNmls}
          </span>
        </p>
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending..." : "Find my loan fit"}
        </Button>
      </div>
      {status === "error" && (
        <p className="text-sm mb-0" role="alert">
          {message}
        </p>
      )}
      <p className="text-xs text-gray-dark mb-0">Natalie is a REALTOR, not a lender. No rate is quoted here.</p>
    </form>
  );
}
