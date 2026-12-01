import { Pause, Play } from "lucide-react";
import { motion } from "motion/react";
import studioImage from "@/assets/landing/studio.webp";
import { Card } from "@/features/landing/components/ui/Card";
import { TileHeading } from "@/features/landing/components/features/TileHeading";
import { useFakePlayer } from "@/features/landing/hooks/useFakePlayer";
import { cn } from "@/libs/utils";

const DURATION = 42;

function formatTime(seconds: number) {
  return `0:${String(seconds).padStart(2, "0")}`;
}

export function VideoTile({ className }: { className?: string }) {
  const { playing, elapsed, progress, toggle } = useFakePlayer(DURATION);

  return (
    <Card className={cn("flex flex-col gap-5 p-2 sm:p-2", className)}>
      <div className="bg-sunken relative min-h-44 flex-1 overflow-hidden rounded-[20px]">
        <img
          src={studioImage}
          alt="A yoga mat and dumbbells by a sunny window"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause the form guide" : "Play the form guide"}
          className="group absolute inset-0 flex items-center justify-center"
        >
          <span className="bg-ink/90 shadow-float ease-calm flex size-12 items-center justify-center rounded-full text-white backdrop-blur transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
            {playing ? (
              <Pause aria-hidden className="size-5 fill-current" />
            ) : (
              <Play aria-hidden className="ml-0.5 size-5 fill-current" />
            )}
          </span>
        </button>
        <div className="bg-surface/85 absolute inset-x-2 bottom-2 flex items-center gap-2 rounded-full px-3 py-1.5 backdrop-blur">
          <span className="text-ink-soft font-mono text-[11px] tabular-nums">
            {formatTime(elapsed)}
          </span>
          <span className="bg-line relative h-1 flex-1 overflow-hidden rounded-full">
            <motion.span
              className="bg-accent-edge absolute inset-0 origin-left rounded-full"
              initial={false}
              animate={{ scaleX: progress }}
              transition={{ duration: 1, ease: "linear" }}
            />
          </span>
          <span className="text-subtle font-mono text-[11px] tabular-nums">
            {formatTime(DURATION)}
          </span>
        </div>
      </div>
      <div className="px-4 pb-5">
        <TileHeading
          tone="iris"
          lead="Video guides"
          rest="for every move"
          text="Not sure about your form? Watch a short guide right from your plan."
        />
      </div>
    </Card>
  );
}
