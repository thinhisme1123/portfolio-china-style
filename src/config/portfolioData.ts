// ==========================================
// ĐỊNH NGHĨA KIỂU DỮ LIỆU (KHÔNG CHỈNH SỬA PHẦN NÀY)
// ==========================================
export interface NavigationLink {
  name: string;
  href: string;
}

export interface HeroData {
  name: string;
  titles: string; 
  ctaText: string;
}

export interface Skill {
  name: string;
  subtitle: string;
}

export interface AboutData {
  heading: string;
  paragraphs: string[];
  skillsHeading: string;
  skills: Skill[];
}

export interface Project {
  title: string;
  description: string;
}

export interface ProjectsData {
  heading: string;
  subheading: string;
  viewAllText: string;
  items: Project[];
}

export interface ContactData {
  heading: string;
  sealText: string;
  sealSubText: string;
  successHeading: string;
  successMessage: string;
}

export interface FooterData {
  name: string;
  message: string;
}

export interface SeoData {
  title: string;
  description: string;
  keywords: string[];
}

export interface SplashData {
  enterText: string;
}

export interface PortfolioData {
  navLinks: NavigationLink[];
  hero: HeroData;
  about: AboutData;
  projectsGallery: ProjectsData;
  contact: ContactData;
  footer: FooterData;
  seo: SeoData;
  splash: SplashData;
}
