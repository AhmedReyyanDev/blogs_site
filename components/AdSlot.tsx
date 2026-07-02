interface AdSlotProps {
  label?: string;
  className?: string;
  /** Tailwind height utility for the placeholder, e.g. "h-64" */
  height?: string;
}

/**
 * A placeholder advertisement slot. Drop your ad network snippet
 * (e.g. Google AdSense) inside this component where indicated.
 */
export default function AdSlot({
  label = "Advertisement",
  className = "",
  height = "h-64",
}: AdSlotProps) {
  return (
    <div
      className={`flex ${height} w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white/60 text-center ${className}`}
    >
      {/* Replace this placeholder with your ad network code. */}
      <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </span>
      <span className="mt-1 text-[11px] text-slate-300">Your ad here</span>
    </div>
  );
}
