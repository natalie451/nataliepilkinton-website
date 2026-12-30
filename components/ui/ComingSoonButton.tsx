/**
 * Disabled placeholder for a tool/module that isn't built yet — used on card
 * grids across the Academy hubs and Resource lists. One definition instead
 * of five copies so the "not yet available" affordance stays visually and
 * semantically consistent everywhere it appears.
 */
export function ComingSoonButton() {
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      className="self-start px-5 py-2.5 min-h-11 text-[0.75rem] font-medium uppercase tracking-[0.14em] border border-gray-medium bg-transparent text-slate rounded-none cursor-not-allowed"
    >
      Coming Soon
    </button>
  );
}
