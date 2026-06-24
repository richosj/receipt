import { JobList } from "@/components/site/careers/JobList";
import { LnbShell } from "@/components/site/subpage/LnbShell";
import { SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { CAREERS_NAV, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "직무소개" };

export default function JobsPage() {
  const lead = SUBPAGE_LEADS.careers;
  return (
    <LnbShell
      sectionLabel="인재채용"
      nav={CAREERS_NAV}
      pageTitle="직무소개"
      imageKey="careers"
      breadcrumbRoot={{ label: "인재채용", href: "/careers" }}
      lead={<SubPageLead eyebrow="Open Positions" title="채용 중인 직무" body={lead.body} />}
    >
      <JobList />
    </LnbShell>
  );
}
