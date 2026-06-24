import { LnbShell } from "@/components/site/subpage/LnbShell";
import { SubPageDownloadList, SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { LIBRARY_DOWNLOADS, MEDIA_NAV, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "자료실" };

export default function LibraryPage() {
  const lead = SUBPAGE_LEADS.library;
  return (
    <LnbShell
      sectionLabel="알림마당"
      nav={MEDIA_NAV}
      pageTitle="자료실"
      imageKey="media"
      breadcrumbRoot={{ label: "알림마당", href: "/media" }}
      lead={<SubPageLead eyebrow={lead.eyebrow} title={lead.title} body={lead.body} />}
    >
      <SubPageDownloadList items={LIBRARY_DOWNLOADS} />
    </LnbShell>
  );
}
