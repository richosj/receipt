import type { SiteConfig, SiteNavItem } from "./types";

/** 빌더 공통 네비 — 회사소개, CEO인사말, 연혁, 사업영역, 고객지원 */
export const BUILDER_NAV: SiteNavItem[] = [
  { label: "회사소개", href: "/about" },
  { label: "CEO인사말", href: "/about/ceo" },
  { label: "연혁", href: "/about/history" },
  { label: "사업영역", href: "/about/business" },
  { label: "고객지원", href: "/contact" },
];

export interface CeoContent {
  name: string;
  role: string;
  headline: string;
  message: string[];
  imageAlt?: string;
}

export interface HistoryEntry {
  year: string;
  title: string;
  description: string;
}

export const DEFAULT_CEO: CeoContent = {
  name: "홍길동",
  role: "대표이사",
  headline: "고객의 성공이 곧 우리의 성공입니다.",
  message: [
    "주식회사 빠른견적은 중소기업이 디지털 전환의 문턱을 넘을 수 있도록 돕는 B2B SaaS 기업입니다.",
    "견적서·영수증 자동화부터 매출 관리, 기업 홈페이지까지 — 현장의 시간을 아끼고, 신뢰를 쌓는 것이 우리의 사명입니다.",
    "앞으로도 기술과 서비스로 고객과 함께 성장하겠습니다.",
  ],
};

export const DEFAULT_HISTORY: HistoryEntry[] = [
  { year: "2022", title: "법인 설립", description: "B2B 문서 자동화 SaaS 사업 시작" },
  { year: "2023", title: "Series Seed", description: "국내 주요 액celerator 시드 투자 유치" },
  { year: "2024", title: "10만 건 돌파", description: "월간 견적·영수증 발행 10만 건 달성" },
  { year: "2025", title: "전국 48개 지역", description: "파트너 네트워크 전국 확대" },
  { year: "2026", title: "홈페이지 빌더", description: "템플릿 기반 자동 홈페이지 빌더 출시" },
];

export type ThemeId = "trust-blue" | "modern-graphite" | "eco-soft";
export type HeaderVariantId = "classic" | "minimal" | "center";
export type FooterVariantId = "standard" | "clean";
export type CeoBlockVariant = "split" | "center";
export type HistoryBlockVariant = "timeline" | "rail";

export interface BuilderSelection {
  theme: ThemeId;
  header: HeaderVariantId;
  footer: FooterVariantId;
  ceoBlock: CeoBlockVariant;
  historyBlock: HistoryBlockVariant;
}

export const DEFAULT_BUILDER: BuilderSelection = {
  theme: "trust-blue",
  header: "classic",
  footer: "standard",
  ceoBlock: "split",
  historyBlock: "timeline",
};

/** SiteConfig 호환 최소 데이터 */
export function builderSiteConfig(theme: ThemeId): Pick<SiteConfig, "brand" | "contact" | "header" | "footer"> {
  return {
    brand: {
      name: "주식회사 빠른견적",
      logoText: "Q",
      tagline: "10초 만에 끝나는 스마트 견적·영수증",
    },
    contact: {
      phone: "010-1234-5678",
      email: "contact@fastquote.kr",
      address: "서울특별시 강남구 테헤란로 123, 5층",
    },
    header: {
      variant: "classic",
      nav: BUILDER_NAV,
      cta: { label: "문의하기", href: "/contact" },
    },
    footer: {
      variant: "standard",
      columns: [
        { title: "회사", links: BUILDER_NAV.map((n) => ({ label: n.label, href: n.href })) },
      ],
      familySites: [{ label: "Family Site", href: "#" }],
      legalLinks: [
        { label: "개인정보처리방침", href: "#" },
        { label: "이용약관", href: "#" },
      ],
      copyright: "© 2026 주식회사 빠른견적. All rights reserved.",
    },
  };
}
