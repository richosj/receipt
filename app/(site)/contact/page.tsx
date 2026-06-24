import { ContactForm } from "@/components/site/contact/ContactForm";
import { PageShell } from "@/components/site/PageShell";
import { SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "고객문의" };

export default function ContactPage() {
  const lead = SUBPAGE_LEADS.contact;
  return (
    <PageShell
      title="고객문의"
      breadcrumb={[{ label: "고객문의" }]}
      imageKey="contact"
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <ContactForm />
    </PageShell>
  );
}
