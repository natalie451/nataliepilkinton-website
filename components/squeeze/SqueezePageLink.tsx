import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

type SqueezePageLinkProps = {
  title: string;
  text: string;
  href: string;
  label: string;
};

/** A single link from a hub page to a squeeze page. */
export function SqueezePageLink({ title, text, href, label }: SqueezePageLinkProps) {
  return (
    <Section className="py-xl">
      <Container>
        <div className="flex flex-col items-start justify-between gap-md rounded-none border-y border-gray-light bg-beige px-lg py-lg sm:flex-row sm:items-center">
          <div>
            <h2 className="mt-0 text-2xl">{title}</h2>
            <p className="mb-0 max-w-[40rem] text-gray-dark">{text}</p>
          </div>
          <Button href={href}>{label}</Button>
        </div>
      </Container>
    </Section>
  );
}
