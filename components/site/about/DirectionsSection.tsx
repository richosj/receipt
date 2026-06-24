"use client";

import { useState } from "react";
import { MYZ_DIRECTIONS } from "@/lib/site/content/myz-studio";

/** 대웅바이오 오시는길(https://daewoongbio.co.kr/ko/introduction/directions) 탭 패턴 */
export function DirectionsSection() {
  const [activeTab, setActiveTab] = useState(MYZ_DIRECTIONS.tabs[0].id);
  const location = MYZ_DIRECTIONS.locations.find((l) => l.id === activeTab)!;

  return (
    <div>
      <div className="flex gap-6 border-b" style={{ borderColor: "var(--site-border)" }}>
        {MYZ_DIRECTIONS.tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className="relative pb-4 text-[15px] font-semibold transition"
            style={{
              color: activeTab === tab.id ? "var(--site-brand)" : "var(--site-text-muted)",
              fontWeight: activeTab === tab.id ? 700 : 500,
            }}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span
                className="absolute inset-x-0 bottom-0 h-[2px]"
                style={{ background: "var(--site-brand)" }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="font-title text-[20px] font-bold" style={{ color: "var(--site-text)" }}>
            {location.name}
          </h3>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-widest" style={{ color: "var(--site-text-muted)" }}>
                주소
              </dt>
              <dd className="mt-2 text-[16px] leading-relaxed" style={{ color: "var(--site-text-secondary)" }}>
                {location.address}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-widest" style={{ color: "var(--site-text-muted)" }}>
                연락처
              </dt>
              <dd className="mt-2 text-[16px]" style={{ color: "var(--site-text-secondary)" }}>
                {location.phone} | {location.email}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-widest" style={{ color: "var(--site-text-muted)" }}>
                교통 안내
              </dt>
              <dd className="mt-2 text-[16px] leading-relaxed" style={{ color: "var(--site-text-secondary)" }}>
                {location.transit}
              </dd>
            </div>
          </dl>
          <a
            href={`https://map.naver.com/v5/search/${encodeURIComponent(location.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-[14px] font-bold transition hover:gap-3"
            style={{ color: "var(--site-brand)" }}
          >
            네이버 지도로 보기 <span aria-hidden>→</span>
          </a>
        </div>

        {/* Map placeholder */}
        <div
          className="flex min-h-[320px] items-center justify-center border"
          style={{ borderColor: "var(--site-border)", background: "var(--site-bg-muted)" }}
        >
          <div className="text-center">
            <div
              className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full"
              style={{ background: "var(--site-brand-light)", color: "var(--site-brand)" }}
            >
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <p className="text-[14px] font-medium" style={{ color: "var(--site-text-muted)" }}>
              지도 영역
            </p>
            <p className="mt-1 text-[13px]" style={{ color: "var(--site-text-muted)" }}>
              {location.address}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
