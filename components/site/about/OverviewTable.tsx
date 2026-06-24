import { MYZ_OVERVIEW } from "@/lib/site/content/myz-studio";

export function OverviewTable() {
  return (
    <div className="ch-overview">
      {MYZ_OVERVIEW.map((row) => (
        <div key={row.label} className="ch-overview__row">
          <div className="ch-overview__label">{row.label}</div>
          <div className="ch-overview__value">{row.value}</div>
        </div>
      ))}
    </div>
  );
}
