import { AboutShell } from "@/components/site/about/AboutShell";
import { OverviewTable } from "@/components/site/about/OverviewTable";
import { SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "회사개요" };

export default function AboutPage() {
  const lead = SUBPAGE_LEADS.about;
  return (
    <AboutShell
      pageTitle="회사개요"
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <OverviewTable />
    </AboutShell>
  );
}
