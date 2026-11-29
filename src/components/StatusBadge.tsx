import { CheckCircle2, Clock } from "lucide-react";
import type { TaskStatus } from "../types";

interface StatusBadgeProps {
  status: TaskStatus;
}

const statusConfig: Record<
  TaskStatus,
  {
    classes: string;
    Icon: typeof CheckCircle2;
  }
> = {
  Selesai: {
    classes: "bg-green-100 text-green-800 border-green-200",
    Icon: CheckCircle2,
  },
  "Belum Selesai": {
    classes: "bg-amber-100 text-amber-800 border-amber-200",
    Icon: Clock,
  },
};

/**
 * Semantic status pill badge for task completion states.
 */
export function StatusBadge({ status }: StatusBadgeProps) {
  const { classes, Icon } = statusConfig[status];

  return (
    <span
      className={[
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        classes,
      ].join(" ")}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
