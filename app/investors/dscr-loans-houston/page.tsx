import type { Metadata } from "next";
import { AcademyGuidePage } from "@/components/content/AcademyGuidePage";
import { DscrCalculator } from "@/components/investors/DscrCalculator";
import { DscrSponsorLink, DscrVendorCta } from "@/components/investors/DscrCtas";
import { DscrWorkedExample } from "@/components/investors/DscrWorkedExample";
import { houstonDscrGuide } from "@/lib/content/investors/dscrPages";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: houstonDscrGuide.metaTitle,
  absoluteTitle: true,
  description: houstonDscrGuide.metaDescription,
  path: houstonDscrGuide.path,
});

export default function HoustonDscrLoansPage() {
  return (
    <AcademyGuidePage
      guide={houstonDscrGuide}
      widgets={{
        "vendor-directory": <DscrVendorCta />,
        "dscr-example": <DscrWorkedExample />,
        "dscr-calculator": <DscrCalculator />,
        "vendor-sponsor": <DscrSponsorLink />,
      }}
    />
  );
}
