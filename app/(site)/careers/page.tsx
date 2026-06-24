import { LnbShell } from "@/components/site/subpage/LnbShell";
import {
  SubPageContentBlock,
  SubPageFeatureGrid,
  SubPageLead,
} from "@/components/site/subpage/SubPageBlocks";
import { CAREERS_BENEFITS, CAREERS_NAV, CAREERS_VALUES, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "인사제도" };

export default function CareersPage() {
  const lead = SUBPAGE_LEADS.careers;
  return (
    <LnbShell
      sectionLabel="인재채용"
      nav={CAREERS_NAV}
      pageTitle="인사제도"
      imageKey="careers"
      breadcrumbRoot={{ label: "인재채용", href: "/careers" }}
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <SubPageFeatureGrid items={CAREERS_VALUES} />
      <SubPageContentBlock title="복리후생">
        <ul className="subpage-list">
          {CAREERS_BENEFITS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </SubPageContentBlock>
    </LnbShell>
  );
}
