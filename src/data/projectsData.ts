import type { Project } from "../types";

export const initialProjectsData: Project[] = [
  {
    id: "proj-1",
    title: "E-Commerce Data Analytics & RFM Dashboard",
    category: "Data",
    summary:
      "Analisis segmentasi pelanggan menggunakan model RFM pada dataset e-commerce Olist dengan visualisasi interaktif.",
    description:
      "Proyek analisis data end-to-end menggunakan dataset transaksi Olist untuk mengidentifikasi segmen pelanggan terbaik, pola retensi, dan performa penjualan wilayah melalui dashboard interaktif berbasis Streamlit.",
    techStack: ["Python", "pandas", "scikit-learn", "Seaborn", "Streamlit"],
    url: "https://dashboard-satria.streamlit.app",
  },
  {
    id: "proj-2",
    title: "Media Pembelajaran WebAR Rambu Lalu Lintas",
    category: "Web",
    summary:
      "Aplikasi edukasi interaktif berbasis WebAR dengan elemen gamifikasi untuk pengenalan rambu lalu lintas.",
    description:
      "Aplikasi web tanpa instalasi tambahan yang memanfaatkan teknologi Augmented Reality berbasis browser untuk menampilkan model 3D rambu lalu lintas disertai kuis interaktif dan sistem skor gamifikasi.",
    techStack: ["TypeScript", "React", "WebAR", "HTML/CSS", "Vite"],
  },
  {
    id: "proj-3",
    title: "Dashboard & Analisis Prediktif Penjualan Supermarket",
    category: "Data",
    summary:
      "Pelaporan BI interaktif menggunakan Looker Studio dan pemodelan regresi penjualan di Orange Data Mining.",
    description:
      "Mengolah data transaksi ritel supermarket menjadi dashboard metrik KPI di Looker Studio serta membangun model prediksi tren penjualan berbasis regresi untuk mendukung keputusan stok dan promosi.",
    techStack: ["Looker Studio", "Orange Data Mining", "SQL", "Python"],
  },
  {
    id: "proj-4",
    title: "Evaluasi Usability & UX Meta AI",
    category: "UI/UX",
    summary:
      "Studi pengujian pengalaman pengguna pada fitur Meta AI menggunakan metode System Usability Scale (SUS) dan UEQ.",
    description:
      "Riset evaluasi kegunaan (usability testing) yang mengukur efektivitas, efisiensi, serta kepuasan pengguna terhadap interaksi Meta AI melalui instrumen kuesioner terstandar SUS dan User Experience Questionnaire (UEQ).",
    techStack: ["Figma", "SUS", "UEQ", "UX Research"],
  },
  {
    id: "proj-5",
    title: "Perancangan Sistem Manajemen Tugas TIMO",
    category: "UI/UX",
    summary:
      "Pemodelan proses bisnis, Data Flow Diagram (DFD), dan prototipe antarmuka untuk aplikasi kolaborasi mahasiswa.",
    description:
      "Merancang arsitektur aliran informasi sistem manajemen tugas kolaboratif TIMO mulai dari Context Diagram, DFD Level 1, hingga rancangan antarmuka pengguna yang fokus pada kemudahan pelacakan progres tim.",
    techStack: ["Figma", "DFD", "Business Process Modeling", "UI/UX Design"],
  },
];
