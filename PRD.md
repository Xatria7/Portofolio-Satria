# Product Requirements Document (PRD): Website Profil & Portal Akademik Mahasiswa

## 1. Ringkasan Proyek
Membangun aplikasi web berbasis **React + TypeScript + Vite** yang berfungsi sebagai **Website Profil Pribadi Mahasiswa** sekaligus mengintegrasikan tiga tugas mata kuliah **Pengenalan Aplikasi Web** (Tugas 6, Tugas 7, dan Tugas 8) ke dalam satu aplikasi terpadu dengan navigasi *client-side routing*.

---

## 2. Profil Mahasiswa & Data Awal (Konteks Pemilik)
Gunakan data autentik berikut sebagai konten default pada halaman Beranda/Profil dan Portofolio:

- **Nama Lengkap:** Satria Dwi Cahya Fatiawan
- **NIM:** 1247050078
- **Program Studi:** Teknik Informatika (Semester 5)
- **Institusi:** UIN Sunan Gunung Djati Bandung
- **Username GitHub:** Xatria7
- **Bio Singkat:** Mahasiswa Teknik Informatika semester 5 di UIN Sunan Gunung Djati Bandung dengan minat pada pengembangan aplikasi web, rekayasa perangkat lunak, analisis data, dan desain UI/UX.
- **Keahlian Teknis (Tech Stack & Tools):**
  - Bahasa Pemrograman: TypeScript, JavaScript, Python, Java, C++, Kotlin, SQL
  - Web & Mobile: React, Vite, HTML/CSS, Android Studio (XML/Kotlin), Streamlit
  - Data & AI: pandas, scikit-learn, Seaborn, Looker Studio, Orange Data Mining
  - Desain & DevOps: Figma, Git/GitHub, Docker
- **Pengalaman Organisasi & Kepanitiaan:**
  - **IT Fair** — Panitia Divisi Hackathon dan UI/UX
  - **ARSENIC** — Panitia Kompetisi Olahraga Tingkat Jawa Barat (JABAR)
- **Data Awal Tabel Mata Kuliah Semester 5:**
  1. Pengenalan Aplikasi Web (3 SKS)
  2. Sistem Operasi (3 SKS)
  3. Pemrograman Basis Data (3 SKS)
  4. Jaringan Komputer (3 SKS)
  5. Rekayasa Perangkat Lunak (3 SKS)
  *(Catatan untuk Agent: Jika pengguna melampirkan screenshot atau teks tabel mata kuliah tambahan dari Google Sites, perbarui daftar ini agar persis sama dengan lampiran pengguna.)*
- **Data Awal Portofolio Proyek (Untuk Halaman Proyek / Tugas 7):**
  1. **E-Commerce Data Analytics & RFM Dashboard** (Kategori: Data) — Analisis dataset Olist menggunakan Python dan visualisasi interaktif berbasis Streamlit (`dashboard-satria.streamlit.app`).
  2. **Media Pembelajaran WebAR Rambu Lalu Lintas** (Kategori: Web) — Aplikasi edukasi berbasis WebAR dengan elemen gamifikasi.
  3. **Dashboard & Analisis Prediktif Penjualan Supermarket** (Kategori: Data) — Pelaporan interaktif menggunakan Looker Studio dan pemodelan regresi di Orange Data Mining.
  4. **Evaluasi Usability & UX Meta AI** (Kategori: UI/UX) — Pengujian pengalaman pengguna menggunakan metode System Usability Scale (SUS) dan UEQ.
  5. **Perancangan Sistem Manajemen Tugas TIMO** (Kategori: UI/UX) — Pemodelan proses bisnis dan Data Flow Diagram (DFD) untuk aplikasi kolaborasi mahasiswa.

---

## 3. Arsitektur Navigasi & Halaman (React Router)
Gunakan `react-router-dom` dengan struktur **Nested Routes** di dalam komponen layout utama (`MainLayout` yang memuat `Navbar` di atas, `<Outlet />` di tengah, dan `Footer` di bawah) tanpa reload halaman penuh:

1. **`/` — Halaman Beranda & Profil (`HomePage.tsx`)**
   - Menampilkan identitas lengkap mahasiswa (Nama: Satria Dwi Cahya Fatiawan, NIM: 1247050078, Prodi, Universitas, Bio).
   - Menampilkan **Tabel Mata Kuliah** yang rapi dan responsif.
   - Menampilkan ringkasan keahlian teknis dan pengalaman organisasi.
2. **`/tugas` — Halaman Manajer Tugas Kuliah (`TasksPage.tsx` — Pemenuhan Tugas 6)**
   - Aplikasi CRUD pengelola daftar tugas kuliah dengan persistensi `localStorage`.
   - Fitur wajib: menampilkan daftar tugas, menambah tugas baru (judul tugas, nama mata kuliah, tenggat waktu), mengedit tugas, menghapus tugas, serta mengubah status tugas (`"Belum Selesai"` / `"Selesai"`).
   - Dilengkapi filter berdasarkan status tugas dan menampilkan informasi nama/versi aplikasi dari file `.env`.
3. **`/proyek` — Halaman Portofolio Interaktif (`ProjectsPage.tsx` — Pemenuhan Tugas 7)**
   - Menampilkan daftar proyek portofolio menggunakan *reusable card components* (`map()` dan `key`).
   - Fitur interaktif wajib (minimal 3):
     1. Filter proyek berdasarkan kategori (`Semua`, `Web`, `Data`, `UI/UX`).
     2. Tambah proyek baru dan hapus proyek dari daftar secara dinamis menggunakan `useState`.
     3. Tombol *Show/Hide Detail* (*conditional rendering*) untuk melihat deskripsi lengkap dan teknologi yang digunakan pada setiap proyek.
4. **`/direktori` — Halaman Direktori Mahasiswa API (`DirectoryPage.tsx` — Pemenuhan Tugas 8)**
   - Mengambil data dari Public API gratis: `https://dummyjson.com/users` (menggunakan `fetch` atau `axios` yang dipisahkan ke folder `src/services/`).
   - Menangani 3 kondisi UI secara eksplisit: **Loading State** (indikator loading), **Error State** (pesan error jika fetch gagal), dan **Empty State** (pesan jika hasil pencarian kosong).
   - Fitur pengelolaan data wajib:
     - **Search:** Pencarian berdasarkan nama/kata kunci.
     - **Filter:** Penyaringan berdasarkan peran/departemen atau gender.
     - **Sorting:** Pengurutan berdasarkan nama (A-Z / Z-A) atau usia.
     - **Pagination:** Pembagian daftar data menjadi beberapa halaman.
     - **URL State:** Menyimpan parameter pencarian, filter, dan nomor halaman di URL query params (`useSearchParams`).
   - **Formulir Interaktif & Validasi:** Formulir *controlled components* untuk menambahkan catatan rekomendasi rekan kolaborasi/mahasiswa baru ke state lokal/global, lengkap dengan validasi wajib isi dan panjang karakter minimum beserta pesan error validasi.
5. **`/direktori/:id` — Halaman Detail Mahasiswa (`DirectoryDetailPage.tsx` — Pemenuhan Tugas 8)**
   - **Dynamic Route** yang mengambil parameter `id` dari URL (`useParams`) dan menampilkan informasi lengkap mahasiswa tersebut dari API, disertai tombol kembali dan tombol simpan ke daftar favorit (menggunakan Global Context).

---

## 4. Persyaratan Teknis Ketat (Checklist Penilaian)

### A. Kebutuhan TypeScript & Konfigurasi (Tugas 6)
- Buat file `.env` dan `.env.example` di root proyek berisi variabel non-rahasia:
  - `VITE_APP_NAME="Portal Akademik Satria"`
  - `VITE_APP_VERSION="1.0.0"`
- Pastikan `.env` terdaftar di `.gitignore` agar kredensial tidak bocor ke GitHub.
- Kode TypeScript wajib memuat contoh nyata dari:
  - **Primitive types:** `string`, `number`, `boolean`.
  - **Array:** `Task[]`, `Project[]`, `Course[]`.
  - **Interface:** `Task`, `Project`, `Course`, `DirectoryUser`.
  - **Type alias & Union type:** `type TaskStatus = "Belum Selesai" | "Selesai";` dan `type ProjectCategory = "Web" | "Data" | "UI/UX";`.
  - **Generics sederhana:** Buat fungsi utilitas generik di `src/utils/storage.ts`, misalnya `saveToStorage<T>(key: string, data: T): void` dan `loadFromStorage<T>(key: string, fallback: T): T`.

### B. Kebutuhan Komponen & State Management (Tugas 7 & 8)
- Minimal **5+ reusable components** dalam file terpisah di `src/components/` (`Navbar.tsx`, `Footer.tsx`, `ProjectCard.tsx`, `TaskItem.tsx`, `UserCard.tsx`, `Pagination.tsx`, `StatusBadge.tsx`).
- Menerapkan seluruh jenis state:
  - **Local State (`useState`):** Kontrol buka/tutup menu mobile, modal/detail toggle, dan state lokal komponen.
  - **Global State (`Context API`):** `AppContext.tsx` di `src/context/` untuk menyimpan daftar rekan/mahasiswa favorit yang dapat diakses dari halaman Direktori maupun Detail.
  - **Server State:** Data hasil *fetching* API beserta status `loading` dan `error`.
  - **URL State (`useSearchParams`):** Sinkronisasi query search, filter, sort, dan halaman aktif pada URL `/direktori`.
  - **Form State:** Controlled inputs dengan validasi real-time pada form tambah tugas dan form direktori.
- Minimal **1 Custom Hook** di `src/hooks/` (contoh: `useDebounce.ts` untuk menunda eksekusi pencarian atau `useFetch.ts` untuk pengambilan data API).

---

## 5. Struktur Folder Wajib (Separation of Concerns)
Susun struktur direktori `src/` secara ketat sebagai berikut:

```text
src/
├── components/       # Komponen UI reusable (Navbar, Footer, Cards, Pagination, Badges)
├── context/          # Global state menggunakan React Context API (AppContext.tsx)
├── data/             # Data awal profil Satria, tabel mata kuliah, dan daftar proyek
├── hooks/            # Custom hooks (useDebounce.ts, dll.)
├── layouts/          # Layout pembungkus rute (MainLayout.tsx)
├── pages/            # Halaman utama (HomePage, TasksPage, ProjectsPage, DirectoryPage, DirectoryDetailPage)
├── services/         # Pemanggilan Public API (userService.ts)
├── types/            # Definisi TypeScript (interface, type alias, union type)
├── utils/            # Fungsi helper & generics (storage.ts)
├── App.tsx           # Konfigurasi React Router (Nested & Dynamic Routes)
└── main.tsx          # Entry point aplikasi