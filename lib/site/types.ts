export interface SiteNavItem {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description?: string }[];
}

export interface SiteStat {
  value: string;
  unit?: string;
  label: string;
  note?: string;
}

export interface SiteEsgCard {
  category: string;
  title: string;
  value: string;
  unit?: string;
  description?: string;
}

export interface SiteNewsItem {
  title: string;
  date: string;
  href: string;
  category?: string;
}

export interface SiteLinkColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SiteConfig {
  id: string;
  brand: {
    name: string;
    logoText?: string;
    logoSrc?: string;
    tagline: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  header: {
    variant: "corporate" | "classic" | "minimal" | "center" | "daewoong";
    nav: SiteNavItem[];
    utilityLinks?: { label: string; href: string }[];
    cta?: { label: string; href: string };
  };
  footer: {
    variant: "corporate" | "standard" | "clean";
    columns: SiteLinkColumn[];
    familySites?: { label: string; href: string }[];
    legalLinks: { label: string; href: string }[];
    copyright: string;
  };
  hero: {
    eyebrow?: string;
    title: string;
    subtitle: string;
    ctaPrimary?: { label: string; href: string };
    ctaSecondary?: { label: string; href: string };
  };
  stats: {
    title: string;
    subtitle: string;
    items: SiteStat[];
    link?: { label: string; href: string };
  };
  esg: {
    title: string;
    subtitle: string;
    cards: SiteEsgCard[];
    link?: { label: string; href: string };
  };
  news: {
    title: string;
    items: SiteNewsItem[];
    link?: { label: string; href: string };
  };
  highlights: {
    business: { title: string; description: string; link: { label: string; href: string } };
    career: { title: string; description: string; link: { label: string; href: string } };
  };
}

export type HeaderVariant = SiteConfig["header"]["variant"];
export type FooterVariant = SiteConfig["footer"]["variant"];
