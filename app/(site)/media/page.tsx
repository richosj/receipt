import { NoticeList } from "@/components/site/media/NoticeList";
import { LnbShell } from "@/components/site/subpage/LnbShell";
import { SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { MEDIA_NAV, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "알림마당" };

export default function MediaPage() {
  const lead = SUBPAGE_LEADS.media;
  return (
    <LnbShell
      sectionLabel="알림마당"
      nav={MEDIA_NAV}
      pageTitle="공지사항"
      imageKey="media"
      breadcrumbRoot={{ label: "알림마당", href: "/media" }}
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <NoticeList />
    </LnbShell>
  );
}
