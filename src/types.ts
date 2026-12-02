export type Category = 'all' | 'technology' | 'products' | 'research' | 'ventures' | 'ideas';

export interface FocusArea {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  icon: string;
  accentColor: string;
}

export interface EducationInfo {
  degree: string;
  specialization: string;
  institution: string;
  university: string;
  cgpa: string;
}

export interface SocialLink {
  name: string;
  url: string;
  handle: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  platformName: string;
  tagline: string;
  secondaryTagline: string;
  headline: string;
  intro: string;
  bio: string[];
  philosophy: string;
  email: string;
  socials: SocialLink[];
  education: EducationInfo;
  areasOfFocus: FocusArea[];
  currentFocus: {
    heading: string;
    description: string;
  };
}

export interface ProjectProblemRow {
  painPoint: string;
  rootCause: string;
  solution: string;
}

export interface ProjectTradeoff {
  id: string;
  title: string;
  decision: string;
  rationale: string;
  guardrail: string;
}

export interface ProjectCapability {
  id: string;
  title: string;
  summary: string;
  details: string[];
  icon: string;
}

export interface ProjectOutcome {
  category: string;
  headline: string;
  details: string;
  metricBadge: string;
}

export interface ProjectSurface {
  route: string;
  title: string;
  description: string;
}

export interface ProjectKpi {
  label: string;
  value: string;
  sublabel: string;
  accent?: 'default' | 'emerald' | 'sky';
}

export interface ProjectCaseStudy {
  role: string;
  version: string;
  license: string;
  executivePitch: string;
  kpis?: ProjectKpi[];
  problems: ProjectProblemRow[];
  tradeoffs: ProjectTradeoff[];
  capabilities: ProjectCapability[];
  outcomes: ProjectOutcome[];
  surfaces: ProjectSurface[];
  distributionAssets: string[];
  nextHorizon: string[];
}

export interface ProjectItem {
  id: string;
  category: 'products' | 'works' | 'designs' | 'research';
  title: string;
  tagline: string;
  description: string;
  badge?: string;
  role?: string;
  year: string;
  metrics?: { label: string; value: string }[];
  tags: string[];
  link?: string;
  image?: string;
  highlights?: string[];
  featured?: boolean;
  accentColor?: string;
  caseStudy?: ProjectCaseStudy;
}

export interface WritingItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: string;
  link: string;
}
