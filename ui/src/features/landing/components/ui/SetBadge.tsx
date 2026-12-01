import { cn } from "@/libs/utils";

/** Section badge with the FitX signature: a mono "SET 01" index chip. */
export function SetBadge({
  index,
  label,
  className,
}: {
  index: number;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "border-line bg-surface shadow-card inline-flex w-fit items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-[13px] font-medium",
        className,
      )}
    >
      <span className="bg-sunken text-accent-edge rounded-full px-2 py-0.5 font-mono text-[11px] tracking-wide">
        SET {String(index).padStart(2, "0")}
      </span>
      {label}
    </span>
  );
}
