import { cn } from "@/libs/utils";

export function SkeletonPulse({ className }: { className?: string }) {
  return <div className={cn("bg-muted animate-pulse rounded-lg", className)} />;
}
