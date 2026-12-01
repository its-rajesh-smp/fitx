import { ArrowUp, Dumbbell, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import swapImage from "@/assets/landing/card_swap.webp";
import { Card } from "@/features/landing/components/ui/Card";
import { ThinkingDots } from "@/features/landing/components/ui/ThinkingDots";
import { TileBackdrop } from "@/features/landing/components/features/TileBackdrop";
import { TileHeading } from "@/features/landing/components/features/TileHeading";
import { SWAP_DEMO } from "@/features/landing/data/landing";
import { cn } from "@/libs/utils";

type SwapState = "idle" | "thinking" | "swapped";

function ExerciseRow({
  name,
  detail,
  swapped,
}: {
  name: string;
  detail: string;
  swapped: boolean;
}) {
  return (
    <div
      className={cn(
        "animate-pop bg-surface shadow-card flex items-center gap-3 rounded-2xl border px-3 py-2.5",
        swapped ? "border-accent-edge/60" : "border-line",
      )}
    >
      <span
        className={cn(
          "flex size-8 items-center justify-center rounded-xl",
          swapped ? "bg-accent text-ink" : "bg-sunken text-muted",
        )}
      >
        <Dumbbell aria-hidden className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{name}</p>
        <p className="text-muted truncate text-xs">{detail}</p>
      </div>
      {swapped && (
        <span className="bg-accent rounded-full px-2 py-0.5 text-[11px] font-semibold">
          Swapped
        </span>
      )}
    </div>
  );
}

export function SwapTile({ className }: { className?: string }) {
  const [state, setState] = useState<SwapState>("idle");

  useEffect(() => {
    if (state !== "thinking") return;
    const timer = setTimeout(() => setState("swapped"), 1100);
    return () => clearTimeout(timer);
  }, [state]);

  const exercise = state === "swapped" ? SWAP_DEMO.after : SWAP_DEMO.before;

  return (
    <Card
      className={cn(
        "relative isolate flex flex-col gap-6 overflow-hidden",
        className,
      )}
    >
      <TileBackdrop src={swapImage} />
      <TileHeading
        tone="violet"
        lead="Change it"
        rest="by chatting"
        text="Sore knee, busy Thursday, no dumbbells this week? Ask, and your plan updates in place."
      />

      <div className="bg-sunken mt-auto grid grid-cols-1 gap-3 rounded-[20px] p-3 sm:p-4">
        <ExerciseRow
          key={exercise.name}
          name={exercise.name}
          detail={exercise.detail}
          swapped={state === "swapped"}
        />

        {/* The invisible reply reserves its space, so the card keeps one height in every state. */}
        <div className="grid">
          <p
            aria-hidden
            className="invisible col-start-1 row-start-1 text-[13px] leading-relaxed"
          >
            {SWAP_DEMO.reply}
          </p>
          {state === "thinking" && (
            <span className="col-start-1 row-start-1 flex h-5 items-center pl-1">
              <ThinkingDots />
            </span>
          )}
          {state === "swapped" && (
            <p className="animate-pop text-ink-soft col-start-1 row-start-1 text-[13px] leading-relaxed">
              {SWAP_DEMO.reply}
            </p>
          )}
        </div>

        <div className="border-line bg-surface flex h-11 items-center gap-2 rounded-full border pr-1.5 pl-4">
          <p className="min-w-0 flex-1 truncate text-[13px]">
            {SWAP_DEMO.request}
          </p>
          {state === "swapped" ? (
            <button
              type="button"
              onClick={() => setState("idle")}
              aria-label="Reset the demo"
              className="group bg-sunken text-muted hover:text-ink flex size-8 items-center justify-center rounded-full transition-colors"
            >
              <RotateCcw
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:-rotate-45"
              />
            </button>
          ) : (
            <button
              type="button"
              disabled={state === "thinking"}
              onClick={() => setState("thinking")}
              className="group bg-ink hover:bg-ink-soft disabled:bg-line disabled:text-subtle flex h-8 items-center gap-1.5 rounded-full pr-2 pl-3 text-xs font-semibold text-white transition-[background-color,transform] active:scale-95"
            >
              Send
              <ArrowUp
                aria-hidden
                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}
