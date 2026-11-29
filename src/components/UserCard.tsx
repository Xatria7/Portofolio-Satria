import { Link } from "react-router-dom";
import { ArrowRight, Building2, GraduationCap, Heart, Mail } from "lucide-react";
import type { DirectoryUser } from "../types";

interface UserCardProps {
  user: DirectoryUser;
  isFavorite: boolean;
  onToggleFavorite: (user: DirectoryUser) => void;
}

/**
 * Reusable directory profile card displaying user avatar, academic/role info,
 * favorite toggle button, and detail page link.
 */
export function UserCard({ user, isFavorite, onToggleFavorite }: UserCardProps) {
  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow">
      <div className="space-y-4">
        {/* Top Row: Avatar + Name + Favorite Button */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={user.image}
              alt={`Foto profil ${fullName}`}
              loading="lazy"
              className="h-12 w-12 shrink-0 rounded-full border border-slate-200 bg-slate-100 object-cover"
            />
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-slate-900">{fullName}</h3>
              <p className="truncate text-xs font-medium text-sky-700">{user.company.title}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(user)}
            aria-label={
              isFavorite
                ? `Hapus ${fullName} dari daftar favorit`
                : `Simpan ${fullName} ke daftar favorit`
            }
            aria-pressed={isFavorite}
            className={[
              "shrink-0 rounded-lg border p-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-600",
              isFavorite
                ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                : "border-slate-200 bg-white text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600",
            ].join(" ")}
          >
            <Heart
              className={["h-4 w-4", isFavorite ? "fill-current" : ""].join(" ")}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Metadata */}
        <div className="space-y-1.5 text-xs text-slate-600">
          <p className="flex items-center gap-2 truncate">
            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="truncate">{user.university}</span>
          </p>
          <p className="flex items-center gap-2 truncate">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="truncate">
              {user.company.department} • {user.age} thn
            </span>
          </p>
          <p className="flex items-center gap-2 truncate font-mono text-[11px] text-slate-500">
            <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span className="truncate">{user.email}</span>
          </p>
        </div>
      </div>

      {/* Footer Link */}
      <div className="mt-4 pt-3 border-t border-slate-100">
        <Link
          to={`/direktori/${user.id}`}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-blue-900 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <span>Lihat Detail</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
