export const filters = [
  "All",
  "Software",
  "AI/ML",
  "Analytics",
  "UI/UX",
  "Digital Marketing",
] as const;
export type Filter = (typeof filters)[number];
export interface Project {
  title: string;
  category: string;
  filters: Filter[];
  description: string;
  stack: string[];
  repo?: string;
  demo?: string;
  screenshot?: string;
  showcase?: {
    label: string;
    problem: string;
    summary: string;
    illustration?: boolean;
  };
  features?: string[];
}
