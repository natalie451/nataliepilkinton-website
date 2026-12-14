import Link from "next/link";
import { brianLupton } from "@/lib/content/academy/providers";

/** One-line path to Brian's page. He is not labeled Sponsored. */
export function FeaturedLenderCallout() {
  return (
    <aside className="rounded-xs border border-gray-light bg-cream p-md">
      <p className="m-0 text-sm text-navy">
        <span className="font-semibold">Featured lender: Brian Lupton</span>, HomeRock Mortgage, NMLS #{brianLupton.nmls}.{" "}
        <Link href="/lenders/brian-lupton" className="font-semibold underline underline-offset-2">
          Talk to Brian Lupton, HomeRock Mortgage
        </Link>
        .{" "}
        <Link href="/lenders/brian-lupton/get-started" className="font-semibold underline underline-offset-2">
          Find my loan fit
        </Link>
        . Natalie is a REALTOR, not a lender, and you can choose any lender.
      </p>
    </aside>
  );
}
