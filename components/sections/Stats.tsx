import type { Stat } from "@/lib/data/stats";

export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-4 max-md:grid-cols-2 gap-xl max-md:gap-md text-center my-2xl max-md:my-xl bg-blue rounded-xs p-2xl max-md:p-lg">
      {stats.map((stat) => (
        <div key={stat.label}>
          <p className="font-serif text-3xl max-md:text-2xl font-semibold leading-[1.25] text-cream mb-md max-md:mb-sm">{stat.value}</p>
          <p className="text-cream text-sm max-md:text-xs mb-0">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
