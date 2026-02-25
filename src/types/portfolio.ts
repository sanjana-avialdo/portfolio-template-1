export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface Skill {
  name: string;
  category: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  bio: string;
  email: string;
  location: string;
  avatarUrl?: string;
  resumeUrl?: string;
  navItems: NavItem[];
  socialLinks: SocialLink[];
  projects: Project[];
  skills: Skill[];
  experiences: Experience[];
}
