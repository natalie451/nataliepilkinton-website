import type { Metadata } from "next";
import { AcademyGuidePage } from "@/components/content/AcademyGuidePage";
import { DscrVendorCta, VendorSponsorBanner } from "@/components/investors/DscrCtas";
import { FeaturedLenderCallout } from "@/components/investors/FeaturedLenderCallout";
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
      beforeContent={
        <div className="mb-2xl">
          <FeaturedLenderCallout />
        </div>
      }
      widgets={{
        "vendor-directory": <DscrVendorCta />,
        "vendor-sponsor-cta": <VendorSponsorBanner />,
      }}
    />
  );
}
