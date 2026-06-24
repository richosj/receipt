"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCmsPopups } from "@/lib/site/use-cms";

function dismissKey(id: string) {
  return `myz-popup-dismiss-${id}`;
}

export function SitePopup() {
  const popups = useCmsPopups();
  const [visible, setVisible] = useState<typeof popups>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    setVisible(popups.filter((p) => localStorage.getItem(dismissKey(p.id)) !== today));
    setCurrent(0);
  }, [popups]);

  if (!visible.length) return null;

  const popup = visible[current];
  if (!popup) return null;

  function close(hideToday: boolean) {
    if (hideToday) {
      localStorage.setItem(dismissKey(popup.id), new Date().toISOString().slice(0, 10));
    }
    if (current < visible.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      setVisible([]);
    }
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
      <div
        className="relative w-full max-w-[480px] overflow-hidden rounded-2xl shadow-2xl"
        style={{ background: "var(--site-bg)" }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-popup-title"
      >
        {popup.imageUrl && (
          <div className="aspect-[16/9] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={popup.imageUrl} alt="" className="h-full w-full object-cover" />
          </div>
        )}
        <div className="p-8">
          <p className="site-eyebrow mb-2">공지</p>
          <h2 id="site-popup-title" className="text-[1.25rem] font-bold leading-snug" style={{ color: "var(--site-text)" }}>
            {popup.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed" style={{ color: "var(--site-text-secondary)" }}>
            {popup.body}
          </p>
          <p className="mt-3 text-[12px]" style={{ color: "var(--site-text-muted)" }}>
            노출 기간: {popup.startDate} ~ {popup.endDate}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {popup.link && (
              <Link href={popup.link} className="site-btn-primary" onClick={() => close(true)}>
                {popup.linkLabel ?? "자세히 보기"}
              </Link>
            )}
            <button type="button" className="site-btn-outline" onClick={() => close(false)}>
              닫기
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 border-t pt-4" style={{ borderColor: "var(--site-border)" }}>
            <button
              type="button"
              className="text-[13px] font-semibold"
              style={{ color: "var(--site-text-muted)" }}
              onClick={() => close(true)}
            >
              오늘 하루 보지 않기
            </button>
            {visible.length > 1 && (
              <span className="text-[13px]" style={{ color: "var(--site-text-muted)" }}>
                {current + 1} / {visible.length}
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/20 text-white transition hover:bg-black/40"
          aria-label="닫기"
          onClick={() => close(false)}
        >
          ×
        </button>
      </div>
    </div>
  );
}
