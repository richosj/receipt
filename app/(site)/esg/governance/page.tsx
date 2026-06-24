import { LnbShell } from "@/components/site/subpage/LnbShell";
import { SubPageContentBlock, SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { ESG_BLOCKS, ESG_NAV, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "윤리경영" };

export default function EsgGovernancePage() {
  const lead = SUBPAGE_LEADS.esg;
  return (
    <LnbShell
      sectionLabel="지속가능경영"
      nav={ESG_NAV}
      pageTitle="윤리경영"
      imageKey="esg"
      breadcrumbRoot={{ label: "지속가능경영", href: "/esg" }}
      lead={<SubPageLead eyebrow="Governance" title="투명한 지배구조와 윤리 준수" body={lead.body} />}
    >
      {ESG_BLOCKS.governance.map((block) => (
        <SubPageContentBlock key={block.title} title={block.title}>
          <p>{block.body}</p>
        </SubPageContentBlock>
      ))}
    </LnbShell>
  );
}
