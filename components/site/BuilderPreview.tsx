"use client";

import { useMemo, useState } from "react";
import {
  DEFAULT_BUILDER,
  DEFAULT_CEO,
  DEFAULT_HISTORY,
  builderSiteConfig,
  type BuilderSelection,
  type ThemeId,
  type HeaderVariantId,
  type FooterVariantId,
  type CeoBlockVariant,
  type HistoryBlockVariant,
} from "@/lib/site/builder";
import {
  ceoBlockRegistry,
  historyBlockRegistry,
  resolveBuilderFooter,
  resolveBuilderHeader,
  THEME_IDS,
} from "@/components/site/builder-registry";
import type { SiteConfig } from "@/lib/site/types";

const HEADER_OPTS: { id: HeaderVariantId; label: string; desc: string }[] = [
  { id: "classic", label: "Type A · Classic", desc: "좌 로고 · 중앙 메뉴 · 우 CTA" },
  { id: "minimal", label: "Type B · Minimal", desc: "블러 헤더 · SaaS 미니멀" },
  { id: "center", label: "Type C · Center", desc: "중앙 로고 · 하단 메뉴" },
];

const FOOTER_OPTS: { id: FooterVariantId; label: string }[] = [
  { id: "standard", label: "Type A · Corporate Standard" },
  { id: "clean", label: "Type B · Clean & Rich" },
];

const CEO_OPTS: { id: CeoBlockVariant; label: string }[] = [
  { id: "split", label: "v1 · Split Profile" },
  { id: "center", label: "v2 · Center Gradient" },
];

const HISTORY_OPTS: { id: HistoryBlockVariant; label: string }[] = [
  { id: "timeline", label: "v1 · Vertical Timeline" },
  { id: "rail", label: "v2 · Horizontal Rail" },
];

const THEME_LABELS: Record<ThemeId, string> = {
  "trust-blue": "Theme 1 · Trust Blue",
  "modern-graphite": "Theme 2 · Modern Graphite",
  "eco-soft": "Theme 3 · Eco Soft",
};

function SelectRow<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string; desc?: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-[12px] font-bold uppercase tracking-wider text-slate-500">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
            className={`rounded-lg border px-3 py-2 text-left text-[13px] font-semibold transition ${
              value === o.id
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            }`}
          >
            {o.label}
            {o.desc && <span className="mt-0.5 block text-[11px] font-normal opacity-70">{o.desc}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export function BuilderPreview() {
  const [sel, setSel] = useState<BuilderSelection>(DEFAULT_BUILDER);

  const config = useMemo(() => {
    const base = builderSiteConfig(sel.theme);
    return {
      ...base,
      id: sel.theme,
      header: { ...base.header, variant: sel.header as SiteConfig["header"]["variant"] },
      footer: { ...base.footer, variant: sel.footer as SiteConfig["footer"]["variant"] },
    } as SiteConfig;
  }, [sel]);

  const Header = resolveBuilderHeader(sel.header);
  const Footer = resolveBuilderFooter(sel.footer);
  const CeoBlock = ceoBlockRegistry[sel.ceoBlock];
  const HistoryBlock = historyBlockRegistry[sel.historyBlock];

  const headerOffset =
    sel.header === "center" ? "7.5rem" : "var(--site-header-h)";

  return (
    <div className="min-h-screen bg-slate-100">
      {/* 컨트롤 패널 */}
      <aside className="sticky top-0 z-[60] border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl space-y-4 px-4 py-5">
          <div className="flex items-center justify-between">
            <h1 className="text-[15px] font-extrabold text-slate-900">홈페이지 빌더 · 템플릿 라이브러리</h1>
            <a href="/" className="text-[13px] font-semibold text-blue-600 hover:underline">← 사이트로</a>
          </div>
          <SelectRow label="Theme" value={sel.theme} options={THEME_IDS.map((id) => ({ id, label: THEME_LABELS[id] }))} onChange={(theme) => setSel((s) => ({ ...s, theme }))} />
          <SelectRow label="Header" value={sel.header} options={HEADER_OPTS} onChange={(header) => setSel((s) => ({ ...s, header }))} />
          <SelectRow label="Footer" value={sel.footer} options={FOOTER_OPTS} onChange={(footer) => setSel((s) => ({ ...s, footer }))} />
          <SelectRow label="CEO Block" value={sel.ceoBlock} options={CEO_OPTS} onChange={(ceoBlock) => setSel((s) => ({ ...s, ceoBlock }))} />
          <SelectRow label="History Block" value={sel.historyBlock} options={HISTORY_OPTS} onChange={(historyBlock) => setSel((s) => ({ ...s, historyBlock }))} />
        </div>
      </aside>

      {/* 라이브 프리뷰 */}
      <div data-site-theme={sel.theme} className="min-h-screen" style={{ background: "var(--site-bg)" }}>
        <Header config={config} />
        <main style={{ paddingTop: headerOffset }}>
          <section className="site-section !py-24" style={{ background: "var(--site-bg-muted)" }}>
            <div className="site-container text-center">
              <p className="site-eyebrow">Preview</p>
              <h2 className="site-display mt-3">조합 미리보기</h2>
              <p className="site-body-lg mx-auto mt-4 max-w-lg">
                상단에서 테마·헤더·푸터·블록을 바꿔가며 조합하세요.
              </p>
            </div>
          </section>
          <CeoBlock content={DEFAULT_CEO} />
          <HistoryBlock items={DEFAULT_HISTORY} />
        </main>
        <Footer config={config} />
      </div>
    </div>
  );
}

export default BuilderPreview;
