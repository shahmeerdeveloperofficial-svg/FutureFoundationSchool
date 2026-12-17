export const DEFAULT_VACANCIES = [
  {
    id: "montessori-directress",
    title: "Montessori Directress",
    category: "Teaching",
    location: "Rawalpindi & Islamabad Campuses",
    type: "Full-Time",
    summary:
      "Certified Montessori educators passionate about early childhood sensorial, phonics, and activity-based learning.",
  },
  {
    id: "primary-middle-teacher",
    title: "Primary & Middle School Teacher",
    category: "Teaching",
    location: "All Nationwide Campuses",
    type: "Full-Time",
    summary:
      "Dedicated subject teachers for English, Mathematics, Science, Urdu, and Social Studies (Grades 1 to 8).",
  },
  {
    id: "subject-specialist",
    title: "Senior Subject Specialist / Lecturer",
    category: "Teaching",
    location: "Matric & F.Sc. Wing",
    type: "Full-Time",
    summary:
      "M.Phil / Master's qualified educators for Physics, Chemistry, Biology, Mathematics, and English (Grades 9–12).",
  },
  {
    id: "ai-robotics-instructor",
    title: "AI, Robotics & Computer Science Instructor",
    category: "STEM",
    location: "Head Office & Main Campuses",
    type: "Full-Time",
    summary:
      "Tech-savvy instructors for coding, robotics kits, smart classrooms, and STEAM project mentoring.",
  },
  {
    id: "quran-islamiat-teacher",
    title: "Qur'an & Islamiat Educator",
    category: "Teaching",
    location: "All Campuses",
    type: "Full-Time",
    summary:
      "Qari / Alim / M.A. Islamiat teachers skilled in Nazra, Tajweed, Seerat-un-Nabi (PBUH), and student Tarbiyah.",
  },
  {
    id: "campus-coordinator",
    title: "Campus Coordinator / Wing Head",
    category: "Administration",
    location: "Rawalpindi & Network Campuses",
    type: "Full-Time",
    summary:
      "Experienced academic leaders to oversee timetable planning, faculty mentoring, and academic quality assurance.",
  },
  {
    id: "admissions-front-desk",
    title: "Admissions Counselor & Front Desk Officer",
    category: "Administration",
    location: "Main & Regional Offices",
    type: "Full-Time",
    summary:
      "Well-spoken, organized professionals to welcome parents, manage admissions inquiries, and coordinate campus tours.",
  },
  {
    id: "sports-pe-coach",
    title: "Physical Education & Sports Coach",
    category: "Support",
    location: "Main Campus & Sports Grounds",
    type: "Full-Time / Part-Time",
    summary:
      "Energetic coaches for athletics, cricket, football, morning PT drills, and annual sports gala preparation.",
  },
];

const JOBS_STORAGE_KEY = "ffs_vacancies_config_v1";

export function readStoredVacancies() {
  if (typeof window === "undefined") return DEFAULT_VACANCIES;
  try {
    const raw = window.localStorage.getItem(JOBS_STORAGE_KEY);
    if (!raw) return DEFAULT_VACANCIES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_VACANCIES;
  } catch {
    return DEFAULT_VACANCIES;
  }
}

export async function fetchLatestVacancies() {
  const local = readStoredVacancies();
  if (typeof window === "undefined") return local;
  try {
    const res = await fetch(`/jobs-config.json?ts=${Date.now()}`, {
      cache: "no-store",
    });
    if (!res.ok) return local;
    const data = await res.json();
    const hasLocal = Boolean(window.localStorage.getItem(JOBS_STORAGE_KEY));
    if (!hasLocal && Array.isArray(data?.vacancies) && data.vacancies.length > 0) {
      return data.vacancies;
    }
    return local;
  } catch {
    return local;
  }
}

export function saveVacanciesList(vacancies) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(vacancies));
  }
  return vacancies;
}

export function resetVacanciesList() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(JOBS_STORAGE_KEY);
  }
  return DEFAULT_VACANCIES;
}
