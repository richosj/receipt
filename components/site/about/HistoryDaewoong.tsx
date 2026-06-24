"use client";

import { useState } from "react";
import { MYZ_HISTORY_PERIODS } from "@/lib/site/content/myz-studio";

/** 대웅바이오 연혁(https://daewoongbio.co.kr/ko/introduction/historys) 스타일 탭 + 타임라인 */
export function HistoryDaewoong() {
  const [activeId, setActiveId] = useState(MYZ_HISTORY_PERIODS[0].id);
  const active = MYZ_HISTORY_PERIODS.find((p) => p.id === activeId) ?? MYZ_HISTORY_PERIODS[0];

  return (
    <div>
      {/* Period tabs */}
      <div
        className="flex flex-wrap gap-2 border-b pb-6 md:gap-0 md:divide-x"
        style={{ borderColor: "var(--site-border)" }}
      >
        {MYZ_HISTORY_PERIODS.map((period) => (
          <button
            key={period.id}
            type="button"
            onClick={() => setActiveId(period.id)}
            className="border px-4 py-3 text-[14px] font-medium transition md:px-6 md:py-3.5 md:text-[15px]"
            style={{
              color: activeId === period.id ? "var(--site-text)" : "var(--site-text-muted)",
              background: activeId === period.id ? "var(--site-bg-muted)" : "transparent",
              borderColor: activeId === period.id ? "var(--site-text)" : "var(--site-border)",
              fontWeight: activeId === period.id ? 700 : 400,
            }}
          >
            {period.range}
          </button>
        ))}
      </div>

      {/* Era headline */}
      <div className="mt-12 md:mt-16">
        <h2 className="mt-12 text-[clamp(1.375rem,2.5vw,1.75rem)] font-bold leading-snug md:mt-16" style={{ color: "var(--site-text)" }}>
          {active.title}{" "}
          <strong style={{ color: "var(--site-accent)" }}>{active.titleBold}</strong>
        </h2>
        <p className="mt-4 whitespace-pre-line text-[16px] leading-relaxed" style={{ color: "var(--site-text-secondary)" }}>
          {active.subtitle}
        </p>
        <p className="mt-2 text-[13px] font-bold tabular-nums tracking-wide" style={{ color: "var(--site-text-muted)" }}>
          {active.range}
        </p>
      </div>

      {/* Event list */}
      <ul className="mt-12 space-y-0 border-t" style={{ borderColor: "var(--site-border)" }}>
        {active.events.map((event) => (
          <li
            key={`${event.year}-${event.text}`}
            className="flex flex-col gap-2 border-b py-6 sm:flex-row sm:items-start sm:gap-8 md:py-8"
            style={{ borderColor: "var(--site-border)" }}
          >
            <strong
              className="shrink-0 text-[17px] font-bold tabular-nums md:w-[80px] md:text-[18px]"
              style={{ color: "var(--site-accent)" }}
            >
              {event.year}
            </strong>
            <span className="text-[15px] leading-relaxed md:text-[16px]" style={{ color: "var(--site-text-secondary)" }}>
              {event.text}
            </span>
          </li>
        ))}
      </ul>

      {/* All periods summary (desktop) — 대웅바이오 하단 요약 블록 */}
      <div className="mt-16 hidden gap-6 lg:grid lg:grid-cols-4">
        {MYZ_HISTORY_PERIODS.map((period) => (
          <button
            key={period.id}
            type="button"
            onClick={() => setActiveId(period.id)}
            className="site-card p-6 text-left transition hover:border-[var(--site-brand)]"
            style={{
              borderColor: activeId === period.id ? "var(--site-brand)" : "var(--site-border)",
            }}
          >
            <p className="text-[12px] font-bold tabular-nums" style={{ color: "var(--site-brand)" }}>
              {period.range}
            </p>
            <p className="mt-3 font-title text-[15px] font-bold leading-snug" style={{ color: "var(--site-text)" }}>
              {period.title}
              <strong style={{ color: "var(--site-brand)" }}> {period.titleBold}</strong>
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
