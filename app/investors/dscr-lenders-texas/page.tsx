import type { Metadata } from "next";
import { AcademyGuidePage } from "@/components/content/AcademyGuidePage";
import { DscrVendorCta, VendorSponsorBanner } from "@/components/investors/DscrCtas";
import { dscrLendersGuide } from "@/lib/content/investors/dscrPages";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: dscrLendersGuide.metaTitle,
  absoluteTitle: true,
  description: dscrLendersGuide.metaDescription,
  path: dscrLendersGuide.path,
});

export default function DscrLendersTexasPage() {
  return (
    <AcademyGuidePage
      guide={dscrLendersGuide}
      widgets={{
        "vendor-directory": <DscrVendorCta />,
        "vendor-sponsor-cta": <VendorSponsorBanner />,
      }}
    />
  );
}
