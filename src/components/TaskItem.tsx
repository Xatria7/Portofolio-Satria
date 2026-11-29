import { Calendar, CheckCircle2, Circle, Pencil, Trash2 } from "lucide-react";
import type { Task } from "../types";
import { StatusBadge } from "./StatusBadge";

interface TaskItemProps {
  task: Task;
  isEditing?: boolean;
  onToggleStatus: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

/**
 * Interactive task row/card supporting status toggle, edit, and delete actions.
 */
export function TaskItem({
  task,
  isEditing = false,
  onToggleStatus,
  onEdit,
  onDelete,
}: TaskItemProps) {
  const isCompleted = task.status === "Selesai";

  return (
    <article
      className={[
        "flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border bg-white p-4 shadow-sm transition-all duration-200",
        isEditing
          ? "border-blue-600 ring-2 ring-blue-100"
          : "border-slate-200 hover:border-slate-300",
      ].join(" ")}
    >
      <div className="flex items-start gap-3.5 min-w-0 flex-1">
        <button
          type="button"
          onClick={() => onToggleStatus(task.id)}
          aria-label={
            isCompleted
              ? `Tandai "${task.title}" sebagai Belum Selesai`
              : `Tandai "${task.title}" sebagai Selesai`
          }
          className="mt-0.5 shrink-0 rounded-full p-0.5 transition-transform duration-150 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          {isCompleted ? (
            <CheckCircle2 className="h-5 w-5 text-green-600" aria-hidden="true" />
          ) : (
            <Circle className="h-5 w-5 text-slate-400 hover:text-blue-700" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0 flex-1 space-y-2">
          <h3
            className={[
              "text-base font-semibold leading-snug break-words transition-colors duration-200",
              isCompleted ? "line-through text-slate-400" : "text-slate-800",
            ].join(" ")}
          >
            {task.title}
          </h3>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center rounded-md bg-sky-50 border border-sky-200 px-2.5 py-0.5 font-medium text-sky-700">
              {task.course}
            </span>

            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 font-mono text-slate-700">
              <Calendar className="h-3 w-3 text-slate-500" aria-hidden="true" />
              {task.deadline}
            </span>

            <StatusBadge status={task.status} />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-1.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
        <button
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Edit tugas ${task.title}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label={`Hapus tugas ${task.title}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-700 transition-all duration-200 hover:border-red-300 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Hapus</span>
        </button>
      </div>
    </article>
  );
}
