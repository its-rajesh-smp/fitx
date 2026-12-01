import { Check, Play } from "lucide-react";
import type { PlanExercise } from "@/features/landing/data/plan";
import { cn } from "@/libs/utils";

export function ExerciseCheckRow({
  exercise,
  order,
  done,
  onToggle,
}: {
  exercise: PlanExercise;
  order: number;
  done: boolean;
  onToggle: () => void;
}) {
  return (
    <li className="group animate-pop border-line bg-surface shadow-card flex items-center gap-3 rounded-2xl border px-3 py-2.5 sm:px-4">
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={`Mark ${exercise.name} as done`}
        onClick={onToggle}
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,transform] duration-200 active:scale-90",
          done
            ? "border-accent-edge bg-accent-edge text-white"
            : "border-line-strong hover:border-ink",
        )}
      >
        <Check
          aria-hidden
          strokeWidth={3}
          className={cn(
            "size-3.5 transition-all duration-200",
            done ? "scale-100 opacity-100" : "scale-50 opacity-0",
          )}
        />
      </button>

      <span className="text-subtle hidden w-5 font-mono text-[11px] sm:block">
        {String(order).padStart(2, "0")}
      </span>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "truncate text-sm font-semibold transition-colors duration-200",
            done && "text-subtle decoration-line-strong line-through",
          )}
        >
          {exercise.name}
        </p>
        <p className="text-muted truncate text-xs">
          {exercise.muscle} · rest {exercise.rest}s
        </p>
      </div>

      <span className="text-ink-soft font-mono text-xs tabular-nums">
        {exercise.sets} × {exercise.reps}
      </span>

      <span
        aria-hidden
        className="bg-sunken text-muted group-hover:bg-ink hidden size-8 items-center justify-center rounded-full transition-colors group-hover:text-white sm:flex"
      >
        <Play className="ml-0.5 size-3.5 fill-current" />
      </span>
    </li>
  );
}
