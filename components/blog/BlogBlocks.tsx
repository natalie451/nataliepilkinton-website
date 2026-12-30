import { cn } from "@/lib/utils/cn";
import type {
  StatsBlock,
  PullquoteBlock,
  NeighborhoodsBlock,
  CompareBlock,
  TakeawaysBlock,
} from "@/lib/content/blog";

const trendColor: Record<NonNullable<StatsBlock["items"][number]["direction"]>, string> = {
  up: "text-emerald-700",
  down: "text-red-700",
  flat: "text-gray-dark",
};

const trendGlyph: Record<NonNullable<StatsBlock["items"][number]["direction"]>, string> = {
  up: "▲",
  down: "▼",
  flat: "—",
};

export function StatsGrid({ items }: { items: StatsBlock["items"] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-md my-xl">
      {items.map((stat) => (
        <div
          key={stat.label}
          className="border-t border-blue/25 pt-4 text-left"
        >
          <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-slate font-medium mb-xs">
            {stat.label}
          </div>
          <div className="font-serif text-3xl text-blue font-normal leading-tight">
            {stat.value}
          </div>
          {stat.trend && (
            <div className={cn("text-xs font-semibold mt-xs", trendColor[stat.direction ?? "flat"])}>
              {trendGlyph[stat.direction ?? "flat"]} {stat.trend}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function Pullquote({ quote }: { quote: PullquoteBlock["quote"] }) {
  return (
    <blockquote className="border-l-2 border-blue pl-6 py-sm my-xl font-serif italic text-[1.35rem] text-blue leading-relaxed">
      {quote}
    </blockquote>
  );
}

const statusStyles: Record<NonNullable<NeighborhoodsBlock["items"][number]["status"]>, string> = {
  growing: "bg-emerald-50 text-emerald-800",
  stable: "bg-blue/10 text-blue",
  cooling: "bg-red-50 text-red-800",
};

export function NeighborhoodSpotlight({ items }: { items: NeighborhoodsBlock["items"] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-md my-xl">
      {items.map((n) => (
        <div key={n.name} className="border-t border-blue/25 pt-4 text-left">
          <div className="font-serif text-xl text-blue font-normal mb-xs">{n.name}</div>
          <div className="text-sm text-gray-dark mb-sm">{n.price}</div>
          <span
            className={cn(
              "inline-block text-[0.6875rem] uppercase tracking-[0.14em] font-medium px-sm py-xs rounded-none",
              statusStyles[n.status],
            )}
          >
            {n.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export function BuyerSellerCompare({ columns }: { columns: CompareBlock["columns"] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-md my-xl">
      {columns.map((col) => {
        const dark = col.variant === "dark";
        return (
          <div
            key={col.heading}
            className={cn(
              "rounded-none p-lg",
              dark ? "bg-blue text-cream" : "bg-cream border border-gray-light text-ink",
            )}
          >
            <h4
              className={cn(
                "text-xs uppercase tracking-[0.08em] font-semibold mb-md",
                dark ? "text-cream" : "text-blue",
              )}
            >
              {col.heading}
            </h4>
            <ul className="space-y-sm text-sm leading-relaxed list-disc pl-lg">
              {col.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function Takeaways({ heading, items }: { heading?: TakeawaysBlock["heading"]; items: TakeawaysBlock["items"] }) {
  return (
    <div className="bg-blue rounded-none p-lg my-xl">
      <h3 className="text-xs uppercase tracking-[0.08em] text-cream font-semibold mb-md">
        {heading ?? "Key Takeaways"}
      </h3>
      <ul className="space-y-sm text-sm text-cream leading-relaxed list-disc pl-lg">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
