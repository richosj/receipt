"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminIcon } from "@/components/admin/AdminIcon";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import {
  CMS_KEYS,
  DEFAULT_POPUPS,
  isWithinSchedule,
  writeCms,
  type CmsPopup,
} from "@/lib/site/cms-store";
import { notifyCmsUpdate } from "@/lib/site/use-cms";

function usePopupStorage() {
  const [items, setItems] = useState<CmsPopup[]>(DEFAULT_POPUPS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CMS_KEYS.popups);
      if (raw) setItems(JSON.parse(raw) as CmsPopup[]);
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  const save = useCallback((next: CmsPopup[]) => {
    setItems(next);
    writeCms(CMS_KEYS.popups, next);
    notifyCmsUpdate();
  }, []);

  return { items, save, loaded };
}

function uid() {
  return `p-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function statusLabel(p: CmsPopup) {
  if (!p.published) return { text: "숨김", cls: "admin-badge-gray" };
  if (!isWithinSchedule(p.startDate, p.endDate)) return { text: "기간 외", cls: "admin-badge-gray" };
  return { text: "노출 중", cls: "admin-badge-blue" };
}

export function CmsPopupAdmin() {
  const { items, save, loaded } = usePopupStorage();
  const [editing, setEditing] = useState<CmsPopup | null>(null);

  if (!loaded) return null;

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const exists = items.some((p) => p.id === editing.id);
    save(exists ? items.map((p) => (p.id === editing.id ? editing : p)) : [editing, ...items]);
    setEditing(null);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <AdminPageHeader
        title="팝업 관리"
        description="시작·종료일을 지정해 홈페이지 팝업을 예약 게시하거나 숨길 수 있습니다."
        icon="ri-window-line"
        action={
          <button
            type="button"
            className="admin-btn admin-btn-primary"
            onClick={() =>
              setEditing({
                id: uid(),
                title: "",
                body: "",
                startDate: new Date().toISOString().slice(0, 10),
                endDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
                published: true,
              })
            }
          >
            <AdminIcon name="ri-add-line" className="text-[18px]" />
            새 팝업
          </button>
        }
      />

      {editing && (
        <form onSubmit={handleSave} className="admin-card admin-card--flat mb-6 p-6">
          <h2 className="mb-5 flex items-center gap-2 text-[16px] font-bold text-ink">
            <AdminIcon name="ri-edit-line" className="text-brand" />
            {items.some((p) => p.id === editing.id) ? "팝업 수정" : "팝업 등록"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="admin-field sm:col-span-2">
              <span>제목</span>
              <input
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="admin-input"
                placeholder="팝업 제목"
              />
            </label>
            <label className="admin-field sm:col-span-2">
              <span>내용</span>
              <textarea
                required
                rows={4}
                value={editing.body}
                onChange={(e) => setEditing({ ...editing, body: e.target.value })}
                className="admin-input min-h-[100px] resize-y"
                placeholder="팝업 본문"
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
            <label className="admin-field">
              <span>링크 URL (선택)</span>
              <input
                value={editing.link ?? ""}
                onChange={(e) => setEditing({ ...editing, link: e.target.value || undefined })}
                className="admin-input"
                placeholder="/contact"
              />
            </label>
            <label className="admin-field">
              <span>링크 버튼 문구</span>
              <input
                value={editing.linkLabel ?? ""}
                onChange={(e) => setEditing({ ...editing, linkLabel: e.target.value || undefined })}
                className="admin-input"
                placeholder="자세히 보기"
              />
            </label>
            <label className="admin-field sm:col-span-2">
              <span>이미지 URL (선택)</span>
              <input
                value={editing.imageUrl ?? ""}
                onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value || undefined })}
                className="admin-input"
                placeholder="https://..."
              />
            </label>
            <label className="admin-field flex flex-row items-center gap-3 sm:col-span-2">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                className="h-4 w-4 rounded border-border accent-brand"
              />
              <span>게시 (체크 해제 시 즉시 숨김)</span>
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
          {items.map((p) => {
            const st = statusLabel(p);
            return (
              <li key={p.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`admin-badge ${st.cls}`}>{st.text}</span>
                    <span className="text-[12px] text-ink-tertiary">
                      {p.startDate} ~ {p.endDate}
                    </span>
                  </div>
                  <p className="mt-2 truncate text-[15px] font-bold text-ink">{p.title}</p>
                  <p className="mt-1 line-clamp-2 text-[13px] text-ink-secondary">{p.body}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    className="admin-btn admin-btn-ghost"
                    onClick={() => save(items.map((x) => (x.id === p.id ? { ...x, published: !x.published } : x)))}
                  >
                    {p.published ? "숨기기" : "게시"}
                  </button>
                  <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setEditing(p)}>
                    수정
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn-ghost text-red-500"
                    onClick={() => {
                      if (confirm("삭제하시겠습니까?")) save(items.filter((x) => x.id !== p.id));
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
