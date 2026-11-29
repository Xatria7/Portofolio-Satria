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
export type TaskFilter = "Semua" | TaskStatus;

export interface Task {
  id: string;
  title: string;
  course: string;
  deadline: string;
  status: TaskStatus;
}

export type ProjectCategory = "Web" | "Data" | "UI/UX";
export type ProjectFilter = "Semua" | ProjectCategory;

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
  username: string;
  email: string;
  age: number;
  gender: string;
  phone: string;
  image: string;
  university: string;
  company: {
    department: string;
    name: string;
    title: string;
  };
  address: {
    address: string;
    city: string;
    state: string;
    country: string;
  };
}

export interface DummyJsonUsersResponse {
  users: DirectoryUser[];
  total: number;
  skip: number;
  limit: number;
}

export type UserGenderFilter = "all" | "male" | "female";
export type UserSortOption = "name-asc" | "name-desc" | "age-asc" | "age-desc";

export interface CollaboratorRecommendation {
  id: string;
  name: string;
  role: string;
  note: string;
  createdAt: string;
}
