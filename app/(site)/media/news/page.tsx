import { CorpNewsList } from "@/components/site/media/CorpNewsList";
import { LnbShell } from "@/components/site/subpage/LnbShell";
import { SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { MEDIA_NAV, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "뉴스룸" };

export default function NewsPage() {
  const lead = SUBPAGE_LEADS.news;
  return (
    <LnbShell
      sectionLabel="알림마당"
      nav={MEDIA_NAV}
      pageTitle="뉴스룸"
      imageKey="media"
      breadcrumbRoot={{ label: "알림마당", href: "/media" }}
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <CorpNewsList />
    </LnbShell>
  );
}
