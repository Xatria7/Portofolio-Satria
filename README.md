# Portal Akademik Satria

Aplikasi portal akademik pribadi berbasis **React 19 + TypeScript + Vite** yang menampilkan profil mahasiswa, daftar tugas, proyek, dan direktori pengguna dari API eksternal.

---

## Bagian 1 — Tooling & Infrastruktur Proyek

### 1.1 Git

**Git** adalah *version control system* (VCS) terdistribusi yang melacak setiap perubahan pada kode sumber. Dalam proyek ini Git digunakan untuk:

- **Mencatat riwayat perubahan** — setiap `git commit` menyimpan *snapshot* kode yang bisa dikembalikan kapan saja.
- **Branching & merging** — memungkinkan pengembangan fitur secara paralel di branch terpisah lalu digabungkan ke branch utama.
- **Kolaborasi** — memudahkan beberapa developer bekerja pada repository yang sama melalui `git push` / `git pull`.

File `.gitignore` di root proyek memastikan folder `node_modules/`, `dist/`, dan file `.env` tidak ikut ter-*commit*.

### 1.2 npm (Node Package Manager)

**npm** adalah *package manager* bawaan Node.js yang mengelola dependensi proyek. Peran npm dalam proyek ini:

| Perintah | Fungsi |
|---|---|
| `npm install` | Mengunduh seluruh dependensi yang terdaftar di `package.json` ke folder `node_modules/`. |
| `npm run dev` | Menjalankan Vite dev server dengan Hot Module Replacement (HMR). |
| `npm run build` | Menjalankan `tsc -b` (type-check) lalu `vite build` untuk menghasilkan bundle produksi di folder `dist/`. |
| `npm run preview` | Menjalankan server lokal untuk melihat hasil build produksi. |

File `package.json` juga mendefinisikan metadata proyek (nama, versi) serta memisahkan `dependencies` (runtime) dan `devDependencies` (hanya dibutuhkan saat development). `package-lock.json` mengunci versi exact setiap paket agar build konsisten di semua mesin.

### 1.3 TypeScript — Compiler & Transpiler

**TypeScript** adalah *superset* dari JavaScript yang menambahkan **static typing**. Browser tidak bisa menjalankan TypeScript secara langsung, sehingga dibutuhkan proses **transpilasi** (mengubah `.ts` / `.tsx` → `.js`).

Peran TypeScript di proyek ini:

- **Compiler / Type-checker** — perintah `tsc -b` pada script `build` memeriksa seluruh kode terhadap type errors **sebelum** bundling. Konfigurasi ada di `tsconfig.json`, `tsconfig.app.json`, dan `tsconfig.node.json`.
- **Transpiler** — saat development, Vite menggunakan **esbuild** (bukan `tsc`) untuk mentranspilasi TypeScript ke JavaScript dengan sangat cepat tanpa melakukan type-checking penuh.
- **Strict mode** — proyek ini menggunakan TypeScript strict; semua tipe didefinisikan secara eksplisit di `src/types/index.ts` dan tidak menggunakan tipe `any`.

> **Istilah penting:**
> - **Compiler** — program yang menerjemahkan kode dari satu bahasa ke bahasa lain (TS → JS).
> - **Transpiler** — subset dari compiler yang menerjemahkan antar bahasa dengan level abstraksi serupa (mis. TS → JS, JSX → JS).

### 1.4 Vite — Bundler & Dev Server

**Vite** adalah *build tool* modern yang berperan sebagai **bundler** dan **dev server**.

```
                ┌──────────────┐
  .tsx/.ts ───► │  Vite + esbuild  │ ───► .js (dev, sangat cepat)
                └──────────────┘
                ┌──────────────┐
  .tsx/.ts ───► │  Vite + Rollup   │ ───► bundle .js optimized (prod)
                └──────────────┘
```

| Aspek | Penjelasan |
|---|---|
| **Dev Server** | Menyajikan modul ES secara native ke browser dengan HMR — perubahan kode langsung terlihat tanpa full reload. |
| **Bundler (produksi)** | Menggunakan **Rollup** di balik layar untuk menggabungkan seluruh modul menjadi file statis yang teroptimasi (*tree-shaking*, *code-splitting*, *minification*). |
| **Plugin** | Proyek ini menggunakan `@vitejs/plugin-react` (mendukung JSX/React Fast Refresh) dan `@tailwindcss/vite` (integrasi Tailwind CSS v4). |

> **Bundler** — alat yang menggabungkan banyak file sumber (JS, CSS, aset) menjadi satu atau beberapa file output yang efisien untuk browser.

Konfigurasi Vite ada di `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

### 1.5 Environment Variables

**Environment variables** adalah variabel konfigurasi yang disimpan di luar kode sumber agar nilai sensitif atau lingkungan-spesifik tidak ter-*hardcode*.

Di Vite, environment variables yang diawali prefix `VITE_` akan tersedia di sisi klien melalui `import.meta.env`.

```
# .env.example
VITE_APP_NAME="Portal Akademik Satria"
VITE_APP_VERSION="1.0.0"
```

| File | Fungsi |
|---|---|
| `.env` | Menyimpan nilai aktual (tidak di-commit ke Git). |
| `.env.example` | Template referensi yang menunjukkan variabel apa saja yang dibutuhkan (di-commit ke Git). |

Akses di kode:

```ts
const appName = import.meta.env.VITE_APP_NAME; // "Portal Akademik Satria"
```

> **Kenapa perlu?** Memisahkan konfigurasi dari kode membuat aplikasi lebih aman dan mudah dideploy di berbagai lingkungan (development, staging, production) tanpa mengubah kode.

---

## Bagian 2 — Komponen React, Props, State & Event Handling

### 2.1 Komponen React

Komponen adalah blok bangunan UI di React. Setiap komponen adalah **fungsi TypeScript** yang mengembalikan JSX. Proyek ini memiliki komponen-komponen berikut:

#### Komponen UI Reusable (`src/components/`)

| Komponen | Fungsi |
|---|---|
| `Navbar` | Navigasi utama aplikasi dengan link ke setiap halaman. |
| `Footer` | Footer dengan informasi hak cipta. |
| `Pagination` | Komponen paginasi generik untuk membagi daftar menjadi beberapa halaman. |
| `ProjectCard` | Kartu tampilan proyek yang menampilkan judul, kategori, ringkasan, dan tech stack. |
| `StatusBadge` | Badge visual yang menunjukkan status tugas ("Selesai" / "Belum Selesai"). |
| `TaskItem` | Baris item tugas yang menampilkan detail dan tombol ubah status. |
| `UserCard` | Kartu profil user dari direktori, termasuk tombol favorit. |

#### Halaman (`src/pages/`)

| Halaman | Fungsi |
|---|---|
| `HomePage` | Dashboard utama: profil mahasiswa, jadwal kuliah, skill, dan organisasi. |
| `TasksPage` | Daftar tugas kuliah dengan fitur filter status dan toggle selesai/belum. |
| `ProjectsPage` | Galeri proyek dengan filter berdasarkan kategori (Web, Data, UI/UX). |
| `DirectoryPage` | Direktori pengguna dari API eksternal dengan pencarian, filter, sort, dan paginasi. |
| `DirectoryDetailPage` | Halaman detail profil pengguna berdasarkan ID (route parameter). |

#### Layout (`src/layouts/`)

| Layout | Fungsi |
|---|---|
| `MainLayout` | Membungkus seluruh halaman dengan Navbar (atas) dan Footer (bawah), menggunakan `<Outlet />` dari React Router. |

### 2.2 Props

**Props** (properties) adalah data yang dikirim dari komponen **induk** ke komponen **anak** — aliran data satu arah (*one-way data flow*). Props bersifat **read-only** di komponen penerima.

Contoh pada `StatusBadge`:

```tsx
// Komponen menerima props bertipe TaskStatus
interface StatusBadgeProps {
  status: TaskStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const isComplete = status === "Selesai";
  return (
    <span className={isComplete ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}>
      {status}
    </span>
  );
}

// Penggunaan di komponen induk:
<StatusBadge status="Selesai" />
```

Contoh lain — `Pagination` menerima props `currentPage`, `totalPages`, dan callback `onPageChange`:

```tsx
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
```

### 2.3 State

**State** adalah data internal komponen yang bisa **berubah** seiring waktu dan menyebabkan komponen di-*render* ulang saat nilainya berubah.

Dikelola menggunakan hook `useState`:

```tsx
// Di TasksPage — melacak filter aktif
const [filter, setFilter] = useState<TaskFilter>("Semua");

// Di DirectoryPage — melacak input pencarian
const [searchQuery, setSearchQuery] = useState("");

// Di AppContext — melacak daftar favorit secara global
const [favorites, setFavorites] = useState<DirectoryUser[]>(() =>
  loadFromStorage<DirectoryUser[]>(FAVORITES_STORAGE_KEY, [])
);
```

> **Perbedaan Props vs State:**
> | | Props | State |
> |---|---|---|
> | Dimiliki oleh | Komponen induk | Komponen itu sendiri |
> | Bisa diubah? | Tidak (read-only) | Ya, via setter (`setState`) |
> | Trigger re-render? | Ya, jika nilainya berubah | Ya, jika nilainya berubah |

### 2.4 Event Handling

**Event handling** adalah cara React merespons interaksi pengguna (klik, input, submit, dll). Event handler ditulis sebagai fungsi dan diteruskan sebagai props ke elemen JSX.

Contoh-contoh di proyek ini:

```tsx
// 1. onClick — Toggle status tugas
<button onClick={() => toggleStatus(task.id)}>
  {task.status === "Selesai" ? "Tandai Belum Selesai" : "Tandai Selesai"}
</button>

// 2. onChange — Filter pencarian
<input
  type="text"
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  placeholder="Cari pengguna..."
/>

// 3. onSubmit — Form rekomendasi kolaborator
<form onSubmit={(e) => {
  e.preventDefault();
  addRecommendation(name, role, note);
}}>
  {/* ... input fields ... */}
</form>
```

Event handler juga sering dikirim sebagai **callback props** dari komponen induk ke anak — misalnya `onPageChange` pada `Pagination`, atau `toggleFavorite` dari `AppContext`.

---

## Bagian 3 — Arsitektur Aplikasi

### 3.1 Routing (`react-router-dom`)

**React Router** (`react-router-dom` v7) mengelola navigasi antar halaman tanpa reload browser (*client-side routing*). Konfigurasi routing ada di `App.tsx`:

```tsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<MainLayout />}>
      <Route index element={<HomePage />} />           {/* / */}
      <Route path="tugas" element={<TasksPage />} />    {/* /tugas */}
      <Route path="proyek" element={<ProjectsPage />} /> {/* /proyek */}
      <Route path="direktori" element={<DirectoryPage />} /> {/* /direktori */}
      <Route path="direktori/:id" element={<DirectoryDetailPage />} /> {/* /direktori/42 */}
      <Route path="*" element={<Navigate to="/" replace />} /> {/* catch-all → redirect */}
    </Route>
  </Routes>
</BrowserRouter>
```

| Konsep | Penjelasan |
|---|---|
| **Nested Routes** | Semua halaman berada di dalam `<MainLayout />` sehingga Navbar dan Footer selalu tampil. |
| **Dynamic Route** | `direktori/:id` menggunakan parameter URL `:id` yang diambil dengan `useParams()`. |
| **Catch-all** | `path="*"` menangkap URL yang tidak cocok dan redirect ke halaman utama. |
| **`<Outlet />`** | Ditempatkan di `MainLayout` sebagai "slot" tempat halaman anak di-render. |
| **`<Link />` / `<NavLink />`** | Digunakan di `Navbar` untuk navigasi tanpa reload. |

### 3.2 State Management (Context API)

Proyek ini menggunakan **React Context API** untuk state global — tanpa library eksternal seperti Redux.

```
AppProvider (src/context/AppContext.tsx)
├── favorites: DirectoryUser[]       ← daftar user yang difavoritkan
│   ├── toggleFavorite(user)         ← tambah / hapus favorit
│   └── isFavorite(userId)           ← cek apakah user difavoritkan
├── recommendations: CollaboratorRecommendation[]
│   ├── addRecommendation(name, role, note)
│   └── removeRecommendation(id)
└── Persistensi: localStorage (via utils/storage.ts)
```

Akses state global di komponen mana pun menggunakan custom hook `useAppContext()`:

```tsx
const { favorites, toggleFavorite, isFavorite } = useAppContext();
```

Data juga **dipersistensi** ke `localStorage` menggunakan helper `saveToStorage()` dan `loadFromStorage()` di `src/utils/storage.ts`, sehingga data favorit dan rekomendasi tidak hilang saat browser di-refresh.

### 3.3 API (Fetching Data Eksternal)

Proyek ini mengambil data dari **DummyJSON API** (`https://dummyjson.com/users`) sebagai sumber data direktori pengguna.

Service layer ada di `src/services/userService.ts`:

```tsx
// Mengambil daftar 60 user
export async function fetchUsers(signal?: AbortSignal): Promise<DirectoryUser[]> {
  const response = await fetch("https://dummyjson.com/users?limit=60", { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = (await response.json()) as DummyJsonUsersResponse;
  return data.users;
}

// Mengambil detail user berdasarkan ID
export async function fetchUserById(id: string, signal?: AbortSignal): Promise<DirectoryUser> {
  const response = await fetch(`https://dummyjson.com/users/${id}`, { signal });
  if (!response.ok) throw new Error(response.status === 404 ? "Tidak ditemukan" : `HTTP ${response.status}`);
  return (await response.json()) as DirectoryUser;
}
```

| Pola | Penjelasan |
|---|---|
| **`fetch` API** | Digunakan untuk HTTP request ke API eksternal. |
| **`AbortSignal`** | Mendukung pembatalan request (misalnya saat komponen unmount) untuk mencegah memory leak. |
| **Separation of concerns** | Logika API dipisahkan di folder `services/`, tidak langsung di dalam komponen. |
| **Type-safety** | Response di-*cast* ke tipe TypeScript (`DirectoryUser`, `DummyJsonUsersResponse`). |

### 3.4 Custom Hooks

**Custom hooks** adalah fungsi yang mengenkapsulasi logika stateful agar bisa dipakai ulang di banyak komponen. Konvensi penamaan selalu diawali `use`.

#### `useDebounce<T>(value, delay)` — `src/hooks/useDebounce.ts`

Menunda pembaruan nilai hingga pengguna berhenti mengetik selama `delay` milidetik (default 350ms). Digunakan untuk optimasi pencarian agar tidak memfilter data setiap keystroke.

```tsx
const [searchQuery, setSearchQuery] = useState("");
const debouncedQuery = useDebounce(searchQuery, 350);

// debouncedQuery hanya berubah 350ms setelah user berhenti mengetik
// → digunakan untuk memfilter data, bukan searchQuery langsung
```

#### `useAppContext()` — `src/context/AppContext.tsx`

Custom hook untuk mengakses Context API secara aman. Jika digunakan di luar `<AppProvider>`, akan melempar error yang jelas.

### 3.5 Struktur Folder

```
Portofolio-Satria/
├── public/                   # Aset statis (favicon, dll.)
├── src/
│   ├── components/           # Komponen UI reusable
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── Pagination.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── TaskItem.tsx
│   │   └── UserCard.tsx
│   ├── context/              # React Context untuk state global
│   │   └── AppContext.tsx
│   ├── data/                 # Data statis (lokal, bukan dari API)
│   │   ├── profileData.ts     # Profil mahasiswa, jadwal, skill
│   │   ├── projectsData.ts    # Daftar proyek
│   │   └── tasksData.ts       # Daftar tugas kuliah
│   ├── hooks/                # Custom React hooks
│   │   └── useDebounce.ts
│   ├── layouts/              # Layout wrapper (Navbar + Outlet + Footer)
│   │   └── MainLayout.tsx
│   ├── pages/                # Komponen halaman (1 file = 1 route)
│   │   ├── DirectoryDetailPage.tsx
│   │   ├── DirectoryPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── ProjectsPage.tsx
│   │   └── TasksPage.tsx
│   ├── services/             # Fungsi pemanggilan API eksternal
│   │   └── userService.ts
│   ├── types/                # Definisi interface & type TypeScript
│   │   └── index.ts
│   ├── utils/                # Fungsi utilitas (localStorage helper)
│   │   └── storage.ts
│   ├── App.tsx               # Root component & konfigurasi routing
│   ├── main.tsx              # Entry point aplikasi (ReactDOM.createRoot)
│   ├── index.css             # Stylesheet global (Tailwind CSS)
│   └── vite-env.d.ts         # Type declarations untuk Vite env
├── .env                      # Environment variables (tidak di-commit)
├── .env.example              # Template environment variables
├── .gitignore                # Daftar file/folder yang diabaikan Git
├── index.html                # HTML entry point (Vite SPA)
├── package.json              # Dependensi & scripts npm
├── package-lock.json         # Lock file versi dependensi
├── tsconfig.json             # Konfigurasi utama TypeScript
├── tsconfig.app.json         # Konfigurasi TS untuk kode aplikasi
├── tsconfig.node.json        # Konfigurasi TS untuk kode Node (vite.config)
└── vite.config.ts            # Konfigurasi Vite (plugins)
```

| Folder | Prinsip |
|---|---|
| `components/` | **Reusability** — komponen kecil yang bisa dipakai di banyak halaman. |
| `pages/` | **Route-based** — satu file = satu halaman/route. |
| `context/` | **Global state** — state yang perlu diakses lintas komponen. |
| `services/` | **Separation of concerns** — logika API terpisah dari UI. |
| `hooks/` | **Logic reuse** — logika stateful yang bisa dipakai ulang. |
| `types/` | **Type-safety** — definisi tipe terpusat, menghindari duplikasi. |
| `utils/` | **Pure functions** — helper tanpa side-effect terkait React. |
| `layouts/` | **Konsistensi UI** — struktur visual yang konsisten di semua halaman. |
| `data/` | **Static data** — data lokal yang tidak berasal dari API. |

---

## Tech Stack

| Teknologi | Versi | Peran |
|---|---|---|
| React | 19.1 | Library UI berbasis komponen |
| TypeScript | 5.8 | Static typing & type-safety |
| Vite | 6.3 | Build tool, dev server & bundler |
| Tailwind CSS | 4.1 | Utility-first CSS framework |
| React Router | 7.6 | Client-side routing |
| Lucide React | 0.511 | Library ikon SVG |

---

## Cara Menjalankan

```bash
# 1. Clone repository
git clone <repository-url>
cd Portofolio-Satria

# 2. Install dependensi
npm install

# 3. Salin environment variables
cp .env.example .env

# 4. Jalankan dev server
npm run dev

# 5. Build untuk produksi
npm run build
```
