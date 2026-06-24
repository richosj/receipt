import { LnbShell } from "@/components/site/subpage/LnbShell";
import { SubPageLead, SubPageSocialGrid } from "@/components/site/subpage/SubPageBlocks";
import { MEDIA_NAV, SOCIAL_CHANNELS, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "소셜미디어" };

export default function SocialPage() {
  const lead = SUBPAGE_LEADS.social;
  return (
    <LnbShell
      sectionLabel="알림마당"
      nav={MEDIA_NAV}
      pageTitle="소셜미디어"
      imageKey="media"
      breadcrumbRoot={{ label: "알림마당", href: "/media" }}
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <SubPageSocialGrid items={SOCIAL_CHANNELS} />
    </LnbShell>
  );
}
