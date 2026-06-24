import { PageShell } from "@/components/site/PageShell";
import { SubPageFeatureGrid, SubPageLead } from "@/components/site/subpage/SubPageBlocks";
import { MYZ_BUSINESS } from "@/lib/site/content/myz-studio";

export const metadata = { title: "주요사업" };

const SERVICES = MYZ_BUSINESS.map((item) => ({
  title: item.title.split("(")[0].trim(),
  desc: item.description,
}));

export default function AboutBusinessPage() {
  return (
    <PageShell
      title="주요사업"
      breadcrumb={[{ label: "회사소개", href: "/about" }, { label: "주요사업" }]}
      imageKey="business"
      lead={
        <SubPageLead
          eyebrow="Core Services"
          title="MYZ Studio 핵심 사업 영역"
          body="디지털 에이전시, 브랜드 디자인, AI 테크 솔루션 — 세 축이 유기적으로 연결되어 고객사의 End-to-End 크리에이티브 파트너십을 완성합니다."
        />
      }
    >
      <SubPageFeatureGrid items={SERVICES} />
    </PageShell>
  );
}
