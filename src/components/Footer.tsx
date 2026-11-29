import { Github } from "lucide-react";
import { studentProfile } from "../data/profileData";

/**
 * Minimalist footer displaying student attribution, GitHub link, and app metadata from .env.
 */
export function Footer() {
  const appName: string = import.meta.env.VITE_APP_NAME || "Portal Akademik Satria";
  const appVersion: string = import.meta.env.VITE_APP_VERSION || "1.0.0";

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <p className="text-center sm:text-left">
            <span className="font-semibold text-slate-800">{studentProfile.fullName}</span>{" "}
            — {studentProfile.program} {studentProfile.institution}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={studentProfile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-700 transition-colors duration-200 rounded-md px-1.5 py-0.5 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>github.com/{studentProfile.githubUsername}</span>
            </a>

            <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 border border-slate-200 px-2.5 py-1 font-mono text-xs text-slate-700">
              <span>{appName}</span>
              <span className="text-slate-400">•</span>
              <span>v{appVersion}</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
