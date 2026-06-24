import { MYZ_OVERVIEW } from "@/lib/site/content/myz-studio";

export function OverviewTable() {
  return (
    <div className="border-t border-[var(--site-border)]">
      {MYZ_OVERVIEW.map((row) => (
        <div
          key={row.label}
          className="grid border-b border-[var(--site-border)] md:grid-cols-[200px_1fr]"
        >
          <div
            className="border-b border-[var(--site-border)] bg-[var(--site-bg-muted)] px-5 py-4 text-[14px] font-semibold md:border-b-0 md:border-r md:py-5 md:pl-0"
            style={{ color: "var(--site-text)" }}
          >
            {row.label}
          </div>
          <div className="px-5 py-4 text-[15px] leading-[1.8] md:py-5 md:pl-8" style={{ color: "var(--site-text-secondary)" }}>
            {row.value}
          </div>
        </div>
      ))}
    </div>
  );
}
