export function PhotoCredit({
  name,
  url,
  tone = "light",
}: {
  name: string;
  url?: string;
  tone?: "light" | "on-dark";
}) {
  const className = tone === "on-dark" ? "mb-0 text-xs text-cream/85" : "mb-0 text-xs text-slate";
  const linkClassName =
    tone === "on-dark"
      ? "text-cream underline underline-offset-4 hover:text-white"
      : "text-blue underline underline-offset-4 hover:text-blue-hover";
  return (
    <p className={className}>
      Photo:{" "}
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className={linkClassName}>
          {name}
        </a>
      ) : (
        name
      )}
    </p>
  );
}
