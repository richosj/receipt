/** 서브페이지 리드·블록 콘텐츠 */

export const SUBPAGE_LEADS = {
  business: {
    eyebrow: "Our Business",
    title: "통합 크리에이티브 & 디지털 솔루션",
    body: "MYZ Studio는 웹·앱 개발, 브랜드 디자인, AI 기술 혁신을 아우르는 End-to-End 파트너입니다. 기획부터 디자인, 개발, 운영까지 일관된 품질로 프로젝트를 완수합니다.",
  },
  portfolio: {
    eyebrow: "Portfolio",
    title: "성과로 증명하는 프로젝트",
    body: "글로벌 기업 웹사이트부터 브랜드 리브랜딩, 공간 VMD까지. 다양한 산업군에서 축적한 레퍼런스를 통해 MYZ Studio의 역량을 확인하실 수 있습니다.",
  },
  media: {
    eyebrow: "Media Center",
    title: "알림마당",
    body: "MYZ Studio의 공지, 보도자료, 인증 및 채용 소식을 전해드립니다. 중요한 일정과 프로젝트 접수 안내를 확인해 주세요.",
  },
  contact: {
    eyebrow: "Contact",
    title: "프로젝트 상담 및 문의",
    body: "새로운 프로젝트, 견적, 제휴 문의를 환영합니다. 담당자가 영업일 기준 24시간 이내 검토 후 연락드립니다.",
  },
  about: {
    eyebrow: "About Us",
    title: "신뢰와 혁신을 바탕으로",
    body: "2016년 설립 이래 디지털·브랜드·AI 영역에서 120건 이상의 프로젝트를 수행하며, 고객사의 장기적 브랜드 가치 창출에 기여하고 있습니다.",
  },
  ceo: {
    eyebrow: "CEO Message",
    title: "고객과 함께 성장하는 크리에이티브 파트너",
    body: "MYZ Studio는 단순한 제작을 넘어, 고객사의 비즈니스 목표에 맞춘 장기적 디지털·브랜드 전략을 함께 설계합니다.",
  },
  history: {
    eyebrow: "History",
    title: "끊임없는 도전으로 쌓아온 10년",
    body: "2016년 디자인 에이전시로 출발해, 법인 전환·R&D 설립·AI 혁신까지 — MYZ Studio의 성장 여정을 소개합니다.",
  },
  directions: {
    eyebrow: "Location",
    title: "MYZ Studio 본사",
    body: "서울 광진구 건대입구역 인근에 위치한 본사에서 프로젝트 미팅과 상담을 진행합니다. 방문 전 사전 예약을 권장드립니다.",
  },
  esg: {
    eyebrow: "Sustainability",
    title: "지속가능한 크리에이티브 경영",
    body: "환경·사회·윤리경영을 아우르는 MYZ Studio의 ESG 경영 방침과 실천 성과를 투명하게 공개합니다.",
  },
  careers: {
    eyebrow: "Careers",
    title: "함께 미래를 만드는 동료를 찾습니다",
    body: "디자인과 기술, AI를 사랑하는 전문가들이 모여 고객의 비즈니스 가치를 높이는 조직. MYZ Studio에서 커리어를 시작하세요.",
  },
  news: {
    eyebrow: "Newsroom",
    title: "보도자료 & 미디어",
    body: "MYZ Studio의 주요 성과, 기술 혁신, 파트너십 소식을 보도자료 형식으로 전달합니다.",
  },
  social: {
    eyebrow: "Social Media",
    title: "공식 SNS 채널",
    body: "프로젝트 비하인드, 디자인 인사이트, 채용 소식을 SNS를 통해 실시간으로 만나보세요.",
  },
  library: {
    eyebrow: "Library",
    title: "미디어·브랜드 자료실",
    body: "회사 소개서, CI 가이드, 서비스 브로슈어 등 공식 자료를 다운로드할 수 있습니다.",
  },
} as const;

export const MEDIA_NAV = [
  { label: "공지사항", href: "/media" },
  { label: "뉴스룸", href: "/media/news" },
  { label: "소셜미디어", href: "/media/social" },
  { label: "자료실", href: "/media/library" },
];

export const CAREERS_NAV = [
  { label: "인사제도", href: "/careers" },
  { label: "직무소개", href: "/careers/jobs" },
  { label: "채용가이드", href: "/careers/guide" },
];

export const ESG_NAV = [
  { label: "ESG 개요", href: "/esg" },
  { label: "환경", href: "/esg/environment" },
  { label: "사회", href: "/esg/social" },
  { label: "윤리경영", href: "/esg/governance" },
];

export const BUSINESS_FEATURES = [
  {
    title: "전략 컨설팅",
    desc: "비즈니스 목표 분석, IA 설계, KPI 정의까지 프로젝트의 방향을 함께 설정합니다.",
  },
  {
    title: "디자인 시스템",
    desc: "일관된 UI/UX 가이드와 컴포넌트 라이브러리로 확장 가능한 브랜드 경험을 구축합니다.",
  },
  {
    title: "기술 구현",
    desc: "React/Next.js 기반 고성능 웹, 모바일, CMS 연동까지 풀스택으로 개발합니다.",
  },
  {
    title: "운영 & 유지보수",
    desc: "런칭 이후 모니터링, 콘텐츠 업데이트, 성능 최적화를 지속 지원합니다.",
  },
];

export const PORTFOLIO_STATS = [
  { value: "120+", label: "누적 프로젝트" },
  { value: "48", label: "협력 파트너사" },
  { value: "98%", label: "고객 만족도" },
  { value: "10년+", label: "업력" },
];

export const DEFAULT_NOTICE_BODY: Record<string, string> = {
  안내: "MYZ Studio 프로젝트 접수 및 일정 관련 안내사항입니다. 자세한 내용은 담당자에게 문의해 주세요.",
  보도자료: "MYZ Studio의 주요 성과와 기술 혁신 소식을 전달하는 보도자료입니다.",
  인증: "기업 인증 및 수상 관련 공식 발표입니다.",
};

export const MEGA_QUICK_LINKS: Record<string, { label: string; href: string; desc: string }[]> = {
  사업영역: [
    { label: "디지털 에이전시", href: "/business", desc: "웹·앱 풀스택 개발" },
    { label: "브랜드 디자인", href: "/business", desc: "CI/BI · VMD · 패키지" },
    { label: "AI 솔루션", href: "/business", desc: "생성형 AI 워크플로우" },
  ],
  포트폴리오: [
    { label: "웹/앱", href: "/portfolio", desc: "기업·기관 웹사이트" },
    { label: "브랜딩", href: "/portfolio", desc: "CI 리브랜딩" },
    { label: "공간/VMD", href: "/portfolio", desc: "팝업·전시 연출" },
  ],
  알림마당: [
    { label: "공지사항", href: "/media", desc: "프로젝트·일정 안내" },
    { label: "뉴스룸", href: "/media/news", desc: "보도자료·성과" },
    { label: "자료실", href: "/media/library", desc: "CI·브로슈어" },
  ],
  고객문의: [
    { label: "프로젝트 문의", href: "/contact", desc: "견적·상담 접수" },
    { label: "오시는 길", href: "/about/directions", desc: "본사 위치" },
    { label: "채용 문의", href: "/careers/guide", desc: "인재 채용" },
  ],
};

export const MEGA_DESCRIPTIONS: Record<string, { title: string; desc: string }> = {
  회사소개: {
    title: "About MYZ Studio",
    desc: "혁신적인 기술과 감각적인 디자인으로 비즈니스의 미래를 엽니다.",
  },
  사업영역: {
    title: "Business Areas",
    desc: "웹·앱, 브랜드, AI — 통합 크리에이티브 솔루션",
  },
  포트폴리오: {
    title: "Portfolio",
    desc: "대기업부터 스타트업까지, 성과로 증명한 프로젝트",
  },
  알림마당: {
    title: "Media Center",
    desc: "공지, 보도자료, 채용 등 최신 소식",
  },
  고객문의: {
    title: "Contact Us",
    desc: "프로젝트 상담 · 견적 · 제휴 문의",
  },
};

export const ESG_OVERVIEW_STATS = [
  { value: "32%", label: "온실가스 감축" },
  { value: "156", label: "상생 파트너" },
  { value: "100%", label: "윤리 준수율" },
  { value: "24h", label: "신고 채널 운영" },
];

export const ESG_BLOCKS = {
  environment: [
    {
      title: "탄소 중립 로드맵",
      body: "2020년 대비 온실 배출량 32% 감축을 달성했으며, 2030년까지 50% 추가 감축을 목표로 클라우드 인프라 효율화와 paperless 문서 전환을 추진합니다.",
    },
    {
      title: "그린 오피스",
      body: "재활용 용지 100% 사용, LED 조명 전환, 원격 근무 확대로 출퇴근 탄소를 줄이고 있습니다. 사무실 에너지 사용량은 전년 대비 18% 절감했습니다.",
    },
    {
      title: "친환경 프로젝트",
      body: "고객사 웹사이트 최적화를 통해 페이지 로드·서버 부하를 줄이는 그린 웹 가이드라인을 모든 프로젝트에 적용합니다.",
    },
  ],
  social: [
    {
      title: "지역 상생 프로그램",
      body: "156개 중소기업·농가와 상생 프로그램을 운영하며, 무료 견적서·홈페이지 템플릿 제공으로 디지털 격차 해소에 기여합니다.",
    },
    {
      title: "인재 양성",
      body: "대학·부트캠프와 MOU를 체결하고, 디자인·개발 멘토링 및 인턴십 프로그램을 통해 차세대 크리에이터를 육성합니다.",
    },
    {
      title: "사회공헌",
      body: "연 2회 프로 bono 프로젝트를 통해 비영리 단체·소상공인의 디지털 전환을 지원합니다.",
    },
  ],
  governance: [
    {
      title: "윤리경영 체계",
      body: "윤리경영 핵심 지표 준수율 100%를 2년 연속 유지하고 있으며, 임직원 대상 정기 윤리 교육을 실시합니다.",
    },
    {
      title: "투명한 의사결정",
      body: "프로젝트 견적·일정·변경 사항을 고객 포털을 통해 실시간 공유하며, 내부 의사결정 프로세스를 문서화·공개합니다.",
    },
    {
      title: "신고 채널",
      body: "비윤리 행위·갑질·정보 유출 등을 신고할 수 있는 익명 채널을 24시간 운영하며, 접수 후 48시간 이내 1차 회신을 원칙으로 합니다.",
    },
  ],
};

export const CAREERS_VALUES = [
  { title: "고객 중심", desc: "고객의 비즈니스 목표를 이해하고, 측정 가능한 성과로 연결합니다." },
  { title: "빠른 실행", desc: "완벽주의와 속도의 균형 — MVP부터 검증하고 개선합니다." },
  { title: "투명한 협업", desc: "정보 공유와 피드백을 두려워하지 않는 수평적 문화를 지향합니다." },
  { title: "지속 성장", desc: "교육비·도서·컨퍼런스 지원으로 전문성을 끊임없이 확장합니다." },
];

export const CAREERS_BENEFITS = [
  "유연 근무 · 원격 근무 · 선택적 근로시간제",
  "교육비 · 도서 · 컨퍼런스 참가비 전액 지원",
  "성과 보상 · 스톡옵션 검토 (직무별)",
  "최신 장비 · 듀얼 모니터 · 협업 툴 제공",
  "경조사 · 리프레시 휴가 · 생일 반차",
];

export const CAREERS_JOBS = [
  {
    title: "Senior Frontend Developer",
    team: "Product Engineering",
    type: "정규 · 경력 5년+",
    desc: "Next.js/React 기반 기업 웹·SaaS 프로덕트 설계 및 개발",
  },
  {
    title: "UI/UX Designer",
    team: "Creative Design",
    type: "정규 · 경력 3년+",
    desc: "B2B·브랜드 프로젝트 UI/UX, 디자인 시스템 구축",
  },
  {
    title: "B2B Account Executive",
    team: "Business Development",
    type: "정규 · 경력 2년+",
    desc: "기업 고객 발굴, 제안서·견적 협의, 프로젝트 킥오프",
  },
  {
    title: "AI Solutions Engineer",
    team: "Tech Innovation",
    type: "정규 · 경력 3년+",
    desc: "생성형 AI 워크플로우 설계, 자동화 파이프라인 구축",
  },
];

export const CAREERS_PROCESS = [
  { step: "01", title: "서류 전형", desc: "이력서·포트폴리오 검토 (영업일 5일 이내 결과 안내)" },
  { step: "02", title: "1차 면접", desc: "직무·경험 심층 인터뷰 (온·오프라인)" },
  { step: "03", title: "2차 면접", desc: "팀 핏·문화 적합성, 처우 협의" },
  { step: "04", title: "최종 합격", desc: "입사일·온보딩 일정 조율" },
];

export const SOCIAL_CHANNELS = [
  { name: "Instagram", handle: "@myzstudio_official", desc: "프로젝트 비하인드·디자인 쇼케이스" },
  { name: "YouTube", handle: "MYZ Studio TV", desc: "기술·디자인 인사이트 영상" },
  { name: "LinkedIn", handle: "MYZ Studio", desc: "채용·보도자료·기업 소식" },
  { name: "Behance", handle: "MYZ Studio", desc: "포트폴리오·크리에이티브 작업물" },
];

export const LIBRARY_DOWNLOADS = [
  { title: "회사 소개서 (2026)", format: "PDF · 12MB", updated: "2026. 05. 01" },
  { title: "CI 가이드라인", format: "PDF · 8MB", updated: "2026. 03. 15" },
  { title: "서비스 브로슈어", format: "PDF · 6MB", updated: "2026. 04. 20" },
  { title: "보도자료 키트", format: "ZIP · 24MB", updated: "2026. 02. 10" },
];

export const NETWORK_PARTNERS = [
  { region: "수도권", count: "18", desc: "서울·경기·인천 파트너 네트워크" },
  { region: "영남", count: "12", desc: "부산·대구·울산 거점" },
  { region: "호남·제주", count: "8", desc: "광주·전라·제주 협력사" },
  { region: "충청·강원", count: "10", desc: "대전·충북·강원 지역" },
];
