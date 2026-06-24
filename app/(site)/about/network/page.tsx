import { PageShell } from "@/components/site/PageShell";
import { SubPageLead, SubPageStats } from "@/components/site/subpage/SubPageBlocks";
import { NETWORK_PARTNERS } from "@/lib/site/content/subpages";

export const metadata = { title: "글로벌 네트워크" };

export default function NetworkPage() {
  const stats = NETWORK_PARTNERS.map((p) => ({ value: p.count, label: p.region }));
  return (
    <PageShell
      title="글로벌 네트워크"
      breadcrumb={[{ label: "회사소개", href: "/about" }, { label: "글로벌 네트워크" }]}
      imageKey="about"
      lead={
        <SubPageLead
          eyebrow="Global Network"
          title="전국 파트너와 함께하는 서비스 인프라"
          body="48개 협력 파트너사와 연계하여 현장 지원, 교육, 기술 컨설팅을 제공합니다. 지역 거점을 통해 전국 어디서나 동일한 품질의 서비스를 경험하실 수 있습니다."
        />
      }
    >
      <SubPageStats items={stats} />
      <div className="subpage-feature-grid">
        {NETWORK_PARTNERS.map((p) => (
          <article key={p.region} className="subpage-feature-grid__item">
            <h3 className="text-[16px] font-bold md:text-[17px]" style={{ color: "var(--site-text)" }}>
              {p.region} · {p.count}개사
            </h3>
            <p className="mt-3 text-[14px] leading-[1.8]" style={{ color: "var(--site-text-secondary)" }}>
              {p.desc}
            </p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
