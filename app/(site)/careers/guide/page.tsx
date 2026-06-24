import Link from "next/link";
import { LnbShell } from "@/components/site/subpage/LnbShell";
import { SubPageLead, SubPageProcessSteps } from "@/components/site/subpage/SubPageBlocks";
import { CAREERS_NAV, CAREERS_PROCESS, SUBPAGE_LEADS } from "@/lib/site/content/subpages";

export const metadata = { title: "채용가이드" };

export default function CareersGuidePage() {
  const lead = SUBPAGE_LEADS.careers;
  return (
    <LnbShell
      sectionLabel="인재채용"
      nav={CAREERS_NAV}
      pageTitle="채용가이드"
      imageKey="careers"
      breadcrumbRoot={{ label: "인재채용", href: "/careers" }}
      lead={<SubPageLead eyebrow="Recruitment Guide" title="지원 방법과 전형 절차" body={lead.body} />}
    >
      <SubPageProcessSteps items={CAREERS_PROCESS} />
      <div className="mt-12 border-t pt-10" style={{ borderColor: "var(--site-border)" }}>
        <p className="text-[15px] leading-relaxed" style={{ color: "var(--site-text-secondary)" }}>
          채용 관련 문의는 이메일 또는 온라인 문의를 이용해 주세요. 포트폴리오·경력기술서는 PDF 형식을 권장합니다.
        </p>
        <Link href="/contact" className="site-btn-primary mt-8 inline-flex">
          채용 문의하기
        </Link>
      </div>
    </LnbShell>
  );
}
