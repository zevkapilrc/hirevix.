export interface ResumeData {
  name: string;
  email: string;
  phone?: string;
  skills: string[];
  experience: {
    company: string;
    title: string;
    duration: string;
    highlights: string[];
  }[];
  education: {
    institution: string;
    degree: string;
    year: string;
  }[];
  atsScore: number;
  salaryPrediction: number;
}
