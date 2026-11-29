import { useMemo, useState, type FormEvent } from "react";
import { FolderKanban, Plus, X } from "lucide-react";
import { ProjectCard } from "../components/ProjectCard";
import { initialProjectsData } from "../data/projectsData";
import type { Project, ProjectCategory, ProjectFilter } from "../types";

const categoryFilters: ProjectFilter[] = ["Semua", "Web", "Data", "UI/UX"];
const projectCategories: ProjectCategory[] = ["Web", "Data", "UI/UX"];

interface ProjectFormErrors {
  title?: string;
  summary?: string;
  description?: string;
}

/**
 * Halaman portofolio proyek dengan filter kategori, tambah/hapus dinamis, dan detail per kartu.
 */
export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjectsData);
  const [activeCategory, setActiveCategory] = useState<ProjectFilter>("Semua");
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

  const [title, setTitle] = useState<string>("");
  const [category, setCategory] = useState<ProjectCategory>("Web");
  const [summary, setSummary] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [techInput, setTechInput] = useState<string>("");
  const [url, setUrl] = useState<string>("");
  const [errors, setErrors] = useState<ProjectFormErrors>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Semua") {
      return projects;
    }
    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  const resetForm = (): void => {
    setTitle("");
    setCategory("Web");
    setSummary("");
    setDescription("");
    setTechInput("");
    setUrl("");
    setErrors({});
  };

  const handleAddProject = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const nextErrors: ProjectFormErrors = {};

    if (title.trim().length < 3) {
      nextErrors.title = "Judul proyek minimal 3 karakter.";
    }
    if (summary.trim().length < 10) {
      nextErrors.summary = "Ringkasan singkat minimal 10 karakter.";
    }
    if (description.trim().length < 15) {
      nextErrors.description = "Deskripsi lengkap minimal 15 karakter.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const parsedTechStack = techInput
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      title: title.trim(),
      category,
      summary: summary.trim(),
      description: description.trim(),
      techStack: parsedTechStack.length > 0 ? parsedTechStack : ["React", "TypeScript"],
      url: url.trim().length > 0 ? url.trim() : undefined,
    };

    setProjects((prev) => [newProject, ...prev]);
    resetForm();
    setIsFormOpen(false);
  };

  const handleDeleteProject = (id: string): void => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <section className="space-y-1">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
          Portofolio Proyek
        </h1>
        <p className="text-sm md:text-base text-slate-600">
          Kumpulan proyek pengembangan web, analisis data, dan perancangan UI/UX.
        </p>
      </section>

      {/* Toolbar: Category Filter & Add Toggle */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter kategori proyek">
          {categoryFilters.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat)}
                className={[
                  "rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-600",
                  isSelected
                    ? "bg-blue-900 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200",
                ].join(" ")}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsFormOpen((prev) => !prev)}
          aria-expanded={isFormOpen}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          {isFormOpen ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Tutup Form</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Tambah Proyek</span>
            </>
          )}
        </button>
      </section>

      {/* Collapsible Add Project Form */}
      {isFormOpen && (
        <section
          aria-labelledby="add-project-heading"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
        >
          <h2 id="add-project-heading" className="text-lg font-semibold text-slate-900">
            Tambah Proyek Baru
          </h2>

          <form onSubmit={handleAddProject} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="project-title" className="block text-sm font-medium text-slate-700">
                Judul Proyek
              </label>
              <input
                id="project-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Sistem Monitoring Akademik"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.title && <p className="text-xs font-medium text-red-700">{errors.title}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="project-category" className="block text-sm font-medium text-slate-700">
                Kategori
              </label>
              <select
                id="project-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {projectCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label htmlFor="project-summary" className="block text-sm font-medium text-slate-700">
                Ringkasan Singkat
              </label>
              <input
                id="project-summary"
                type="text"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Deskripsi singkat 1-2 kalimat tentang tujuan proyek"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.summary && (
                <p className="text-xs font-medium text-red-700">{errors.summary}</p>
              )}
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label htmlFor="project-description" className="block text-sm font-medium text-slate-700">
                Deskripsi Lengkap
              </label>
              <textarea
                id="project-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Jelaskan fitur utama, pendekatan, atau hasil dari proyek ini"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.description && (
                <p className="text-xs font-medium text-red-700">{errors.description}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="project-tech" className="block text-sm font-medium text-slate-700">
                Teknologi (pisahkan dengan koma)
              </label>
              <input
                id="project-tech"
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                placeholder="React, TypeScript, Tailwind CSS"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="project-url" className="block text-sm font-medium text-slate-700">
                Tautan Proyek (Opsional)
              </label>
              <input
                id="project-url"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://github.com/Xatria7/..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setIsFormOpen(false);
                }}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Simpan Proyek</span>
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <FolderKanban className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
          <h3 className="mt-3 text-base font-semibold text-slate-800">
            Tidak ada proyek pada kategori {activeCategory}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Pilih kategori lain atau tambahkan proyek baru melalui tombol di atas.
          </p>
        </div>
      ) : (
        <section
          aria-label="Daftar Kartu Proyek"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onDelete={handleDeleteProject}
            />
          ))}
        </section>
      )}
    </div>
  );
}
