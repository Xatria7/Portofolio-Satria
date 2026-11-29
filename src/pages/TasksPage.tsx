import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ClipboardList, Plus, Save, X } from "lucide-react";
import { TaskItem } from "../components/TaskItem";
import { coursesData } from "../data/profileData";
import { initialTasksData } from "../data/tasksData";
import type { Task, TaskFilter } from "../types";
import { loadFromStorage, saveToStorage } from "../utils/storage";

const TASKS_STORAGE_KEY = "portal_satria_tasks_v1";

interface TaskFormErrors {
  title?: string;
  course?: string;
  deadline?: string;
}

const filterOptions: TaskFilter[] = ["Semua", "Belum Selesai", "Selesai"];

/**
 * Halaman kelola tugas kuliah dengan CRUD, filter status, persistensi localStorage, dan badge .env.
 */
export function TasksPage() {
  const appName: string = import.meta.env.VITE_APP_NAME || "Portal Akademik Satria";
  const appVersion: string = import.meta.env.VITE_APP_VERSION || "1.0.0";

  const [tasks, setTasks] = useState<Task[]>(() =>
    loadFromStorage<Task[]>(TASKS_STORAGE_KEY, initialTasksData)
  );
  const [activeFilter, setActiveFilter] = useState<TaskFilter>("Semua");
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const [title, setTitle] = useState<string>("");
  const [course, setCourse] = useState<string>("");
  const [deadline, setDeadline] = useState<string>("");
  const [errors, setErrors] = useState<TaskFormErrors>({});

  useEffect(() => {
    saveToStorage<Task[]>(TASKS_STORAGE_KEY, tasks);
  }, [tasks]);

  const stats = useMemo(() => {
    const completed = tasks.filter((t) => t.status === "Selesai").length;
    const pending = tasks.length - completed;
    return {
      total: tasks.length,
      pending,
      completed,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (activeFilter === "Semua") {
      return tasks;
    }
    return tasks.filter((task) => task.status === activeFilter);
  }, [tasks, activeFilter]);

  const validateForm = (
    nextTitle: string,
    nextCourse: string,
    nextDeadline: string
  ): TaskFormErrors => {
    const nextErrors: TaskFormErrors = {};
    if (nextTitle.trim().length < 3) {
      nextErrors.title = "Judul tugas minimal 3 karakter.";
    }
    if (nextCourse.trim().length === 0) {
      nextErrors.course = "Nama mata kuliah wajib diisi.";
    }
    if (nextDeadline.trim().length === 0) {
      nextErrors.deadline = "Tenggat waktu wajib dipilih.";
    }
    return nextErrors;
  };

  const resetForm = (): void => {
    setTitle("");
    setCourse("");
    setDeadline("");
    setErrors({});
    setEditingTaskId(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const validationErrors = validateForm(title, course, deadline);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (editingTaskId !== null) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                title: title.trim(),
                course: course.trim(),
                deadline,
              }
            : task
        )
      );
    } else {
      const newTask: Task = {
        id: `task-${Date.now()}`,
        title: title.trim(),
        course: course.trim(),
        deadline,
        status: "Belum Selesai",
      };
      setTasks((prev) => [newTask, ...prev]);
    }

    resetForm();
  };

  const handleEdit = (task: Task): void => {
    setEditingTaskId(task.id);
    setTitle(task.title);
    setCourse(task.course);
    setDeadline(task.deadline);
    setErrors({});
  };

  const handleDelete = (id: string): void => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingTaskId === id) {
      resetForm();
    }
  };

  const handleToggleStatus = (id: string): void => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "Selesai" ? "Belum Selesai" : "Selesai",
            }
          : task
      )
    );
  };

  return (
    <div className="space-y-8">
      {/* Header & Summary Status */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
              Manajer Tugas Kuliah
            </h1>
            <span className="inline-flex items-center rounded-md bg-blue-50 border border-blue-200 px-2.5 py-0.5 font-mono text-xs font-medium text-blue-900">
              {appName} v{appVersion}
            </span>
          </div>
          <p className="text-sm md:text-base text-slate-600">
            Kelola tugas perkuliahan secara terstruktur dengan penyimpanan otomatis di{" "}
            <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
              localStorage
            </code>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-center shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Total
            </p>
            <p className="font-mono text-lg font-bold text-slate-900">{stats.total}</p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-center shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-800">
              Belum Selesai
            </p>
            <p className="font-mono text-lg font-bold text-amber-900">{stats.pending}</p>
          </div>
          <div className="rounded-lg border border-green-200 bg-green-50 px-3.5 py-2 text-center shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-green-800">
              Selesai
            </p>
            <p className="font-mono text-lg font-bold text-green-900">{stats.completed}</p>
          </div>
        </div>
      </section>

      {/* Main Content: Form + Task List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Top: Form Input / Edit Tugas */}
        <section
          aria-labelledby="task-form-heading"
          className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 id="task-form-heading" className="text-lg font-semibold text-slate-900">
              {editingTaskId !== null ? "Edit Tugas" : "Tambah Tugas Baru"}
            </h2>
            {editingTaskId !== null && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                Mode Edit
              </span>
            )}
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="task-title" className="block text-sm font-medium text-slate-700">
                Judul Tugas
              </label>
              <input
                id="task-title"
                type="text"
                value={title}
                onChange={(e) => {
                  const val = e.target.value;
                  setTitle(val);
                  if (errors.title) {
                    setErrors((prev) => ({
                      ...prev,
                      title: val.trim().length >= 3 ? undefined : "Judul tugas minimal 3 karakter.",
                    }));
                  }
                }}
                placeholder="Contoh: Implementasi REST API"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.title && <p className="text-xs font-medium text-red-700">{errors.title}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="task-course" className="block text-sm font-medium text-slate-700">
                Mata Kuliah
              </label>
              <input
                id="task-course"
                type="text"
                list="satria-courses-list"
                value={course}
                onChange={(e) => {
                  const val = e.target.value;
                  setCourse(val);
                  if (errors.course) {
                    setErrors((prev) => ({
                      ...prev,
                      course: val.trim().length > 0 ? undefined : "Nama mata kuliah wajib diisi.",
                    }));
                  }
                }}
                placeholder="Pilih atau ketik mata kuliah"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <datalist id="satria-courses-list">
                {coursesData.map((item) => (
                  <option key={item.id} value={item.name} />
                ))}
              </datalist>
              {errors.course && <p className="text-xs font-medium text-red-700">{errors.course}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="task-deadline" className="block text-sm font-medium text-slate-700">
                Tenggat Waktu
              </label>
              <input
                id="task-deadline"
                type="date"
                value={deadline}
                onChange={(e) => {
                  const val = e.target.value;
                  setDeadline(val);
                  if (errors.deadline) {
                    setErrors((prev) => ({
                      ...prev,
                      deadline: val.trim().length > 0 ? undefined : "Tenggat waktu wajib dipilih.",
                    }));
                  }
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.deadline && (
                <p className="text-xs font-medium text-red-700">{errors.deadline}</p>
              )}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {editingTaskId !== null ? (
                  <>
                    <Save className="h-4 w-4" aria-hidden="true" />
                    <span>Simpan Perubahan</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Tambah Tugas</span>
                  </>
                )}
              </button>

              {editingTaskId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Batal</span>
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Right/Bottom: Filter Tabs & Task List */}
        <section aria-label="Daftar Tugas Kuliah" className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter status tugas">
              {filterOptions.map((option) => {
                const isSelected = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(option)}
                    className={[
                      "rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-600",
                      isSelected
                        ? "bg-blue-900 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200",
                    ].join(" ")}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs text-slate-500 px-1">
              Menampilkan {filteredTasks.length} tugas
            </span>
          </div>

          {filteredTasks.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <ClipboardList className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-slate-800">
                Belum ada tugas pada kategori ini
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Tambahkan tugas baru melalui formulir atau ubah filter status di atas.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  isEditing={editingTaskId === task.id}
                  onToggleStatus={handleToggleStatus}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
