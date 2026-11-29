import { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, Trash2 } from "lucide-react";
import type { Project, ProjectCategory } from "../types";

interface ProjectCardProps {
  project: Project;
  onDelete: (id: string) => void;
}

const categoryBadgeStyles: Record<ProjectCategory, string> = {
  Web: "bg-blue-50 text-blue-800 border-blue-200",
  Data: "bg-sky-50 text-sky-700 border-sky-200",
  "UI/UX": "bg-indigo-50 text-indigo-800 border-indigo-200",
};

/**
 * Reusable portfolio project card with category badge, delete action,
 * and conditional detail rendering for full description and tech stack.
 */
export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);

  const toggleDetail = (): void => {
    setIsDetailOpen((prev) => !prev);
  };

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow">
      <div className="space-y-3">
        {/* Header: Category Badge + Delete Button */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={[
              "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
              categoryBadgeStyles[project.category],
            ].join(" ")}
          >
            {project.category}
          </span>

          <button
            type="button"
            onClick={() => onDelete(project.id)}
            aria-label={`Hapus proyek ${project.title}`}
            className="inline-flex items-center justify-center rounded-lg p-1.5 text-slate-400 transition-all duration-200 hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Title & Summary */}
        <div className="space-y-1.5">
          <h3 className="text-base font-semibold text-slate-800 leading-snug">
            {project.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
        </div>

        {/* Conditional Detail Panel */}
        {isDetailOpen && (
          <div className="mt-3 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm">
            <p className="text-slate-700 leading-relaxed">{project.description}</p>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Teknologi
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-xs font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-blue-700 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-600 rounded"
              >
                <span>Buka Tautan Proyek</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Footer Toggle Button */}
      <div className="mt-4 pt-3 border-t border-slate-100">
        <button
          type="button"
          onClick={toggleDetail}
          aria-expanded={isDetailOpen}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <span>{isDetailOpen ? "Sembunyikan Detail" : "Lihat Detail"}</span>
          {isDetailOpen ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </article>
  );
}
