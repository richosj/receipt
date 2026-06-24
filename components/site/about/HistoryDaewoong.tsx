"use client";

import { useState } from "react";
import { MYZ_HISTORY_PERIODS } from "@/lib/site/content/myz-studio";

export function HistoryDaewoong() {
  const [activeId, setActiveId] = useState(MYZ_HISTORY_PERIODS[0].id);
  const active = MYZ_HISTORY_PERIODS.find((p) => p.id === activeId) ?? MYZ_HISTORY_PERIODS[0];

  return (
    <div>
      <div className="ch-history-tabs" role="tablist">
        {MYZ_HISTORY_PERIODS.map((period) => (
          <button
            key={period.id}
            type="button"
            role="tab"
            aria-selected={activeId === period.id}
            className={`ch-history-tabs__btn ${activeId === period.id ? "is-active" : ""}`}
            onClick={() => setActiveId(period.id)}
          >
            {period.range}
          </button>
        ))}
      </div>

      <div className="ch-history-era">
        <h2 className="ch-history-era__title">
          {active.title} <strong>{active.titleBold}</strong>
        </h2>
        <p className="ch-history-era__sub">{active.subtitle}</p>
        <p className="ch-history-era__range">{active.range}</p>
      </div>

      <ul className="ch-history-events">
        {active.events.map((event) => (
          <li key={`${event.year}-${event.text}`} className="ch-history-events__item">
            <strong className="ch-history-events__year">{event.year}</strong>
            <span className="ch-history-events__text">{event.text}</span>
          </li>
        ))}
      </ul>

      <div className="ch-history-summary">
        {MYZ_HISTORY_PERIODS.map((period) => (
          <button
            key={period.id}
            type="button"
            className={`ch-history-summary__btn ${activeId === period.id ? "is-active" : ""}`}
            onClick={() => setActiveId(period.id)}
          >
            <p className="ch-history-summary__range">{period.range}</p>
            <p className="ch-history-summary__title">
              {period.title} {period.titleBold}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
