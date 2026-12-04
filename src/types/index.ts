export type ProjectDiscipline = 'web' | 'design' | 'photography';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  discipline: ProjectDiscipline;
  category: 'web-app' | 'saas-ai' | 'brand-identity' | 'mobile-ui' | 'photo-editorial' | 'photo-street';
  categoryLabel: string;
  featured: boolean;
  year: string;
  client: string;
  role: string;
  summary: string;
  metrics: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  accentColor?: string;
  thumbnailGradient: string;
  highlights: string[];
  challenge: string;
  solution: string;
  // Specific Photography & Visual Art attributes
  photoMeta?: {
    camera: string;
    lens: string;
    settings: string; // e.g., "1/500s • f/2.0 • ISO 100"
    location: string;
    palette: string[];
  };
  // Specific Design deliverables
  designDeliverables?: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  skills: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: {
    name: string;
    level: number;
    category: string;
    isPrimary?: boolean;
  }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  position: string;
  company: string;
  avatarInitials: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  projectType: string;
  budgetRange: string;
  message: string;
}
