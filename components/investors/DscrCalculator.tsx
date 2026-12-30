"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { submitLead } from "@/lib/leads/submit";
import { computeDscr, formatMoney, formatRatio, loanFromPrice, parseNumber } from "@/lib/investors/dscrMath";

const inputClasses =
  "w-full p-md border border-gray-medium rounded-none text-base font-sans bg-white text-navy focus:outline-none focus:border-blue";

const terms = [15, 20, 25, 30];

type Mode = "price" | "loan";

export function DscrCalculator({ showEmail = false }: { showEmail?: boolean }) {
  const [mode, setMode] = useState<Mode>("price");
  const [rent, setRent] = useState("");
  const [price, setPrice] = useState("");
  const [down, setDown] = useState("");
  const [loan, setLoan] = useState("");
  const [rate, setRate] = useState("");
  const [term, setTerm] = useState("");
  const [taxes, setTaxes] = useState("");
  const [insurance, setInsurance] = useState("");
  const [hoa, setHoa] = useState("");
  const [emailStatus, setEmailStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [emailMessage, setEmailMessage] = useState("");

  const parsed = useMemo(() => {
    const monthlyRent = parseNumber(rent);
    const annualInterestPercent = parseNumber(rate);
    const termYears = parseNumber(term);
    const annualTaxes = parseNumber(taxes);
    const annualInsurance = parseNumber(insurance);
    const monthlyHoa = hoa.trim() === "" ? 0 : parseNumber(hoa);
    const purchasePrice = parseNumber(price);
    const downPaymentPercent = parseNumber(down);
    const typedLoan = parseNumber(loan);

    let loanAmount: number | null = null;
    if (mode === "loan") loanAmount = typedLoan;
    else if (purchasePrice !== null && downPaymentPercent !== null) loanAmount = loanFromPrice(purchasePrice, downPaymentPercent);

    return { monthlyRent, annualInterestPercent, termYears, annualTaxes, annualInsurance, monthlyHoa, loanAmount };
  }, [rent, rate, term, taxes, insurance, hoa, price, down, loan, mode]);

  const ready =
    parsed.monthlyRent !== null &&
    parsed.loanAmount !== null &&
    parsed.annualInterestPercent !== null &&
    rate.trim() !== "" &&
    parsed.termYears !== null &&
    parsed.annualTaxes !== null &&
    parsed.annualInsurance !== null &&
    parsed.monthlyHoa !== null;

  const result = ready
    ? computeDscr({
        monthlyRent: parsed.monthlyRent as number,
        loanAmount: parsed.loanAmount as number,
        annualInterestPercent: parsed.annualInterestPercent as number,
        termYears: parsed.termYears as number,
        annualTaxes: parsed.annualTaxes as number,
        annualInsurance: parsed.annualInsurance as number,
        monthlyHoa: parsed.monthlyHoa as number,
      })
    : null;

  const rateWarning = rate.trim() !== "" && (parsed.annualInterestPercent === null || parsed.annualInterestPercent > 30);

  async function sendEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!result || parsed.loanAmount === null || parsed.annualInterestPercent === null) {
      setEmailStatus("error");
      setEmailMessage("Enter your numbers, including your own rate estimate, before sending.");
      return;
    }
    setEmailStatus("submitting");
    setEmailMessage("");
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const note = [
      "DSCR calculator snapshot. Educational estimate only. The interest rate was entered by the visitor and is not a quote.",
      `Monthly rent: ${rent}`,
      `Mode: ${mode}`,
      `Purchase price: ${price || "n/a"}`,
      `Down payment %: ${down || "n/a"}`,
      `Loan amount: ${formatMoney(parsed.loanAmount)}`,
      `Visitor-entered rate: ${parsed.annualInterestPercent}%`,
      `Term years: ${term}`,
      `Annual taxes: ${taxes}`,
      `Annual insurance: ${insurance}`,
      `Monthly HOA: ${hoa || "0"}`,
      `Monthly PITIA: ${formatMoney(result.pitia)}`,
      `DSCR: ${formatRatio(result.dscr)}`,
      "Asked for Texas rentals that pencil for DSCR.",
    ].join("\n");

    const sent = await submitLead({
      name,
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      interest: "investor",
      resource: "dscr-calculator",
      note,
      honeypot: String(form.get("fax") || ""),
    });

    if (!sent.ok) {
      setEmailStatus("error");
      setEmailMessage(sent.message);
      return;
    }
    setEmailStatus("sent");
  }

  return (
    <div className="bg-white border border-gray-medium rounded-none p-lg">
      <p className="text-sm font-semibold text-navy mt-0">
        Educational estimate only. Natalie Pilkinton is a REALTOR, not a lender. Enter your own rate estimate.
      </p>
      <div className="flex flex-wrap gap-sm mb-lg" role="group" aria-label="How to enter the loan">
        <button
          type="button"
          className={`min-h-11 px-md rounded-none border text-[0.75rem] font-medium uppercase tracking-[0.14em] ${mode === "price" ? "bg-blue text-cream border-blue" : "bg-white text-navy border-gray-light"}`}
          onClick={() => setMode("price")}
          aria-pressed={mode === "price"}
        >
          Purchase price and down payment
        </button>
        <button
          type="button"
          className={`min-h-11 px-md rounded-none border text-[0.75rem] font-medium uppercase tracking-[0.14em] ${mode === "loan" ? "bg-blue text-cream border-blue" : "bg-white text-navy border-gray-light"}`}
          onClick={() => setMode("loan")}
          aria-pressed={mode === "loan"}
        >
          Loan amount
        </button>
      </div>

      <div className="grid grid-cols-2 max-md:grid-cols-1 gap-md">
        <Field label="Monthly rent" value={rent} onChange={setRent} prefix="$" />
        {mode === "price" ? (
          <>
            <Field label="Purchase price" value={price} onChange={setPrice} prefix="$" />
            <Field label="Down payment" value={down} onChange={setDown} suffix="%" />
          </>
        ) : (
          <Field label="Loan amount" value={loan} onChange={setLoan} prefix="$" />
        )}
        <Field
          label="Your estimated interest rate"
          hint="Your own estimate, not a rate quote."
          value={rate}
          onChange={setRate}
          suffix="%"
        />
        <label className="block text-sm text-navy">
          Loan term
          <select className={`${inputClasses} mt-xs`} value={term} onChange={(event) => setTerm(event.target.value)}>
            <option value="">Select term</option>
            {terms.map((years) => (
              <option key={years} value={years}>
                {years} years
              </option>
            ))}
          </select>
        </label>
        <Field label="Annual property taxes" value={taxes} onChange={setTaxes} prefix="$" />
        <Field label="Annual insurance" hint="Include flood or windstorm if you expect to carry it." value={insurance} onChange={setInsurance} prefix="$" />
        <Field label="Monthly HOA" hint="Leave blank for none." value={hoa} onChange={setHoa} prefix="$" />
      </div>

      {rateWarning && (
        <p className="text-sm text-navy">Enter the annual rate you want to test, as a percent. This is your estimate, not a quote.</p>
      )}

      <div className="mt-lg bg-cream border-l-4 border-blue p-lg" aria-live="polite">
        {result && parsed.loanAmount !== null ? (
          <>
            <p className="text-navy m-0">
              Loan amount: <strong>{formatMoney(parsed.loanAmount)}</strong>
            </p>
            <p className="text-navy">
              Monthly PITIA: <strong>{formatMoney(result.pitia)}</strong>
              <span className="block text-sm text-gray-dark">
                Principal and interest {formatMoney(result.principalAndInterest)}, taxes {formatMoney(result.monthlyTaxes)}, insurance{" "}
                {formatMoney(result.monthlyInsurance)}, HOA {formatMoney(result.monthlyHoa)}. Fully amortizing. Interest-only is not included.
              </span>
            </p>
            <p className="text-navy">
              DSCR: <strong>{formatRatio(result.dscr)}</strong>
              <span className="block text-sm text-gray-dark">Monthly rent divided by monthly PITIA, using your numbers.</span>
            </p>
            <p className="text-sm text-gray-dark mb-0">
              Rent that would equal this PITIA (1.00): {formatMoney(result.rentFor1)}. Rent that would reach 1.25: {formatMoney(result.rentFor125)}. Lenders set their own minimums. Cash left after PITIA, before vacancy, repairs, and management: {formatMoney(result.cashFlowBeforeReserves)}.
            </p>
          </>
        ) : (
          <p className="mb-0 text-navy">
            Enter your numbers, including your own estimated interest rate, to see monthly PITIA and the DSCR. This is not a rate quote and not a loan approval.
          </p>
        )}
      </div>

      {showEmail ? (
        <div className="mt-lg">
          <h3 className="text-xl">Email me my DSCR numbers + get Texas rentals that pencil for DSCR</h3>
          {emailStatus === "sent" ? (
            <p className="mb-0">Thanks. Natalie will follow up with these numbers and Texas rental notes. This is not a loan approval.</p>
          ) : (
            <form onSubmit={sendEmail} className="flex flex-col gap-md">
              <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={inputClasses} />
              <input name="email" type="email" required autoComplete="email" placeholder="Email" className={inputClasses} />
              <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Phone (optional)" className={inputClasses} />
              <input type="text" name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] w-px h-px opacity-0" />
              <Button type="submit" disabled={emailStatus === "submitting" || !result}>
                {emailStatus === "submitting" ? "Sending..." : "Email me my DSCR numbers"}
              </Button>
              {emailStatus === "error" && (
                <p className="text-sm text-navy mb-0" role="alert">
                  {emailMessage}
                </p>
              )}
              <p className="text-xs text-gray-dark mb-0">
                Natalie will use this to follow up about Texas rentals that pencil for DSCR. She is a REALTOR, not a lender. You can also{" "}
                <Link href="/investors/vendors" className="underline underline-offset-2">
                  compare investor vendors
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      ) : (
        <p className="text-sm mt-lg mb-0">
          <Link href="/investors/dscr-calculator" className="underline underline-offset-2">
            Open the full DSCR calculator
          </Link>{" "}
          if you want these numbers emailed.
        </p>
      )}
    </div>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
  prefix,
  suffix,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <label className="block text-sm text-navy">
      {label}
      {hint && <span className="block text-xs text-gray-dark">{hint}</span>}
      <span className="mt-xs flex items-center gap-xs">
        {prefix && <span className="text-gray-dark">{prefix}</span>}
        <input
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={inputClasses}
        />
        {suffix && <span className="text-gray-dark">{suffix}</span>}
      </span>
    </label>
  );
}
