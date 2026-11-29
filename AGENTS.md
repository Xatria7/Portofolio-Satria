# Workspace Rules & Token Efficiency Guidelines

## 1. Gaya Komunikasi (Hemat Token)
- Jawab dengan sangat singkat (maksimal 3-5 poin ringkas tentang file yang dibuat/diubah).
- JANGAN menulis ulang isi kode panjang di kolom chat; langsung tulis ke dalam file proyek.
- Jangan meminta konfirmasi untuk langkah teknis kecil yang sudah jelas tertulis di `PRD.md` dan `Design.MD`.

## 2. Standar Kode & Anti-Loop Error
- Gunakan **TypeScript Strict**: Dilarang menggunakan tipe `any`. Definisikan semua `interface` dan `type` di `src/types/` terlebih dahulu sebelum membuat komponen.
- Gunakan **Tailwind CSS** dan **`lucide-react`** untuk seluruh styling dan ikon. Jangan menginstal library UI tambahan yang tidak diperlukan.
- Saat membuat file `.env`, wajib langsung membuat `.env.example` dan memastikan `.env` ada di `.gitignore`.

## 3. Alur Eksekusi & Verifikasi
- Kerjakan tugas secara bertahap per modul (jangan mengubah file yang tidak relevan dengan langkah yang sedang diminta).
- JANGAN menjalankan perintah `npm run dev` yang memblokir terminal.
- Untuk memverifikasi kode tanpa error, jalankan `npm run build` satu kali saja setelah seluruh file pada satu tahap selesai dibuat.