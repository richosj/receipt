import type { SiteConfig } from "../types";

/** MYZ Studio — 중소기업/에이전시 표준 IA */
export const corporateDefaultConfig: SiteConfig = {
  id: "trust-blue",
  brand: {
    name: "MYZ Studio",
    logoText: "M",
    tagline: "혁신적인 기술과 감각적인 디자인으로 비즈니스의 미래를 엽니다.",
  },
  contact: {
    phone: "02-1234-5678",
    email: "myzstudiokr@gmail.com",
    address: "서울시 광진구 178-24 3층 (MYZ 빌딩)",
  },
  header: {
    variant: "daewoong",
    utilityLinks: [],
    cta: { label: "프로젝트 문의", href: "/contact" },
    nav: [
      {
        label: "회사소개",
        href: "/about",
        children: [
          { label: "CEO 인사말", href: "/about/ceo", description: "대표 인사말 및 경영 철학" },
          { label: "회사개요", href: "/about", description: "기업 정보 및 핵심 역량" },
          { label: "기업연혁", href: "/about/history", description: "MYZ Studio의 성장 역사" },
          { label: "오시는 길", href: "/about/directions", description: "본사 위치 및 연락처" },
        ],
      },
      { label: "사업영역", href: "/business" },
      { label: "포트폴리오", href: "/portfolio" },
      {
        label: "알림마당",
        href: "/media",
        children: [
          { label: "공지사항", href: "/media", description: "프로젝트·일정 안내" },
          { label: "뉴스룸", href: "/media/news", description: "보도자료·성과" },
          { label: "소셜미디어", href: "/media/social", description: "공식 SNS 채널" },
          { label: "자료실", href: "/media/library", description: "CI·브로슈어" },
        ],
      },
      { label: "고객문의", href: "/contact" },
    ],
  },
  footer: {
    variant: "corporate",
    columns: [
      {
        title: "회사소개",
        links: [
          { label: "CEO 인사말", href: "/about/ceo" },
          { label: "회사개요", href: "/about" },
          { label: "기업연혁", href: "/about/history" },
          { label: "오시는 길", href: "/about/directions" },
        ],
      },
      {
        title: "사업·실적",
        links: [
          { label: "사업영역", href: "/business" },
          { label: "포트폴리오", href: "/portfolio" },
        ],
      },
      {
        title: "알림·문의",
        links: [
          { label: "알림마당", href: "/media" },
          { label: "고객문의", href: "/contact" },
        ],
      },
    ],
    familySites: [{ label: "MYZ Creative Lab", href: "#" }],
    legalLinks: [
      { label: "개인정보처리방침", href: "/contact" },
      { label: "오시는 길", href: "/about/directions" },
      { label: "고객지원", href: "/contact" },
    ],
    copyright: "Copyright © 2026 MYZ Studio. All Rights Reserved.",
  },
  hero: {
    eyebrow: "Creative Digital Agency",
    title: "혁신적인 기술과\n감각적인 디자인으로\n비즈니스의 미래를 엽니다",
    subtitle:
      "10년 차 이상의 그래픽·웹개발·공간(VMD)·AI 전문가 그룹이 성능과 디자인이 완벽하게 조화된 비즈니스 경험을 제공합니다.",
    ctaPrimary: { label: "프로젝트 문의", href: "/contact" },
    ctaSecondary: { label: "회사소개", href: "/about" },
  },
  stats: {
    title: "핵심 역량",
    subtitle: "10년 이상의 실무 노하우와\n최첨단 테크놀로지의 결합",
    link: { label: "사업영역 바로가기", href: "/business" },
    items: [
      { value: "10", unit: "년+", label: "업력", note: "2016년 설립" },
      { value: "120", unit: "+", label: "완료 프로젝트", note: "2025년 기준" },
      { value: "4", unit: "", label: "핵심 사업부문", note: "Web · Brand · AI · VMD" },
      { value: "24", unit: "h", label: "문의 응답", note: "영업일 기준" },
    ],
  },
  esg: {
    title: "Business Areas",
    subtitle: "디지털 · 브랜드 · AI\n통합 크리에이티브 솔루션",
    link: { label: "사업영역 바로가기", href: "/business" },
    cards: [
      {
        category: "DIGITAL",
        title: "Web & App",
        value: "01",
        description: "풀스택 웹·앱 개발",
      },
      {
        category: "BRAND",
        title: "CI / VMD",
        value: "02",
        description: "브랜드 & 공간 디자인",
      },
      {
        category: "AI",
        title: "Tech Innovation",
        value: "03",
        description: "생성형 AI 워크플로우",
      },
    ],
  },
  news: {
    title: "Notice",
    link: { label: "알림마당 바로가기", href: "/media" },
    items: [
      {
        title: "[안내] 2026년 상반기 신규 프로젝트 접수 및 일정 안내",
        date: "2026. 06. 01",
        href: "/media",
        category: "안내",
      },
      {
        title: "[보도자료] MYZ Studio, 'AI 활용 웹 빌더' 관련 핵심 기술 특허 취득",
        date: "2026. 05. 18",
        href: "/media",
        category: "보도자료",
      },
      {
        title: "[인증] 2026년도 우수 벤처기업 인증 갱신 완료",
        date: "2026. 04. 22",
        href: "/media",
        category: "인증",
      },
    ],
  },
  highlights: {
    business: {
      title: "Portfolio",
      description: "주요 프로젝트와 실적을 소개합니다",
      link: { label: "포트폴리오 바로가기", href: "/portfolio" },
    },
    career: {
      title: "Contact",
      description: "새로운 프로젝트, 24시간 이내 검토 후 연락드립니다",
      link: { label: "고객문의 바로가기", href: "/contact" },
    },
  },
};
