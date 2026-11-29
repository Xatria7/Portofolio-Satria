# Design Specification Document (`Design.MD`)
**Proyek:** Website Profil & Portal Akademik Mahasiswa (Satria Dwi Cahya Fatiawan)  
**Referensi Konsep:** Website Profil Mahasiswa (Hero Profil, Tabel Mata Kuliah, Portofolio, dan Modul Tugas Terintegrasi)

---

## 1. Arah Visual & Prinsip Desain
- **Gaya Utama:** *Clean Academic-Tech Portfolio* — perpaduan antara portofolio personal yang bersih, mudah dipindai (*scannable*), dan antarmuka aplikasi web modern.
- **Prioritas Penilaian:** Desain harus memudahkan dosen penguji menemukan identitas mahasiswa (Nama & NIM), mengecek tabel mata kuliah, serta menguji setiap fitur interaktif (CRUD tugas, filter proyek, pencarian API, dan validasi form) tanpa kebingungan navigasi.
- **Styling Stack:** Gunakan **Tailwind CSS** untuk konsistensi *spacing* dan responsivitas, serta **`lucide-react`** untuk ikon antarmuka yang tajam dan seragam.

---

## 2. Sistem Warna (Color Palette)
Gunakan mode terang (*Light Mode*) sebagai tampilan utama agar kontras tinggi, profesional, dan nyaman dibaca di berbagai layar:

- **Background Utama:** `#F8FAFC` (*Slate 50* — latar belakang halaman lembut, tidak menyilaukan)
- **Surface / Card:** `#FFFFFF` (*White* — dengan border halus `#E2E8F0` / *Slate 200* dan bayangan tipis `shadow-sm`)
- **Primary Brand:** `#1E3A8A` (*Blue 900* — untuk header utama, tombol aksi utama, dan aksen identitas akademik)
- **Primary Hover:** `#1D4ED8` (*Blue 700*)
- **Secondary Accent:** `#0284C7` (*Sky 600* — untuk badge kategori, tautan aktif, dan sorotan interaktif)
- **Text Primary:** `#0F172A` (*Slate 900* — judul dan teks utama)
- **Text Secondary:** `#475569` (*Slate 600* — deskripsi, subjudul, metadata)
- **Status Semantik:**
  - *Selesai / Sukses:* Background `#DCFCE7`, Teks `#166534` (*Emerald/Green*)
  - *Belum Selesai / Peringatan:* Background `#FEF3C7`, Teks `#92400E` (*Amber*)
  - *Error / Hapus:* Background `#FEE2E2`, Teks `#991B1B` (*Red*)

---

## 3. Tipografi (Typography)
Impor Google Fonts pada `index.html`:
- **Font Utama (Heading & Body):** `Plus Jakarta Sans` atau `Inter`
  - Page Title (`H1`): `text-2xl md:text-3xl font-bold tracking-tight`
  - Section Heading (`H2`): `text-xl font-semibold text-slate-900`
  - Card Title (`H3`): `text-base font-semibold text-slate-800`
  - Body Text: `text-sm md:text-base leading-relaxed text-slate-600`
- **Font Monospace (Data Teknis):** `JetBrains Mono`
  - Digunakan khusus untuk menampilkan **NIM (`1247050078`)**, **Kode Mata Kuliah / SKS**, **Tenggat Waktu**, dan **Versi Aplikasi (`.env`)**.

---

## 4. Tata Letak Global & Navigasi (`MainLayout`)
- **Container Utama:** `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8` agar konten terpusat rapi di layar lebar maupun laptop.
- **Navbar (Sticky Top):**
  - Posisi `sticky top-0 z-50` dengan latar putih semi-transparan (`bg-white/90 backdrop-blur border-b border-slate-200`).
  - **Kiri:** Identitas singkat (`Satria.dev` atau `Satria Dwi Cahya F.`) dengan badge kecil `1247050078`.
  - **Kanan (Desktop):** 4 menu navigasi dengan indikator aktif yang jelas (`text-blue-900 font-semibold border-b-2 border-blue-900`):
    1. `Beranda` (`/`)
    2. `Tugas Kuliah` (`/tugas`)
    3. `Portofolio` (`/proyek`)
    4. `Direktori API` (`/direktori`)
  - **Mobile (< 768px):** Tombol ikon *Hamburger* yang membuka menu *dropdown* vertikal dengan animasi halus.
- **Footer:**
  - Minimalis di bagian bawah halaman, menampilkan hak cipta mahasiswa (`Satria Dwi Cahya Fatiawan — Teknik Informatika UIN SGD Bandung`), tautan ke GitHub (`github.com/Xatria7`), serta pembacaan nilai variabel `.env` (`VITE_APP_NAME` & `VITE_APP_VERSION`).

---

## 5. Spesifikasi Desain per Halaman

### A. Halaman Beranda & Profil (`/`)
Mengadaptasi struktur antarmuka website profil mahasiswa menjadi tampilan modern:
1. **Hero Profile Section:**
   - Kartu utama dengan aksen gradien lembut biru tua (`from-blue-950 via-blue-900 to-slate-900`) dan teks putih kontras tinggi.
   - Menampilkan foto/avatar inisial (`SD`), **Nama Lengkap**, **NIM (`1247050078`)**, **Program Studi & Universitas**, **Bio Singkat**, serta 2 tombol CTA (`Lihat Daftar Tugas` menuju `/tugas` dan `Jelajahi Portofolio` menuju `/proyek`).
2. **Section Tabel Mata Kuliah (Semester 5):**
   - Dibungkus dalam kartu putih (`rounded-xl border border-slate-200 overflow-hidden`).
   - Tabel responsif (`overflow-x-auto`) dengan header tabel berwarna lembut (`bg-slate-100 text-slate-700 uppercase text-xs font-semibold`).
   - Kolom tabel: `No`, `Nama Mata Kuliah`, `SKS` (ditampilkan sebagai *pill badge*), dan `Status/Keterangan`. Baris memiliki efek `hover:bg-slate-50`.
3. **Grid Keahlian & Pengalaman Organisasi (2 Kolom di Desktop):**
   - **Kolom Kiri (Keahlian Teknis):** Kelompok *badge/tag* kategori (Bahasa Pemrograman, Web/Mobile, Data/AI, Tools).
   - **Kolom Kanan (Pengalaman Organisasi):** Timeline/kartu ringkas untuk **IT Fair** (Divisi Hackathon & UI/UX) dan **ARSENIC** (Kompetisi Olahraga Tingkat JABAR).

### B. Halaman Manajer Tugas Kuliah (`/tugas` — Tugas 6)
1. **Header & Ringkasan Status:**
   - Judul halaman + indikator jumlah tugas (`Total`, `Belum Selesai`, `Selesai`) dan badge nama aplikasi dari `.env`.
2. **Form Input / Edit Tugas:**
   - Kartu form di bagian atas (atau *side-by-side* di layar desktop) berisi input **Judul Tugas**, pilihan/input **Mata Kuliah**, dan **Tenggat Waktu**, dengan tombol `Tambah Tugas` (atau `Simpan Perubahan` & `Batal` saat mode edit aktif).
3. **Kontrol Filter & Daftar Tugas:**
   - Tab/Pill filter: `Semua`, `Belum Selesai`, `Selesai`.
   - Setiap item tugas (`TaskItem`) berbentuk baris/kartu rapi dengan:
     - Tombol status interaktif (ikon centang hijau jika *Selesai*, lingkaran kosong jika *Belum Selesai*).
     - Judul tugas (teks dicoret lembut `line-through text-slate-400` jika status *Selesai*), badge nama mata kuliah, dan tanggal tenggat.
     - Tombol aksi ikon `Edit` (biru/amber) dan `Hapus` (merah) di sisi kanan.

### C. Halaman Portofolio Interaktif (`/proyek` — Tugas 7)
1. **Toolbar Filter & Tambah Proyek:**
   - Baris atas berisi tombol filter kategori (`Semua`, `Web`, `Data`, `UI/UX`) di sebelah kiri dan tombol `+ Tambah Proyek` di sebelah kanan yang memunculkan form input proyek baru (*collapsible*).
2. **Grid Kartu Proyek (`ProjectCard`):**
   - Grid responsif (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`).
   - Setiap kartu memiliki:
     - Badge kategori di sudut atas + tombol hapus (`Trash` ikon) yang halus.
     - Judul proyek dan ringkasan singkat.
     - Tombol **Lihat Detail / Sembunyikan Detail** (*Conditional Rendering*) yang membuka panel deskripsi lengkap dan daftar *tech stack* yang dipakai pada proyek tersebut.

### D. Halaman Direktori Mahasiswa API (`/direktori` & `/direktori/:id` — Tugas 8)
1. **Control Bar (URL State Synced):**
   - Satu baris kontrol responsif berisi:
     - Input **Search** dengan ikon kaca pembesar (`debounced`).
     - Dropdown **Filter** (misal berdasarkan gender atau departemen/peran).
     - Dropdown **Sorting** (`Nama A-Z`, `Nama Z-A`, `Usia Termuda`, `Usia Tertua`).
   - Indikator kecil jumlah rekan yang disimpan ke **Favorit** (terhubung ke Global `AppContext`).
2. **Tampilan 3 Kondisi Data API:**
   - **Loading State:** Grid *skeleton card* animasi `animate-pulse` (6 kartu placeholder) saat mengambil data dari API.
   - **Error State:** Kotak peringatan merah lembut dengan ikon error, pesan penjelasan, dan tombol `Coba Lagi`.
   - **Empty State:** Kotak netral di tengah halaman dengan ikon pencarian kosong, pesan `"Data tidak ditemukan"`, dan tombol `Reset Filter`.
3. **Grid Kartu Mahasiswa (`UserCard`) & Pagination:**
   - Grid 3 kolom menampilkan foto profil dari API, nama lengkap, peran/universitas, email, tombol **Simpan Favorit** (ikon hati/bintang), dan tombol **Lihat Detail** menuju `/direktori/:id`.
   - Kontrol **Pagination** di bagian bawah (`Sebelumnya`, nomor halaman aktif, `Berikutnya`).
4. **Form Rekomendasi Kolaborator (Validasi Terkontrol):**
   - Bagian khusus di bawah/samping direktori untuk menambah catatan rekomendasi rekan kolaborasi baru dengan validasi langsung (pesan error merah muncul tepat di bawah field yang kosong atau kurang dari panjang karakter minimum).
5. **Halaman Detail (`/direktori/:id`):**
   - Breadcrumb navigasi (`Direktori / Detail Mahasiswa`), kartu profil lengkap dua kolom (foto & info kontak di kiri; detail akademik/pekerjaan & tombol toggle Favorit di kanan), serta tombol `Kembali ke Direktori`.

---

## 6. Interaksi & Mikro-Animasi
- Gunakan transisi halus (`transition-all duration-200`) pada tombol, hover kartu, dan perubahan tab filter.
- Semua elemen interaktif (tombol, input, link navigasi) wajib memiliki *focus ring* yang jelas (`focus:outline-none focus:ring-2 focus:ring-blue-600`) demi aksesibilitas.