import { AboutShell } from "@/components/site/about/AboutShell";
import { CeoSection } from "@/components/site/about/CeoSection";
import { SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "CEO 인사말" };

export default function CeoPage() {
  const lead = SUBPAGE_LEADS.ceo;
  return (
    <AboutShell
      pageTitle="CEO 인사말"
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <CeoSection />
    </AboutShell>
  );
}
