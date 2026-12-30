import Link from "next/link";
import { RelocationGuideForm } from "@/components/relocation/RelocationGuideForm";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { relocationGuidePath } from "@/lib/content/relocation";

export function RelocationGuideOffer({ sourcePath }: { sourcePath: string }) {
  return (
    <Section id="relocation-guide" tone="light" className="scroll-mt-28">
      <Container>
        <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-xl items-start">
          <div>
            <p className="mb-sm text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-slate">Free guide</p>
            <h2 className="mt-0">Free North Houston Relocation Guide</h2>
            <p className="text-gray-dark">
              A short guide on this site for people moving to Spring, The Woodlands, Conroe, and the rest of north
              Houston. It covers how Natalie works a move, which city pages to read, and what to ask about schools and
              financing. There is no PDF. After you send the form, the guide opens on the guide page.
            </p>
            <p className="mb-0">
              <Link href={relocationGuidePath} className="font-semibold text-blue underline underline-offset-2">
                See what the guide includes
              </Link>
            </p>
          </div>
          <div className="rounded-none border border-gray-light border-t-2 border-t-blue bg-white p-lg">
            <h3 className="mt-0 text-navy">Send me the guide</h3>
            <RelocationGuideForm sourcePath={sourcePath} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
