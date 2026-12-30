export interface PublicationItem {
  id: string;
  title: string;
  publisher: string;
  year: string;
}

export interface CvData {
  fullName: string;
  executiveTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  biography: string;
  researchFocus: string;
  experiences: {
    id: string;
    organization: string;
    role: string;
    dates: string;
    bullets: string[];
  }[];
  publications: PublicationItem[];
  grantsAndHonors: string[];
  languages: string[];
  education: string;
}
