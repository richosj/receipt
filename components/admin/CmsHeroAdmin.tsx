"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminIcon } from "@/components/admin/AdminIcon";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import {
  CMS_KEYS,
  DEFAULT_HERO_SLIDES,
  isWithinSchedule,
  writeCms,
  type CmsHeroSlide,
} from "@/lib/site/cms-store";
import { notifyCmsUpdate } from "@/lib/site/use-cms";

function useHeroStorage() {
  const [items, setItems] = useState<CmsHeroSlide[]>(DEFAULT_HERO_SLIDES);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CMS_KEYS.heroSlides);
      if (raw) setItems(JSON.parse(raw) as CmsHeroSlide[]);
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  const save = useCallback((next: CmsHeroSlide[]) => {
    setItems(next);
    writeCms(CMS_KEYS.heroSlides, next);
    notifyCmsUpdate();
  }, []);

  return { items, save, loaded };
}

function uid() {
  return `h-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function statusLabel(s: CmsHeroSlide) {
  if (!s.published) return { text: "숨김", cls: "admin-badge-gray" };
  if (!isWithinSchedule(s.startDate, s.endDate)) return { text: "기간 외", cls: "admin-badge-gray" };
  return { text: "노출 중", cls: "admin-badge-blue" };
}

export function CmsHeroAdmin() {
  const { items, save, loaded } = useHeroStorage();
  const [editing, setEditing] = useState<CmsHeroSlide | null>(null);

  if (!loaded) return null;

  const sorted = [...items].sort((a, b) => a.sortOrder - b.sortOrder);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const exists = items.some((s) => s.id === editing.id);
    save(exists ? items.map((s) => (s.id === editing.id ? editing : s)) : [...items, editing]);
    setEditing(null);
  }

  function move(id: string, dir: -1 | 1) {
    const idx = sorted.findIndex((s) => s.id === id);
    const swap = sorted[idx + dir];
    if (!swap) return;
    save(
      items.map((s) => {
        if (s.id === id) return { ...s, sortOrder: swap.sortOrder };
        if (s.id === swap.id) return { ...s, sortOrder: sorted[idx].sortOrder };
        return s;
      }),
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <AdminPageHeader
        title="메인 슬라이드"
        description="홈페이지 메인 배너 슬라이드를 교체·예약 게시합니다. 순서는 위에서부터 노출됩니다."
        icon="ri-slideshow-line"
        action={
          <button
            type="button"
            className="admin-btn admin-btn-primary"
            onClick={() =>
              setEditing({
                id: uid(),
                title: "",
                subtitle: "",
                sortOrder: items.length,
                startDate: new Date().toISOString().slice(0, 10),
                endDate: "2026-12-31",
                published: true,
              })
            }
          >
            <AdminIcon name="ri-add-line" className="text-[18px]" />
            슬라이드 추가
          </button>
        }
      />

      {editing && (
        <form onSubmit={handleSave} className="admin-card admin-card--flat mb-6 p-6">
          <h2 className="mb-5 flex items-center gap-2 text-[16px] font-bold text-ink">
            <AdminIcon name="ri-image-line" className="text-brand" />
            슬라이드 {items.some((s) => s.id === editing.id) ? "수정" : "등록"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="admin-field sm:col-span-2">
              <span>상단 라벨 (선택)</span>
              <input
                value={editing.eyebrow ?? ""}
                onChange={(e) => setEditing({ ...editing, eyebrow: e.target.value || undefined })}
                className="admin-input"
              />
            </label>
            <label className="admin-field sm:col-span-2">
              <span>메인 타이틀 (줄바꿈 가능)</span>
              <textarea
                required
                rows={3}
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="admin-input resize-y"
              />
            </label>
            <label className="admin-field sm:col-span-2">
              <span>부제목</span>
              <textarea
                required
                rows={2}
                value={editing.subtitle}
                onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                className="admin-input resize-y"
              />
            </label>
            <label className="admin-field">
              <span>주 버튼 문구</span>
              <input
                value={editing.ctaPrimaryLabel ?? ""}
                onChange={(e) => setEditing({ ...editing, ctaPrimaryLabel: e.target.value || undefined })}
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>주 버튼 링크</span>
              <input
                value={editing.ctaPrimaryHref ?? ""}
                onChange={(e) => setEditing({ ...editing, ctaPrimaryHref: e.target.value || undefined })}
                className="admin-input"
                placeholder="/contact"
              />
            </label>
            <label className="admin-field">
              <span>보조 버튼 문구</span>
              <input
                value={editing.ctaSecondaryLabel ?? ""}
                onChange={(e) => setEditing({ ...editing, ctaSecondaryLabel: e.target.value || undefined })}
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>보조 버튼 링크</span>
              <input
                value={editing.ctaSecondaryHref ?? ""}
                onChange={(e) => setEditing({ ...editing, ctaSecondaryHref: e.target.value || undefined })}
                className="admin-input"
              />
            </label>
            <label className="admin-field sm:col-span-2">
              <span>배경 이미지 URL (선택)</span>
              <input
                value={editing.imageUrl ?? ""}
                onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value || undefined })}
                className="admin-input"
                placeholder="https://..."
              />
            </label>
            <label className="admin-field">
              <span>시작일</span>
              <input
                type="date"
                required
                value={editing.startDate}
                onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>종료일</span>
              <input
                type="date"
                required
                value={editing.endDate}
                onChange={(e) => setEditing({ ...editing, endDate: e.target.value })}
                className="admin-input"
              />
            </label>
            <label className="admin-field flex flex-row items-center gap-3 sm:col-span-2">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                className="h-4 w-4 rounded border-border accent-brand"
              />
              <span>게시</span>
            </label>
          </div>
          <div className="mt-6 flex gap-3">
            <button type="submit" className="admin-btn admin-btn-primary">
              저장
            </button>
            <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setEditing(null)}>
              취소
            </button>
          </div>
        </form>
      )}

      <div className="admin-card overflow-hidden">
        <ul className="divide-y divide-border">
          {sorted.map((s, i) => {
            const st = statusLabel(s);
            return (
              <li key={s.id} className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="admin-badge admin-badge-gray">#{i + 1}</span>
                    <span className={`admin-badge ${st.cls}`}>{st.text}</span>
                    <span className="text-[12px] text-ink-tertiary">
                      {s.startDate} ~ {s.endDate}
                    </span>
                  </div>
                  <p className="mt-2 whitespace-pre-line text-[15px] font-bold text-ink">{s.title}</p>
                  <p className="mt-1 line-clamp-2 text-[13px] text-ink-secondary">{s.subtitle}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <button type="button" className="admin-btn admin-btn-ghost" disabled={i === 0} onClick={() => move(s.id, -1)}>
                    ↑
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn-ghost"
                    disabled={i === sorted.length - 1}
                    onClick={() => move(s.id, 1)}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn-ghost"
                    onClick={() => save(items.map((x) => (x.id === s.id ? { ...x, published: !x.published } : x)))}
                  >
                    {s.published ? "숨기기" : "게시"}
                  </button>
                  <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setEditing(s)}>
                    수정
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn-ghost text-red-500"
                    onClick={() => {
                      if (confirm("삭제하시겠습니까?")) save(items.filter((x) => x.id !== s.id));
                    }}
                  >
                    삭제
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
