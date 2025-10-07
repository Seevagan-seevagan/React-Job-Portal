
export type ApplyForm = {
  firstName: string;
  lastName: string;
  email: string;
  about: string;
};

export type Job = {
  id: string;
  title: string;
  company: string;
  experience: number;
  skills: string; // comma separated
  description: string;
  applied?: boolean;
  applicant?: ApplyForm | null;
};
