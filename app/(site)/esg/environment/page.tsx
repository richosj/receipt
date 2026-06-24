import { LnbShell } from "@/components/site/subpage/LnbShell";
import { SubPageContentBlock, SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { ESG_BLOCKS, ESG_NAV, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "환경" };

export default function EsgEnvironmentPage() {
  const lead = SUBPAGE_LEADS.esg;
  return (
    <LnbShell
      sectionLabel="지속가능경영"
      nav={ESG_NAV}
      pageTitle="환경"
      imageKey="esg"
      breadcrumbRoot={{ label: "지속가능경영", href: "/esg" }}
      lead={<SubPageLead eyebrow="Environment" title="탄소 저감과 친환경 운영" body={lead.body} />}
    >
      {ESG_BLOCKS.environment.map((block) => (
        <SubPageContentBlock key={block.title} title={block.title}>
          <p>{block.body}</p>
        </SubPageContentBlock>
      ))}
    </LnbShell>
  );
}
