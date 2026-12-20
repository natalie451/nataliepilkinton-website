import { normalizePhone } from "./capture";
import { BRIAN_GOALS, BRIAN_LOANS, BRIAN_TIMELINES } from "./brianSqueezeOptions";

export { BRIAN_SQUEEZE_RESOURCE } from "./brianSqueezeOptions";

type Goal = (typeof BRIAN_GOALS)[number]["value"];
type Loan = (typeof BRIAN_LOANS)[number]["value"];
type Timeline = (typeof BRIAN_TIMELINES)[number]["value"];

export type BrianSqueezeLead = {
  firstName: string;
  lastName: string;
  name: string;
  email: string;
  phone: string;
  goal: Goal;
  loan: Loan;
  timeline: Timeline;
  goalLabel: string;
  loanLabel: string;
  timelineLabel: string;
  interest: "buyer" | "investor";
  tags: string[];
  note: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function readBrianSqueeze(input: {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  goal?: string;
  loan?: string;
  timeline?: string;
  consent?: boolean;
}): { ok: true; lead: BrianSqueezeLead } | { ok: false; message: string } {
  const firstName = input.firstName?.trim() ?? "";
  const lastName = input.lastName?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const goal = BRIAN_GOALS.find((item) => item.value === input.goal);
  const loan = BRIAN_LOANS.find((item) => item.value === input.loan);
  const timeline = BRIAN_TIMELINES.find((item) => item.value === input.timeline);

  if (!firstName || firstName.length > 40 || !lastName || lastName.length > 40) {
    return { ok: false, message: "Please provide your first and last name." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    return { ok: false, message: "Please provide a valid email." };
  }
  const phone = normalizePhone(input.phone ?? "");
  if (!phone) return { ok: false, message: "Please provide a valid phone number." };
  if (!goal || !loan || !timeline) return { ok: false, message: "Please answer each question." };
  if (input.consent !== true) return { ok: false, message: "Please confirm Natalie may share this with Brian." };

  const interest: "buyer" | "investor" =
    goal.value === "buy-a-rental-dscr" || loan.value === "dscr" ? "investor" : "buyer";
  const tags = [
    "lender-squeeze",
    "brian-lupton",
    "homerock-mortgage",
    `goal-${goal.value}`,
    `loan-${loan.value}`,
    `timeline-${timeline.value}`,
  ];
  const name = `${firstName} ${lastName}`;
  const note = [
    "Brian Lupton loan-fit quiz",
    `Goal: ${goal.label}`,
    `Loan interest: ${loan.label}`,
    `Timeline: ${timeline.label}`,
    "Consent: yes, share with Brian Lupton, NMLS #2035744, at HomeRock Mortgage",
    "Not a loan application or an approval.",
  ].join("\n");

  return {
    ok: true,
    lead: {
      firstName,
      lastName,
      name,
      email,
      phone,
      goal: goal.value,
      loan: loan.value,
      timeline: timeline.value,
      goalLabel: goal.label,
      loanLabel: loan.label,
      timelineLabel: timeline.label,
      interest,
      tags,
      note,
    },
  };
}

/** Optional BoldTrail forward. A failure here must not fail the Closer Control submit. */
export async function forwardBrianSqueeze(lead: BrianSqueezeLead): Promise<void> {
  const webhookUrl = process.env.BRIAN_BOLDTRAIL_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;
  if (!/^https:\/\//i.test(webhookUrl)) {
    console.error("BRIAN_BOLDTRAIL_WEBHOOK_URL must be an https URL.");
    return;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: lead.firstName,
        lastName: lead.lastName,
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        goal: lead.goalLabel,
        loan: lead.loanLabel,
        timeline: lead.timelineLabel,
        consent: true,
        source: "lender-squeeze",
        tags: lead.tags,
      }),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.error(`Brian BoldTrail webhook failed (${response.status}).`);
  } catch (error) {
    console.error("Brian BoldTrail webhook failed.", error instanceof Error ? error.message : "unknown error");
  }
}
