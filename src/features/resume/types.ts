export interface WorkExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface ResumeCvData {
  photoUrl?: string;
  firstName?: string;
  lastName?: string;
  fullName: string;
  professionalTitle: string;
  jobTarget?: string;
  email: string;
  phone: string;
  address?: string;
  cityState?: string;
  country?: string;
  postalCode?: string;
  drivingLicense?: string;
  dateOfBirth?: string;
  placeOfBirth?: string;
  nationality?: string;
  location: string;
  linkedin: string;
  github?: string;
  website: string;
  summary: string;
  skills: string[];
  experiences: WorkExperienceItem[];
  education: string;
  certifications?: string[];
  languages?: string[];
  publications?: string[];
  portfolioUrl?: string;
}
