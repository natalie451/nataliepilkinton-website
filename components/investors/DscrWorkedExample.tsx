import {
  computeDscr,
  formatMoney,
  formatRatio,
  illustrativeTexasExample,
  loanFromPrice,
} from "@/lib/investors/dscrMath";

const exampleLoan = loanFromPrice(
  illustrativeTexasExample.purchasePrice,
  illustrativeTexasExample.downPaymentPercent,
);

const example = exampleLoan
  ? computeDscr({
      monthlyRent: illustrativeTexasExample.monthlyRent,
      loanAmount: exampleLoan,
      annualInterestPercent: illustrativeTexasExample.annualInterestPercent,
      termYears: illustrativeTexasExample.termYears,
      annualTaxes: illustrativeTexasExample.annualTaxes,
      annualInsurance: illustrativeTexasExample.annualInsurance,
      monthlyHoa: illustrativeTexasExample.monthlyHoa,
    })
  : null;

/**
 * One labeled hypothetical. Every input is an assumption, including the rate.
 * Nothing here is a market statistic or a lender quote.
 */
export function DscrWorkedExample() {
  if (!example || exampleLoan === null) return null;
  const { purchasePrice, downPaymentPercent, annualInterestPercent, termYears, annualTaxes, annualInsurance, monthlyHoa, monthlyRent } =
    illustrativeTexasExample;

  const rows = [
    ["Monthly rent (assumption)", formatMoney(monthlyRent)],
    ["Purchase price (assumption)", formatMoney(purchasePrice)],
    ["Down payment (assumption)", `${downPaymentPercent}%`],
    ["Loan amount from those assumptions", formatMoney(exampleLoan)],
    ["Visitor-entered estimated interest rate", `${annualInterestPercent}% (not a quote)`],
    ["Loan term (assumption)", `${termYears} years, fully amortizing`],
    ["Annual property taxes (assumption)", formatMoney(annualTaxes)],
    ["Annual insurance (assumption)", formatMoney(annualInsurance)],
    ["Monthly HOA (assumption)", formatMoney(monthlyHoa)],
    ["Monthly principal and interest", formatMoney(example.principalAndInterest)],
    ["Monthly taxes", formatMoney(example.monthlyTaxes)],
    ["Monthly insurance", formatMoney(example.monthlyInsurance)],
    ["Monthly PITIA", formatMoney(example.pitia)],
    ["DSCR (rent ÷ PITIA)", formatRatio(example.dscr)],
  ];

  return (
    <div className="bg-cream border border-gray-light rounded-xs p-lg">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-blue mt-0">Illustrative example only</p>
      <p>
        These are hypothetical numbers a visitor might type. They are not a listing, a rent comp, a tax bill, an insurance quote, or a rate quote. The interest rate is a stand-in for a number the visitor enters. Natalie does not quote rates.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <caption className="text-left text-gray-dark mb-sm">
            Texas assumptions used only to show the math. Replace every row with the property in front of you.
          </caption>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b border-gray-light">
                <th scope="row" className="text-left font-semibold text-navy py-sm pr-md">
                  {label}
                </th>
                <td className="py-sm text-gray-dark">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-gray-dark mb-0">
        On these assumptions, taxes and insurance are {formatMoney(example.monthlyTaxes + example.monthlyInsurance)} of the monthly PITIA. That is why a Texas tax bill or an insurance quote can move the ratio even when the price looks fine. Rent needed to reach 1.00 on this PITIA is {formatMoney(example.rentFor1)}. Rent needed to reach 1.25 is {formatMoney(example.rentFor125)}. Lenders set their own minimums.
      </p>
    </div>
  );
}
