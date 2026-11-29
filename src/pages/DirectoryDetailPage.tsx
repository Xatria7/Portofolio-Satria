import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  Building2,
  GraduationCap,
  Heart,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  User,
} from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { fetchUserById } from "../services/userService";
import type { DirectoryUser } from "../types";

/**
 * Dynamic detail page displaying full student/collaborator information from DummyJSON API
 * and favorite status synchronized with Global AppContext.
 */
export function DirectoryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isFavorite, toggleFavorite } = useAppContext();

  const [user, setUser] = useState<DirectoryUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState<number>(0);

  useEffect(() => {
    if (!id) {
      setErrorMessage("ID mahasiswa tidak valid.");
      setIsLoading(false);
      return;
    }

    const targetId = id;
    const controller = new AbortController();

    async function loadUserDetail() {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const fetchedUser = await fetchUserById(targetId, controller.signal);
        setUser(fetchedUser);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        const message =
          error instanceof Error ? error.message : "Gagal memuat detail mahasiswa.";
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadUserDetail();

    return () => {
      controller.abort();
    };
  }, [id, reloadCount]);

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Back Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-600">
          <Link
            to="/direktori"
            className="font-medium text-sky-600 hover:text-blue-700 hover:underline rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            Direktori
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-900">Detail Mahasiswa</span>
        </nav>

        <Link
          to="/direktori"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Direktori</span>
        </Link>
      </div>

      {/* Loading / Error / Detail Card */}
      {isLoading ? (
        <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4 flex flex-col items-center space-y-3">
            <div className="h-28 w-28 rounded-full bg-slate-200" />
            <div className="h-5 w-40 rounded bg-slate-200" />
            <div className="h-4 w-24 rounded bg-slate-200" />
          </div>
          <div className="md:col-span-8 space-y-4">
            <div className="h-6 w-1/2 rounded bg-slate-200" />
            <div className="h-4 w-full rounded bg-slate-200" />
            <div className="h-4 w-5/6 rounded bg-slate-200" />
            <div className="h-10 w-44 rounded-lg bg-slate-200" />
          </div>
        </div>
      ) : errorMessage !== null || user === null ? (
        <section
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-8 text-center space-y-3"
        >
          <AlertCircle className="mx-auto h-10 w-10 text-red-700" aria-hidden="true" />
          <h1 className="text-lg font-semibold text-red-900">
            {errorMessage ?? "Data mahasiswa tidak ditemukan."}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setReloadCount((prev) => prev + 1)}
              className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Coba Lagi</span>
            </button>
            <Link
              to="/direktori"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              Kembali ke Direktori
            </Link>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left Column: Avatar & Contact Info */}
            <div className="md:col-span-5 lg:col-span-4 space-y-5 border-b md:border-b-0 md:border-r border-slate-200 pb-6 md:pb-0 md:pr-6">
              <div className="flex flex-col items-center text-center space-y-3">
                <img
                  src={user.image}
                  alt={`Foto profil ${user.firstName} ${user.lastName}`}
                  className="h-28 w-28 rounded-full border-2 border-blue-100 bg-slate-100 object-cover shadow-sm"
                />
                <div>
                  <h1 className="text-xl font-bold text-slate-900">
                    {user.firstName} {user.lastName}
                  </h1>
                  <p className="font-mono text-xs text-slate-500">@{user.username}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 capitalize">
                  <User className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>
                    {user.gender} • {user.age} tahun
                  </span>
                </span>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100 text-sm">
                <div className="flex items-start gap-2.5 text-slate-700">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                  <span className="break-all font-mono text-xs">{user.email}</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-700">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                  <span className="font-mono text-xs">{user.phone}</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-700">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                  <span className="text-xs leading-relaxed">
                    {user.address.address}, {user.address.city}, {user.address.state},{" "}
                    {user.address.country}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Academic & Professional Details + Favorite Button */}
            <div className="md:col-span-7 lg:col-span-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Profil Akademik &amp; Profesi
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900">
                    {user.company.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFavorite(user)}
                  aria-pressed={isFavorite(user.id)}
                  className={[
                    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-600",
                    isFavorite(user.id)
                      ? "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                      : "bg-blue-900 text-white hover:bg-blue-700",
                  ].join(" ")}
                >
                  <Heart
                    className={["h-4 w-4", isFavorite(user.id) ? "fill-current" : ""].join(" ")}
                    aria-hidden="true"
                  />
                  <span>
                    {isFavorite(user.id) ? "Tersimpan di Favorit" : "Simpan ke Favorit"}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <GraduationCap className="h-4 w-4 text-blue-900" aria-hidden="true" />
                    <span>Institusi / Universitas</span>
                  </p>
                  <p className="text-sm font-semibold text-slate-900">{user.university}</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Building2 className="h-4 w-4 text-blue-900" aria-hidden="true" />
                    <span>Departemen</span>
                  </p>
                  <p className="text-sm font-semibold text-slate-900">{user.company.department}</p>
                </div>

                <div className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Briefcase className="h-4 w-4 text-blue-900" aria-hidden="true" />
                    <span>Organisasi / Perusahaan</span>
                  </p>
                  <p className="text-sm font-semibold text-slate-900">{user.company.name}</p>
                  <p className="text-xs text-slate-600">Jabatan: {user.company.title}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
