import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Code2,
  FolderGit2,
  Github,
  ListChecks,
  MapPin,
  UserCheck,
} from "lucide-react";
import { coursesData, studentProfile } from "../data/profileData";
import type { DayOfWeek } from "../types";

const dayBadgeStyles: Record<DayOfWeek, string> = {
  Senin: "bg-blue-50 text-blue-800 border-blue-200",
  Selasa: "bg-sky-50 text-sky-800 border-sky-200",
  Rabu: "bg-indigo-50 text-indigo-800 border-indigo-200",
  Kamis: "bg-teal-50 text-teal-800 border-teal-200",
  Jumat: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Sabtu: "bg-slate-100 text-slate-700 border-slate-200",
};

/**
 * Home & Student Profile page displaying identity hero, semester 5 course schedule table,
 * technical skills, and organizational experiences.
 */
export function HomePage() {
  return (
    <div className="space-y-8">
      {/* 1. Hero Profile Section */}
      <section
        aria-labelledby="hero-profile-heading"
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 p-6 sm:p-8 lg:p-10 text-white shadow-md"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-6 lg:gap-8">
          {/* Initials Avatar */}
          <div className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm text-2xl sm:text-3xl font-bold tracking-tight text-white shadow-inner">
            {studentProfile.initials}
          </div>

          {/* Identity & Bio */}
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full bg-sky-500/20 border border-sky-400/30 px-3 py-1 font-mono text-xs font-medium text-sky-200">
                NIM: {studentProfile.nim}
              </span>
              <span className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-medium text-slate-200">
                {studentProfile.program} • Semester {studentProfile.semester}
              </span>
            </div>

            <div>
              <h1
                id="hero-profile-heading"
                className="text-2xl md:text-3xl font-bold tracking-tight text-white"
              >
                {studentProfile.fullName}
              </h1>
              <p className="mt-1 text-sm sm:text-base font-medium text-blue-200">
                {studentProfile.institution}
              </p>
            </div>

            <p className="max-w-3xl text-sm md:text-base leading-relaxed text-slate-200">
              {studentProfile.bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/tugas"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-blue-950 shadow-sm transition-all duration-200 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-900"
              >
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                <span>Lihat Daftar Tugas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/proyek"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 focus:ring-offset-blue-900"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>Jelajahi Portofolio</span>
              </Link>

              <a
                href={studentProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>@{studentProfile.githubUsername}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Course Schedule Table Section */}
      <section aria-labelledby="courses-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-900 border border-blue-100">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="courses-heading" className="text-xl font-semibold text-slate-900">
                Jadwal Mata Kuliah Semester {studentProfile.semester}
              </h2>
              <p className="text-sm text-slate-600">
                Daftar mata kuliah aktif beserta jadwal, ruangan, dan dosen pengampu.
              </p>
            </div>
          </div>
          <span className="self-start sm:self-auto inline-flex items-center rounded-full bg-slate-100 border border-slate-200 px-3 py-1 font-mono text-xs font-medium text-slate-700">
            Total: {coursesData.length} Mata Kuliah
          </span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left">
              <thead className="bg-slate-100 text-slate-700 uppercase text-xs font-semibold tracking-wider">
                <tr>
                  <th scope="col" className="px-4 py-3.5 w-14 text-center">
                    No.
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Mata Kuliah
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Hari
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Waktu
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Ruangan
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Dosen Pengampu
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {coursesData.map((course) => (
                  <tr
                    key={course.id}
                    className="hover:bg-slate-50 transition-colors duration-150"
                  >
                    <td className="px-4 py-3.5 text-center font-mono text-xs font-medium text-slate-500">
                      {course.id}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900 whitespace-nowrap">
                      {course.name}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={[
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
                          dayBadgeStyles[course.day],
                        ].join(" ")}
                      >
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {course.day}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap font-mono text-xs text-slate-700">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {course.time}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 font-mono text-xs font-medium text-slate-800">
                        <MapPin className="h-3 w-3 text-sky-600" aria-hidden="true" />
                        {course.room}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <UserCheck className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {course.lecturer}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Skills & Organization Experience Grid */}
      <section aria-label="Keahlian Teknis dan Pengalaman Organisasi" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Technical Skills */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-sky-600 border border-sky-100">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Keahlian Teknis</h2>
              <p className="text-sm text-slate-600">Tech stack dan tools yang digunakan</p>
            </div>
          </div>

          <div className="space-y-4">
            {studentProfile.skills.map((group) => (
              <div key={group.category} className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Organizational Experience */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-900 border border-blue-100">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Pengalaman Organisasi &amp; Kepanitiaan
              </h2>
              <p className="text-sm text-slate-600">Kontribusi non-akademik dan event kampus</p>
            </div>
          </div>

          <div className="space-y-4">
            {studentProfile.organizations.map((org) => (
              <article
                key={org.id}
                className="relative rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-all duration-200 hover:border-blue-200 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-slate-800">{org.name}</h3>
                    <p className="text-sm font-medium text-blue-900">{org.role}</p>
                    <p className="text-xs text-slate-500">{org.scope}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-blue-100/70 px-2.5 py-0.5 text-xs font-medium text-blue-900">
                    Kepanitiaan
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
