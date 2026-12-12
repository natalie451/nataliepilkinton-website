export const BRIAN_SQUEEZE_RESOURCE = "brian-lupton-get-started";

export const BRIAN_GOALS = [
  { value: "buy-a-home", label: "Buy a home" },
  { value: "buy-a-rental-dscr", label: "Buy a rental / DSCR" },
  { value: "refinance", label: "Refinance" },
  { value: "cash-out-refinance", label: "Cash-out refinance" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const BRIAN_LOANS = [
  { value: "conventional", label: "Conventional" },
  { value: "fha", label: "FHA" },
  { value: "va", label: "VA" },
  { value: "usda", label: "USDA" },
  { value: "dscr", label: "DSCR" },
  { value: "down-payment-assistance", label: "Down payment assistance" },
  { value: "not-sure", label: "Not sure" },
] as const;

export const BRIAN_TIMELINES = [
  { value: "as-soon-as-i-can", label: "As soon as I can" },
  { value: "1-to-3-months", label: "1 to 3 months" },
  { value: "3-to-6-months", label: "3 to 6 months" },
  { value: "researching", label: "Just researching" },
] as const;
