import type { ReactNode } from "react";
import { cn } from "@/libs/utils";

/** A light app window used to show the product on the dark stage. */
export function WindowFrame({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "bg-surface shadow-window flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10",
        className,
      )}
    >
      <div className="border-line bg-sunken/60 flex h-10 shrink-0 items-center gap-1.5 border-b px-4">
        <span className="bg-line-strong size-2.5 rounded-full" />
        <span className="bg-line-strong size-2.5 rounded-full" />
        <span className="bg-line-strong size-2.5 rounded-full" />
        <span className="text-subtle ml-3 truncate text-xs font-medium">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}
