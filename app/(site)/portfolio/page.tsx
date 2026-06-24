import { PortfolioGrid } from "@/components/site/portfolio/PortfolioGrid";
import { PageShell } from "@/components/site/PageShell";
import { SubPageLead, SubPageStats } from "@/components/site/subpage/SubPageBlocks";
import { PORTFOLIO_STATS, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "포트폴리오" };

export default function PortfolioPage() {
  const lead = SUBPAGE_LEADS.portfolio;
  return (
    <PageShell
      title="포트폴리오"
      breadcrumb={[{ label: "포트폴리오" }]}
      imageKey="portfolio"
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <SubPageStats items={PORTFOLIO_STATS} />
      <PortfolioGrid />
    </PageShell>
  );
}
