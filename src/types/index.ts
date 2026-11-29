export type DayOfWeek = "Senin" | "Selasa" | "Rabu" | "Kamis" | "Jumat" | "Sabtu";

export interface Course {
  id: number;
  name: string;
  day: DayOfWeek;
  time: string;
  room: string;
  lecturer: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface OrganizationExperience {
  id: string;
  name: string;
  role: string;
  scope: string;
}

export interface StudentProfile {
  fullName: string;
  shortName: string;
  initials: string;
  nim: string;
  program: string;
  semester: number;
  institution: string;
  githubUsername: string;
  githubUrl: string;
  bio: string;
  skills: SkillGroup[];
  organizations: OrganizationExperience[];
}

export type TaskStatus = "Belum Selesai" | "Selesai";

export interface Task {
  id: string;
  title: string;
  course: string;
  deadline: string;
  status: TaskStatus;
}

export type ProjectCategory = "Web" | "Data" | "UI/UX";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  techStack: string[];
  url?: string;
}

export interface DirectoryUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  gender: string;
  phone: string;
  image: string;
  university: string;
  company: {
    department: string;
    title: string;
  };
  address: {
    city: string;
    state: string;
  };
}
