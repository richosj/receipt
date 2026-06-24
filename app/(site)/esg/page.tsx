import { LnbShell } from "@/components/site/subpage/LnbShell";
import { SubPageFeatureGrid, SubPageLead, SubPageStats } from "@/components/site/subpage/SubPageBlocks";
import { EsgSection } from "@/components/site/sections";
import { corporateDefaultConfig } from "@/lib/site/configs/corporate-default";
import { ESG_NAV, ESG_OVERVIEW_STATS, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "ESG 개요" };

export default function EsgPage() {
  const lead = SUBPAGE_LEADS.esg;
  return (
    <>
      <LnbShell
        sectionLabel="지속가능경영"
        nav={ESG_NAV}
        pageTitle="ESG 개요"
        imageKey="esg"
        breadcrumbRoot={{ label: "지속가능경영", href: "/esg" }}
        lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
      >
        <SubPageStats items={ESG_OVERVIEW_STATS} />
        <SubPageFeatureGrid
          items={[
            { title: "환경 (E)", desc: "탄소 저감, 그린 오피스, 친환경 웹 가이드라인 실천" },
            { title: "사회 (S)", desc: "지역 상생, 인재 양성, 사회공헌 프로젝트" },
            { title: "지배구조 (G)", desc: "윤리경영, 투명한 의사결정, 24시간 신고 채널" },
          ]}
        />
      </LnbShell>
      <EsgSection esg={corporateDefaultConfig.esg} />
    </>
  );
}
