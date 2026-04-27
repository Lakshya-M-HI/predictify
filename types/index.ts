// ─── Service Types ───────────────────────────────────────────────────────────

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  price: string;
  shortDesc: string;
  fullDesc: string;
  tags: string[];
  accentColor: string;
  includes: string[];
  subServices?: SubService[];
}

export interface SubService {
  name: string;
  price: string;
}

// ─── Pricing Types ────────────────────────────────────────────────────────────

export interface PricingRow {
  service: string;
  deliverables: string[];
  price: string;
  highlight?: boolean;
}

// ─── Project / Case Study Types ───────────────────────────────────────────────

export interface CaseStudy {
  id: string;
  tag: string;
  accentColor: string;
  title: string;
  industry: string;
  tools: string[];
  problem: string;
  approach: string;
  outcome: string;
  metrics: Metric[];
}

export interface Metric {
  value: string;
  label: string;
}

// ─── Blog Types ───────────────────────────────────────────────────────────────

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  accentColor: string;
  readTime: string;
  date: string;
  tags: string[];
}

// ─── Navigation Types ─────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

// ─── Stat Types ───────────────────────────────────────────────────────────────

export interface Stat {
  value: string;
  label: string;
  icon?: string;
}

// ─── Testimonial Types ────────────────────────────────────────────────────────

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

// ─── Tool Types ───────────────────────────────────────────────────────────────

export interface Tool {
  name: string;
  category: string;
  description: string;
  icon: string;
}

// ─── FAQ Types ────────────────────────────────────────────────────────────────

export interface FAQ {
  question: string;
  answer: string;
}
