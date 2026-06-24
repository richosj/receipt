export type AdminNavItem = {
  label: string;
  href: string;
  icon: string;
  mobileLabel?: string;
  children?: { label: string; href: string; icon: string }[];
};

export const ADMIN_NAV: AdminNavItem[] = [
  { label: "견적·영수증", href: "/admin/quotes", icon: "ri-file-list-3-line", mobileLabel: "견적" },
  { label: "매출 통계", href: "/admin/stats", icon: "ri-bar-chart-box-line", mobileLabel: "통계" },
  {
    label: "홈페이지 관리",
    href: "/admin/cms/hero",
    icon: "ri-layout-masonry-line",
    children: [
      { label: "메인 슬라이드", href: "/admin/cms/hero", icon: "ri-slideshow-line" },
      { label: "팝업 관리", href: "/admin/cms/popups", icon: "ri-window-line" },
    ],
  },
  {
    label: "게시판 관리",
    href: "/admin/board/notices",
    icon: "ri-layout-grid-line",
    children: [
      { label: "공지사항", href: "/admin/board/notices", icon: "ri-megaphone-line" },
      { label: "갤러리", href: "/admin/board/gallery", icon: "ri-gallery-line" },
    ],
  },
];

/** 모바일 하단 탭 */
export const ADMIN_MOBILE_TABS = [
  { label: "견적", href: "/admin/quotes", icon: "ri-file-list-3-line" },
  { label: "통계", href: "/admin/stats", icon: "ri-bar-chart-box-line" },
  { label: "슬라이드", href: "/admin/cms/hero", icon: "ri-slideshow-line" },
  { label: "팝업", href: "/admin/cms/popups", icon: "ri-window-line" },
  { label: "공지", href: "/admin/board/notices", icon: "ri-megaphone-line" },
];

export function getAdminPageMeta(pathname: string) {
  if (pathname.startsWith("/admin/quotes")) return { title: "견적·영수증", desc: "견적서와 영수증을 작성하고 발행합니다", icon: "ri-file-list-3-line" };
  if (pathname.startsWith("/admin/stats")) return { title: "매출 통계", desc: "발행 현황과 매출을 한눈에 확인합니다", icon: "ri-bar-chart-box-line" };
  if (pathname.startsWith("/admin/cms/hero")) return { title: "메인 슬라이드", desc: "홈 메인 배너를 교체·예약 게시합니다", icon: "ri-slideshow-line" };
  if (pathname.startsWith("/admin/cms/popups")) return { title: "팝업 관리", desc: "기간 지정 팝업을 등록·숨깁니다", icon: "ri-window-line" };
  if (pathname.startsWith("/admin/board/notices")) return { title: "공지사항", desc: "홈페이지 알림마당 공지를 관리합니다", icon: "ri-megaphone-line" };
  if (pathname.startsWith("/admin/board/gallery")) return { title: "갤러리", desc: "포트폴리오·갤러리 콘텐츠를 관리합니다", icon: "ri-gallery-line" };
  return { title: "관리자", desc: "MYZ Studio 관리 콘솔", icon: "ri-dashboard-3-line" };
}
