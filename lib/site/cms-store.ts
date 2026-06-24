/** CMS 데이터 타입 + localStorage 키 (Admin ↔ Site 연동) */

export const CMS_KEYS = {
  notices: "myz-admin-notices",
  gallery: "myz-admin-gallery",
  popups: "myz-admin-popups",
  heroSlides: "myz-admin-hero-slides",
} as const;

export interface CmsPopup {
  id: string;
  title: string;
  body: string;
  link?: string;
  linkLabel?: string;
  imageUrl?: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;
  published: boolean;
}

export interface CmsHeroSlide {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle: string;
  ctaPrimaryLabel?: string;
  ctaPrimaryHref?: string;
  ctaSecondaryLabel?: string;
  ctaSecondaryHref?: string;
  imageUrl?: string;
  sortOrder: number;
  startDate: string;
  endDate: string;
  published: boolean;
}

import type { BoardNotice, GalleryItem } from "@/lib/admin/board-store";
import { DEFAULT_GALLERY, DEFAULT_NOTICES } from "@/lib/admin/board-store";
import { SITE_IMAGES } from "@/lib/site/images";

export type { BoardNotice, GalleryItem };
export { DEFAULT_NOTICES, DEFAULT_GALLERY };

export const DEFAULT_POPUPS: CmsPopup[] = [
  {
    id: "p1",
    title: "2026 상반기 프로젝트 접수 안내",
    body: "MYZ Studio와 함께할 신규 프로젝트를 모집합니다. 일정 및 견적은 고객문의를 통해 안내드립니다.",
    link: "/contact",
    linkLabel: "문의하기",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    published: true,
  },
];


export const DEFAULT_HERO_SLIDES: CmsHeroSlide[] = [
  {
    id: "h1",
    eyebrow: "Creative Digital Agency",
    title: "혁신적인 기술과\n감각적인 디자인으로\n비즈니스의 미래를 엽니다",
    subtitle: "10년 차 이상의 그래픽·웹개발·공간(VMD)·AI 전문가 그룹이 성능과 디자인이 완벽하게 조화된 비즈니스 경험을 제공합니다.",
    ctaPrimaryLabel: "프로젝트 문의",
    ctaPrimaryHref: "/contact",
    ctaSecondaryLabel: "회사소개",
    ctaSecondaryHref: "/about",
    imageUrl: SITE_IMAGES.hero[0],
    sortOrder: 0,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    published: true,
  },
  {
    id: "h2",
    eyebrow: "AI Web Builder",
    title: "AI 기반 자동\n웹 빌더 솔루션",
    subtitle: "특허 취득 핵심 기술로 더 빠르고, 더 세련된 기업 홈페이지를 구축합니다.",
    ctaPrimaryLabel: "사업영역 보기",
    ctaPrimaryHref: "/business",
    ctaSecondaryLabel: "포트폴리오",
    ctaSecondaryHref: "/portfolio",
    imageUrl: SITE_IMAGES.hero[1],
    sortOrder: 1,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    published: true,
  },
];

export function isWithinSchedule(startDate: string, endDate: string, now = new Date()) {
  const d = now.toISOString().slice(0, 10);
  return d >= startDate && d <= endDate;
}

export function readCms<T>(key: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T[];
  } catch {
    /* ignore */
  }
  return fallback;
}

export function writeCms<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function getActivePopups(now = new Date()): CmsPopup[] {
  return readCms(CMS_KEYS.popups, DEFAULT_POPUPS).filter(
    (p) => p.published && isWithinSchedule(p.startDate, p.endDate, now),
  );
}

export function getActiveHeroSlides(now = new Date()): CmsHeroSlide[] {
  return readCms(CMS_KEYS.heroSlides, DEFAULT_HERO_SLIDES)
    .filter((s) => s.published && isWithinSchedule(s.startDate, s.endDate, now))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPublishedNotices(): BoardNotice[] {
  return readCms(CMS_KEYS.notices, DEFAULT_NOTICES).filter((n) => n.published);
}

export function getPublishedGallery(): GalleryItem[] {
  return readCms(CMS_KEYS.gallery, DEFAULT_GALLERY).filter((g) => g.published);
}
