"use client";

import { useState } from "react";
import { MYZ_DIRECTIONS } from "@/lib/site/content/myz-studio";

export function DirectionsSection() {
  const [activeTab, setActiveTab] = useState(MYZ_DIRECTIONS.tabs[0].id);
  const location = MYZ_DIRECTIONS.locations.find((l) => l.id === activeTab)!;

  return (
    <div className="ch-directions">
      <div className="ch-directions__tabs">
        {MYZ_DIRECTIONS.tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`ch-directions__tab ${activeTab === tab.id ? "is-active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="ch-directions__grid">
        <div className="ch-directions__info">
          <h3 className="ch-directions__name">{location.name}</h3>
          <dl className="ch-contact__dl">
            <div>
              <dt>ADDRESS</dt>
              <dd>{location.address}</dd>
            </div>
            <div>
              <dt>CONTACT</dt>
              <dd>
                {location.phone} · {location.email}
              </dd>
            </div>
            <div>
              <dt>TRANSIT</dt>
              <dd>{location.transit}</dd>
            </div>
          </dl>
          <a
            href={`https://map.naver.com/v5/search/${encodeURIComponent(location.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="site-link-arrow ch-directions__map-link"
          >
            네이버 지도로 보기 <span aria-hidden>→</span>
          </a>
        </div>

        <div className="ch-directions__map">
          <div className="ch-directions__map-inner">
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.25}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            <p>지도 영역</p>
            <span>{location.address}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
