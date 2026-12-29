import Link from "next/link";
import { Fragment, type ReactNode } from "react";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

const EMPHASIS = /(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;

/** Renders **bold** and *italic* inside plain text. */
function emphasize(text: string): ReactNode {
  if (!text.includes("*")) return text;
  return text.split(EMPHASIS).map((part, i) => {
    if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    const index = match.index ?? 0;
    if (index > last) parts.push(emphasize(text.slice(last, index)));
    const safe = href.startsWith("/") || href.startsWith("https://") || href.startsWith("http://");
    parts.push(
      safe ? (
        href.startsWith("/") ? (
          <Link key={index} href={href} className="text-blue underline underline-offset-2">
            {label}
          </Link>
        ) : (
          <a key={index} href={href} target="_blank" rel="noopener noreferrer" className="text-blue underline underline-offset-2">
            {label}
          </a>
        )
      ) : (
        label
      ),
    );
    last = index + whole.length;
  }
  if (last < text.length) parts.push(emphasize(text.slice(last)));
  return <>{parts.map((part, i) => <Fragment key={i}>{part}</Fragment>)}</>;
}

/**
 * Renders the small markdown subset produced by bodyToMarkdown():
 * ## headings, - list items, ![alt](src) images and paragraphs.
 * Kept deliberately tiny so article bodies render as real HTML structure
 * (H2s, lists) without pulling in a markdown dependency.
 */
export function MarkdownBody({ markdown }: { markdown: string }) {
  const blocks = markdown.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);

  return (
    <div className="article-body text-gray-700 leading-relaxed">
      {blocks.map((block, index) => {
        const heading = block.match(/^(#{2,3})\s+(.*)$/);
        if (heading) {
          return heading[1] === "##" ? (
            <h2 key={index} className="mt-2xl mb-md text-2xl font-bold text-navy">
              {heading[2]}
            </h2>
          ) : (
            <h3 key={index} className="mt-xl mb-sm text-xl font-bold text-navy">
              {heading[2]}
            </h3>
          );
        }

        const image = block.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
        if (image) {
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={index} src={image[2]} alt={image[1]} className="my-xl w-full h-auto rounded-lg" loading="lazy" />
          );
        }

        const lines = block.split("\n");
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={index} className="my-md list-disc pl-xl space-y-xs">
              {lines.map((line, i) => (
                <li key={i}>
                  <Inline text={line.slice(2)} />
                </li>
              ))}
            </ul>
          );
        }

        if (lines.length > 1 && lines.every((line) => /^\d+\.\s/.test(line))) {
          return (
            <ol key={index} className="my-md list-decimal pl-xl space-y-xs">
              {lines.map((line, i) => (
                <li key={i}>
                  <Inline text={line.replace(/^\d+\.\s+/, "")} />
                </li>
              ))}
            </ol>
          );
        }

        return (
          <p key={index} className="my-md">
            {lines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                <Inline text={line} />
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
