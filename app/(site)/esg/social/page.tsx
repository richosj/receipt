import { LnbShell } from "@/components/site/subpage/LnbShell";
import { SubPageContentBlock, SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { ESG_BLOCKS, ESG_NAV, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "사회" };

export default function EsgSocialPage() {
  const lead = SUBPAGE_LEADS.esg;
  return (
    <LnbShell
      sectionLabel="지속가능경영"
      nav={ESG_NAV}
      pageTitle="사회"
      imageKey="esg"
      breadcrumbRoot={{ label: "지속가능경영", href: "/esg" }}
      lead={<SubPageLead eyebrow="Social" title="지역 상생과 중소기업 지원" body={lead.body} />}
    >
      {ESG_BLOCKS.social.map((block) => (
        <SubPageContentBlock key={block.title} title={block.title}>
          <p>{block.body}</p>
        </SubPageContentBlock>
      ))}
    </LnbShell>
  );
}
