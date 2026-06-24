import { BusinessCards } from "@/components/site/business/BusinessCards";
import { PageShell } from "@/components/site/PageShell";
import { SubPageFeatureGrid, SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { BUSINESS_FEATURES, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "사업영역" };

export default function BusinessPage() {
  const lead = SUBPAGE_LEADS.business;
  return (
    <PageShell
      title="사업영역"
      breadcrumb={[{ label: "사업영역" }]}
      imageKey="business"
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <SubPageFeatureGrid items={BUSINESS_FEATURES} />
      <BusinessCards />
    </PageShell>
  );
}
