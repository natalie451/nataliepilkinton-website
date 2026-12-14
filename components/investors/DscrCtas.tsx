import Link from "next/link";
import { Button } from "@/components/ui/Button";

/** Prominent path from DSCR pages to the investor vendor directory. */
export function DscrVendorCta() {
  return (
    <div className="bg-blue text-cream rounded-xs p-lg">
      <p className="text-cream mb-md">
        Start here when you want to compare DSCR lenders and investor-friendly pros. Paid placements are labeled Sponsored.
      </p>
      <Button href="/investors/vendors" variant="on-blue" className="mt-sm">
        Browse investor vendors
      </Button>
    </div>
  );
}

/** Quiet path for lenders and vendors who want to advertise. */
export function DscrSponsorLink() {
  return (
    <p className="text-sm text-gray-dark mb-0">
      <Link href="/vendor-sponsorship/advertise-to-investors" className="underline underline-offset-2">
        Are you a DSCR lender or investor-friendly vendor? Advertise to Texas investors
      </Link>
    </p>
  );
}

/** Clear call to action on the lender-comparison page. */
export function VendorSponsorBanner() {
  return (
    <div className="bg-cream border border-gray-light rounded-xs p-lg">
      <h2 className="mt-0 text-2xl">Want to reach active Texas real estate investors?</h2>
      <p>
        DSCR lenders, hard money and private lenders, insurance, title, contractors, and other investor-friendly vendors can ask about a listing, a page sponsorship, or an event.
      </p>
      <Button href="/vendor-sponsorship/advertise-to-investors" className="mt-sm">Advertise to investors</Button>
    </div>
  );
}
