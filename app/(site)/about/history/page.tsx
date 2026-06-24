import { AboutShell } from "@/components/site/about/AboutShell";
import { HistoryDaewoong } from "@/components/site/about/HistoryDaewoong";
import { SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "기업연혁" };

export default function HistoryPage() {
  const lead = SUBPAGE_LEADS.history;
  return (
    <AboutShell
      pageTitle="기업연혁"
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <HistoryDaewoong />
    </AboutShell>
  );
}
