import type { Metadata } from "next";
import { AcademyGuidePage } from "@/components/content/AcademyGuidePage";
import { DscrCalculator } from "@/components/investors/DscrCalculator";
import { DscrSponsorLink, DscrVendorCta } from "@/components/investors/DscrCtas";
import { DscrWorkedExample } from "@/components/investors/DscrWorkedExample";
import { FeaturedLenderCallout } from "@/components/investors/FeaturedLenderCallout";
import { dscrGuide } from "@/lib/content/academy/investors";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: dscrGuide.metaTitle,
  absoluteTitle: true,
  description: dscrGuide.metaDescription,
  path: dscrGuide.path,
});

export default function DscrLoansPage() {
  return (
    <AcademyGuidePage
      guide={dscrGuide}
      beforeContent={
        <div className="mb-2xl">
          <FeaturedLenderCallout />
        </div>
      }
      widgets={{
        "vendor-directory": <DscrVendorCta />,
        "dscr-example": <DscrWorkedExample />,
        "dscr-calculator": <DscrCalculator />,
        "vendor-sponsor": <DscrSponsorLink />,
      }}
    />
  );
}
