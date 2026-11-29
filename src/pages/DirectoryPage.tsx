import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  Heart,
  RefreshCw,
  Search,
  SearchX,
  Send,
  Trash2,
  UserPlus,
} from "lucide-react";
import { Pagination } from "../components/Pagination";
import { UserCard } from "../components/UserCard";
import { useAppContext } from "../context/AppContext";
import { useDebounce } from "../hooks/useDebounce";
import { fetchUsers } from "../services/userService";
import type { DirectoryUser, UserGenderFilter, UserSortOption } from "../types";

const ITEMS_PER_PAGE = 9;

interface RecommendationErrors {
  name?: string;
  role?: string;
  note?: string;
}

interface RecommendationTouched {
  name: boolean;
  role: boolean;
  note: boolean;
}

function parseGenderFilter(value: string | null): UserGenderFilter {
  if (value === "male" || value === "female") {
    return value;
  }
  return "all";
}

function parseSortOption(value: string | null): UserSortOption {
  if (
    value === "name-asc" ||
    value === "name-desc" ||
    value === "age-asc" ||
    value === "age-desc"
  ) {
    return value;
  }
  return "name-asc";
}

function parsePageNumber(value: string | null): number {
  const parsed = Number.parseInt(value ?? "1", 10);
  return Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;
}

function validateRecommendation(name: string, role: string, note: string): RecommendationErrors {
  const errors: RecommendationErrors = {};
  if (name.trim().length === 0) {
    errors.name = "Nama rekan kolaborasi wajib diisi.";
  } else if (name.trim().length < 3) {
    errors.name = "Nama minimal 3 karakter.";
  }

  if (role.trim().length === 0) {
    errors.role = "Peran atau bidang keahlian wajib diisi.";
  } else if (role.trim().length < 3) {
    errors.role = "Peran minimal 3 karakter.";
  }

  if (note.trim().length === 0) {
    errors.note = "Catatan rekomendasi wajib diisi.";
  } else if (note.trim().length < 10) {
    errors.note = "Catatan rekomendasi minimal 10 karakter.";
  }

  return errors;
}

/**
 * Student & Collaborator Directory page backed by DummyJSON API, URL query state,
 * debounced search, Global Context favorites, and controlled collaborator form.
 */
export function DirectoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites, toggleFavorite, isFavorite, recommendations, addRecommendation, removeRecommendation } =
    useAppContext();

  const urlQuery = searchParams.get("q") ?? "";
  const genderFilter = parseGenderFilter(searchParams.get("gender"));
  const sortOption = parseSortOption(searchParams.get("sort"));
  const currentPage = parsePageNumber(searchParams.get("page"));
  const onlyFavorites = searchParams.get("fav") === "1";

  const [searchInput, setSearchInput] = useState<string>(urlQuery);
  const debouncedSearch = useDebounce<string>(searchInput, 350);

  const [users, setUsers] = useState<DirectoryUser[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState<number>(0);

  const [recName, setRecName] = useState<string>("");
  const [recRole, setRecRole] = useState<string>("");
  const [recNote, setRecNote] = useState<string>("");
  const [recTouched, setRecTouched] = useState<RecommendationTouched>({
    name: false,
    role: false,
    note: false,
  });

  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    const normalizedDebounced = debouncedSearch.trim();
    if (normalizedDebounced === urlQuery) {
      return;
    }

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (normalizedDebounced.length > 0) {
          next.set("q", normalizedDebounced);
        } else {
          next.delete("q");
        }
        next.set("page", "1");
        return next;
      },
      { replace: true }
    );
  }, [debouncedSearch, urlQuery, setSearchParams]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const fetched = await fetchUsers(controller.signal);
        setUsers(fetched);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        const message =
          error instanceof Error ? error.message : "Terjadi kesalahan saat mengambil data.";
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadUsers();

    return () => {
      controller.abort();
    };
  }, [reloadCount]);

  const updateParam = (key: string, value: string, resetPage = true): void => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value.length > 0 && value !== "all") {
        next.set(key, value);
      } else {
        next.delete(key);
      }
      if (resetPage) {
        next.set("page", "1");
      }
      return next;
    });
  };

  const handleResetFilters = (): void => {
    setSearchInput("");
    setSearchParams({});
  };

  const processedUsers = useMemo(() => {
    const query = urlQuery.trim().toLowerCase();

    const filtered = users.filter((user) => {
      if (onlyFavorites && !isFavorite(user.id)) {
        return false;
      }

      if (genderFilter !== "all" && user.gender !== genderFilter) {
        return false;
      }

      if (query.length > 0) {
        const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
        const university = user.university.toLowerCase();
        const department = user.company.department.toLowerCase();
        const title = user.company.title.toLowerCase();
        return (
          fullName.includes(query) ||
          university.includes(query) ||
          department.includes(query) ||
          title.includes(query)
        );
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      const nameA = `${a.firstName} ${a.lastName}`;
      const nameB = `${b.firstName} ${b.lastName}`;

      switch (sortOption) {
        case "name-desc":
          return nameB.localeCompare(nameA);
        case "age-asc":
          return a.age - b.age;
        case "age-desc":
          return b.age - a.age;
        case "name-asc":
        default:
          return nameA.localeCompare(nameB);
      }
    });
  }, [users, urlQuery, genderFilter, sortOption, onlyFavorites, isFavorite]);

  const totalPages = Math.max(1, Math.ceil(processedUsers.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedUsers = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return processedUsers.slice(start, start + ITEMS_PER_PAGE);
  }, [processedUsers, safePage]);

  const recErrors = validateRecommendation(recName, recRole, recNote);

  const handleRecommendationSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setRecTouched({ name: true, role: true, note: true });

    if (Object.keys(recErrors).length > 0) {
      return;
    }

    addRecommendation(recName, recRole, recNote);
    setRecName("");
    setRecRole("");
    setRecNote("");
    setRecTouched({ name: false, role: false, note: false });
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
            Direktori Mahasiswa &amp; Kolaborator
          </h1>
          <p className="text-sm md:text-base text-slate-600">
            Eksplorasi profil rekan akademik dengan pencarian, filter,
            dan simpan favorit.
          </p>
        </div>

        <button
          type="button"
          onClick={() => updateParam("fav", onlyFavorites ? "" : "1")}
          aria-pressed={onlyFavorites}
          className={[
            "self-start sm:self-auto inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-600",
            onlyFavorites
              ? "border-red-300 bg-red-50 text-red-700"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
          ].join(" ")}
        >
          <Heart
            className={["h-4 w-4 text-red-600", favorites.length > 0 ? "fill-current" : ""].join(
              " "
            )}
            aria-hidden="true"
          />
          <span>Favorit Tersimpan:</span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-900">
            {favorites.length}
          </span>
        </button>
      </section>

      {/* Control Bar (URL State Synced) */}
      <section
        aria-label="Kontrol pencarian dan penyaringan direktori"
        className="grid grid-cols-1 md:grid-cols-12 gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
      >
        <div className="md:col-span-6 relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Cari nama, universitas, atau peran..."
            aria-label="Cari mahasiswa atau kolaborator"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={genderFilter}
            onChange={(e) => updateParam("gender", e.target.value)}
            aria-label="Filter berdasarkan gender"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="all">Semua Gender</option>
            <option value="male">Laki-laki (Male)</option>
            <option value="female">Perempuan (Female)</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={sortOption}
            onChange={(e) => updateParam("sort", e.target.value)}
            aria-label="Urutkan daftar mahasiswa"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="name-asc">Urutkan: Nama A–Z</option>
            <option value="name-desc">Urutkan: Nama Z–A</option>
            <option value="age-asc">Urutkan: Usia Termuda</option>
            <option value="age-desc">Urutkan: Usia Tertua</option>
          </select>
        </div>
      </section>

      {/* API Data States: Loading / Error / Empty / Data */}
      {isLoading ? (
        <section aria-label="Memuat data direktori" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-slate-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-2/3 rounded bg-slate-200" />
                  <div className="h-3 w-1/2 rounded bg-slate-200" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-full rounded bg-slate-200" />
                <div className="h-3 w-4/5 rounded bg-slate-200" />
                <div className="h-3 w-3/4 rounded bg-slate-200" />
              </div>
              <div className="h-8 w-full rounded-lg bg-slate-200" />
            </div>
          ))}
        </section>
      ) : errorMessage !== null ? (
        <section
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-6 text-center space-y-3"
        >
          <AlertCircle className="mx-auto h-10 w-10 text-red-700" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-red-900">Gagal Memuat Data API</h2>
            <p className="text-sm text-red-800">{errorMessage}</p>
          </div>
          <button
            type="button"
            onClick={() => setReloadCount((prev) => prev + 1)}
            className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Coba Lagi</span>
          </button>
        </section>
      ) : paginatedUsers.length === 0 ? (
        <section className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
          <SearchX className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-slate-800">Data tidak ditemukan</h2>
            <p className="text-sm text-slate-500">
              Tidak ada mahasiswa atau kolaborator yang cocok dengan kriteria pencarian saat ini.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            Reset Filter
          </button>
        </section>
      ) : (
        <section aria-label="Hasil Direktori Mahasiswa" className="space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-mono">
              Menampilkan {paginatedUsers.length} dari {processedUsers.length} data
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                isFavorite={isFavorite(user.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>

          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={(page) => updateParam("page", String(page), false)}
          />
        </section>
      )}

      {/* Controlled Collaborator Recommendation Form & List */}
      <section
        aria-labelledby="recommendation-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-4 border-t border-slate-200"
      >
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-900 border border-blue-100">
              <UserPlus className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="recommendation-heading" className="text-lg font-semibold text-slate-900">
                Rekomendasi Kolaborator
              </h2>
              <p className="text-xs text-slate-600">
                Tambahkan catatan rekomendasi rekan untuk proyek mendatang.
              </p>
            </div>
          </div>

          <form onSubmit={handleRecommendationSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="rec-name" className="block text-sm font-medium text-slate-700">
                Nama Rekan
              </label>
              <input
                id="rec-name"
                type="text"
                value={recName}
                onChange={(e) => {
                  setRecName(e.target.value);
                  setRecTouched((prev) => ({ ...prev, name: true }));
                }}
                onBlur={() => setRecTouched((prev) => ({ ...prev, name: true }))}
                placeholder="Contoh: Ahmad Fauzi"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {recTouched.name && recErrors.name && (
                <p className="text-xs font-medium text-red-700">{recErrors.name}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rec-role" className="block text-sm font-medium text-slate-700">
                Peran / Keahlian
              </label>
              <input
                id="rec-role"
                type="text"
                value={recRole}
                onChange={(e) => {
                  setRecRole(e.target.value);
                  setRecTouched((prev) => ({ ...prev, role: true }));
                }}
                onBlur={() => setRecTouched((prev) => ({ ...prev, role: true }))}
                placeholder="Contoh: Backend Engineer (Node.js)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {recTouched.role && recErrors.role && (
                <p className="text-xs font-medium text-red-700">{recErrors.role}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rec-note" className="block text-sm font-medium text-slate-700">
                Catatan Rekomendasi
              </label>
              <textarea
                id="rec-note"
                rows={3}
                value={recNote}
                onChange={(e) => {
                  setRecNote(e.target.value);
                  setRecTouched((prev) => ({ ...prev, note: true }));
                }}
                onBlur={() => setRecTouched((prev) => ({ ...prev, note: true }))}
                placeholder="Tuliskan alasan atau pengalaman kolaborasi (min. 10 karakter)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {recTouched.note && recErrors.note && (
                <p className="text-xs font-medium text-red-700">{recErrors.note}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Simpan Rekomendasi</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-800">
              Daftar Catatan Kolaborator
            </h3>
            <span className="font-mono text-xs text-slate-500">
              {recommendations.length} catatan
            </span>
          </div>

          {recommendations.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              Belum ada catatan rekomendasi kolaborator. Isi formulir di samping untuk menambahkan.
            </div>
          ) : (
            <div className="space-y-3">
              {recommendations.map((item) => (
                <article
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold text-slate-900">{item.name}</h4>
                      <span className="rounded-md bg-sky-50 border border-sky-200 px-2 py-0.5 text-xs font-medium text-sky-700">
                        {item.role}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.note}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      Ditambahkan: {item.createdAt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeRecommendation(item.id)}
                    aria-label={`Hapus catatan ${item.name}`}
                    className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
