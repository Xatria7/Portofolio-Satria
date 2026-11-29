import type { Course, StudentProfile } from "../types";

export const studentProfile: StudentProfile = {
  fullName: "Satria Dwi Cahya Fatiawan",
  shortName: "Portofolio Satria",
  initials: "SD",
  nim: "1247050078",
  program: "Teknik Informatika",
  semester: 5,
  institution: "UIN Sunan Gunung Djati Bandung",
  githubUsername: "Xatria7",
  githubUrl: "https://github.com/Xatria7",
  bio: "Mahasiswa Teknik Informatika semester 5 di UIN Sunan Gunung Djati Bandung dengan minat pada pengembangan aplikasi web, rekayasa perangkat lunak, analisis data, dan desain UI/UX.",
  skills: [
    {
      category: "Bahasa Pemrograman",
      items: ["TypeScript", "JavaScript", "Python", "Java", "C++", "Kotlin", "SQL"],
    },
    {
      category: "Web & Mobile",
      items: ["React", "Vite", "HTML/CSS", "Android Studio (XML/Kotlin)", "Streamlit"],
    },
    {
      category: "Data & AI",
      items: ["pandas", "scikit-learn", "Seaborn", "Looker Studio", "Orange Data Mining"],
    },
    {
      category: "Desain & DevOps",
      items: ["Figma", "Git/GitHub", "Docker"],
    },
  ],
  organizations: [
    {
      id: "it-fair",
      name: "IT Fair",
      role: "Panitia Divisi Hackathon dan UI/UX",
      scope: "Event Teknologi & Kompetisi Mahasiswa",
    },
    {
      id: "arsenic",
      name: "ARSENIC",
      role: "Panitia Kompetisi Olahraga Tingkat Jawa Barat (JABAR)",
      scope: "Kepanitiaan Regional Jawa Barat",
    },
  ],
};

export const coursesData: Course[] = [
  {
    id: 1,
    name: "Manajemen Basis Data",
    day: "Senin",
    time: "12:40 - 15:10",
    room: "R.4.12",
    lecturer: "Wildan Budiawan Zulfikar S.T., M.Kom.",
  },
  {
    id: 2,
    name: "Manajemen Proyek Perangkat Lunak",
    day: "Senin",
    time: "15:30 - 18:00",
    room: "R.4.01",
    lecturer: "Agung Wahana S.E., M.T.",
  },
  {
    id: 3,
    name: "Pengembangan Aplikasi Mobile",
    day: "Selasa",
    time: "15:30 - 18:00",
    room: "R.4.01",
    lecturer: "H. Aldy Rialdy Atmadja M.T.",
  },
  {
    id: 4,
    name: "Jaringan Komputer",
    day: "Rabu",
    time: "07:00 - 09:30",
    room: "R.4.11",
    lecturer: "Cecep Nurul Alam M.T.",
  },
  {
    id: 5,
    name: "Interaksi Manusia dan Komputer",
    day: "Kamis",
    time: "07:00 - 09:30",
    room: "R.4.01",
    lecturer: "Dr. Cepy Slamet S.T., M.Kom.",
  },
  {
    id: 6,
    name: "Pengembangan Aplikasi Web",
    day: "Jumat",
    time: "07:00 - 09:30",
    room: "Gedung R.3.9",
    lecturer: "Muhammad Deden Firdaus ST, M.Kom.",
  },
  {
    id: 7,
    name: "Inteligensia Buatan",
    day: "Jumat",
    time: "12:40 - 15:10",
    room: "R.4.09",
    lecturer: "Jumadi ST., M.Cs.",
  },
];
