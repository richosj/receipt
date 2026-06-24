import { AboutShell } from "@/components/site/about/AboutShell";
import { DirectionsSection } from "@/components/site/about/DirectionsSection";
import { SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "오시는 길" };

export default function DirectionsPage() {
  const lead = SUBPAGE_LEADS.directions;
  return (
    <AboutShell
      pageTitle="오시는 길"
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <DirectionsSection />
    </AboutShell>
  );
}
