export interface BoardNotice {
  id: string;
  category: string;
  title: string;
  date: string;
  published: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  date: string;
  published: boolean;
}

export const DEFAULT_NOTICES: BoardNotice[] = [
  { id: "1", category: "안내", title: "[안내] 2026년 상반기 신규 프로젝트 접수 및 일정 안내", date: "2026. 06. 01", published: true },
  { id: "2", category: "보도자료", title: "[보도자료] MYZ Studio, 'AI 활용 웹 빌더' 관련 핵심 기술 특허 취득", date: "2026. 05. 18", published: true },
  { id: "3", category: "인증", title: "[인증] 2026년도 우수 벤처기업 인증 갱신 완료", date: "2026. 04. 22", published: true },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  { id: "g1", title: "A사 글로벌 웹사이트 런칭", category: "웹/앱", date: "2026. 03. 12", published: true },
  { id: "g2", title: "한강 패션 그룹 CI 리브랜딩", category: "브랜딩", date: "2026. 02. 08", published: true },
  { id: "g3", title: "성수동 팝업스토어 VMD", category: "공간/VMD", date: "2026. 01. 20", published: false },
];
