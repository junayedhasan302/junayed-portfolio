export interface Project {
  number: string;
  slug: string;
  title: string;
  category: string;
  badge?: string;
  description: string;
  keyFeatures: string[];
  technologies: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}
