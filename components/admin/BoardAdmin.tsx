"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminIcon } from "@/components/admin/AdminIcon";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import type { BoardNotice, GalleryItem } from "@/lib/admin/board-store";
import { DEFAULT_GALLERY, DEFAULT_NOTICES } from "@/lib/admin/board-store";
import { CMS_KEYS } from "@/lib/site/cms-store";
import { notifyCmsUpdate } from "@/lib/site/use-cms";

function useStorage<T>(key: string, fallback: T[]) {
  const [items, setItems] = useState<T[]>(fallback);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setItems(JSON.parse(raw) as T[]);
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, [key]);

  const save = useCallback(
    (next: T[]) => {
      setItems(next);
      localStorage.setItem(key, JSON.stringify(next));
      notifyCmsUpdate();
    },
    [key],
  );

  return { items, save, loaded };
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function NoticeBoardAdmin() {
  const { items, save, loaded } = useStorage<BoardNotice>(CMS_KEYS.notices, DEFAULT_NOTICES);
  const [editing, setEditing] = useState<BoardNotice | null>(null);

  if (!loaded) return null;

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const exists = items.some((n) => n.id === editing.id);
    save(exists ? items.map((n) => (n.id === editing.id ? editing : n)) : [editing, ...items]);
    setEditing(null);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <AdminPageHeader
        title="공지사항"
        description="홈페이지 알림마당에 노출되는 공지를 등록·수정합니다."
        icon="ri-megaphone-line"
        action={
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: uid(),
                category: "안내",
                title: "",
                date: new Date().toISOString().slice(0, 10).replace(/-/g, ". "),
                published: true,
              })
            }
            className="admin-btn admin-btn-primary"
          >
            <AdminIcon name="ri-add-line" className="text-[18px]" />
            새 공지
          </button>
        }
      />

      {editing && (
        <form onSubmit={handleSave} className="admin-card admin-card--flat mb-6 p-6">
          <h2 className="mb-5 flex items-center gap-2 text-[16px] font-bold text-ink">
            <AdminIcon name="ri-edit-2-line" className="text-brand" />
            {items.some((n) => n.id === editing.id) ? "공지 수정" : "공지 등록"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="admin-label">분류</span>
              <input value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="admin-input" required />
            </label>
            <label>
              <span className="admin-label">날짜</span>
              <input value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} className="admin-input" required />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="admin-label">제목</span>
            <input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className="admin-input" required />
          </label>
          <label className="mt-4 flex items-center gap-2 text-[14px] font-semibold text-ink">
            <input type="checkbox" checked={editing.published} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} className="h-4 w-4 accent-brand" />
            게시함
          </label>
          <div className="mt-5 flex gap-2">
            <button type="submit" className="admin-btn admin-btn-primary">
              <AdminIcon name="ri-check-line" className="text-[18px]" />
              저장
            </button>
            <button type="button" onClick={() => setEditing(null)} className="admin-btn admin-btn-secondary">
              취소
            </button>
          </div>
        </form>
      )}

      <div className="admin-card overflow-hidden">
        {items.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <AdminIcon name="ri-inbox-line" className="mb-3 text-[40px] text-ink-disabled" />
            <p className="text-[15px] font-semibold text-ink-secondary">등록된 공지가 없습니다</p>
          </div>
        ) : (
          items.map((n) => (
            <div key={n.id} className="admin-list-row">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft">
                <AdminIcon name="ri-notification-3-line" className="text-[20px] text-brand" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="admin-badge admin-badge-blue">{n.category}</span>
                  <span className={`admin-badge ${n.published ? "admin-badge-green" : "admin-badge-gray"}`}>
                    {n.published ? "게시중" : "비공개"}
                  </span>
                </div>
                <p className="truncate text-[15px] font-semibold text-ink">{n.title}</p>
                <p className="mt-0.5 text-[13px] tabular-nums text-ink-tertiary">{n.date}</p>
              </div>
              <div className="flex shrink-0 gap-1">
                <button type="button" onClick={() => setEditing(n)} className="admin-btn admin-btn-ghost" aria-label="수정">
                  <AdminIcon name="ri-pencil-line" className="text-[18px]" />
                </button>
                <button type="button" onClick={() => save(items.filter((x) => x.id !== n.id))} className="admin-btn admin-btn-ghost text-danger!" aria-label="삭제">
                  <AdminIcon name="ri-delete-bin-6-line" className="text-[18px]" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function GalleryBoardAdmin() {
  const { items, save, loaded } = useStorage<GalleryItem>(CMS_KEYS.gallery, DEFAULT_GALLERY);
  const [editing, setEditing] = useState<GalleryItem | null>(null);

  if (!loaded) return null;

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const exists = items.some((g) => g.id === editing.id);
    save(exists ? items.map((g) => (g.id === editing.id ? editing : g)) : [editing, ...items]);
    setEditing(null);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <AdminPageHeader
        title="갤러리"
        description="포트폴리오·갤러리 프로젝트를 등록하고 게시 상태를 관리합니다."
        icon="ri-gallery-line"
        action={
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: uid(),
                title: "",
                category: "웹/앱",
                date: new Date().toISOString().slice(0, 10).replace(/-/g, ". "),
                published: true,
              })
            }
            className="admin-btn admin-btn-primary"
          >
            <AdminIcon name="ri-add-line" className="text-[18px]" />
            새 항목
          </button>
        }
      />

      {editing && (
        <form onSubmit={handleSave} className="admin-card admin-card--flat mb-6 p-6">
          <h2 className="mb-5 flex items-center gap-2 text-[16px] font-bold text-ink">
            <AdminIcon name="ri-image-add-line" className="text-brand" />
            {items.some((g) => g.id === editing.id) ? "항목 수정" : "항목 등록"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className="admin-label">카테고리</span>
              <input value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="admin-input" required />
            </label>
            <label>
              <span className="admin-label">날짜</span>
              <input value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} className="admin-input" required />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="admin-label">프로젝트명</span>
            <input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className="admin-input" required />
          </label>
          <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-surface py-10">
            <AdminIcon name="ri-upload-cloud-2-line" className="mb-2 text-[32px] text-ink-disabled" />
            <p className="text-[14px] font-semibold text-ink-secondary">이미지 업로드</p>
            <p className="mt-1 text-[12px] text-ink-tertiary">드래그하거나 클릭 (추후 연동)</p>
          </div>
          <label className="mt-4 flex items-center gap-2 text-[14px] font-semibold text-ink">
            <input type="checkbox" checked={editing.published} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} className="h-4 w-4 accent-brand" />
            게시함
          </label>
          <div className="mt-5 flex gap-2">
            <button type="submit" className="admin-btn admin-btn-primary">
              <AdminIcon name="ri-check-line" className="text-[18px]" />
              저장
            </button>
            <button type="button" onClick={() => setEditing(null)} className="admin-btn admin-btn-secondary">
              취소
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((g) => (
          <article key={g.id} className="admin-card overflow-hidden">
            <div className="flex aspect-[16/10] flex-col items-center justify-center bg-surface">
              <AdminIcon name="ri-image-line" className="text-[36px] text-ink-disabled" />
            </div>
            <div className="p-5">
              <div className="mb-2 flex items-center gap-2">
                <span className="admin-badge admin-badge-blue">{g.category}</span>
                <span className={`admin-badge ${g.published ? "admin-badge-green" : "admin-badge-gray"}`}>
                  {g.published ? "게시중" : "비공개"}
                </span>
              </div>
              <h3 className="text-[15px] font-bold leading-snug text-ink">{g.title}</h3>
              <p className="mt-1 text-[13px] text-ink-tertiary">{g.date}</p>
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => setEditing(g)} className="admin-btn admin-btn-secondary flex-1 py-2.5 text-[13px]">
                  <AdminIcon name="ri-pencil-line" className="text-[16px]" />
                  수정
                </button>
                <button type="button" onClick={() => save(items.filter((x) => x.id !== g.id))} className="admin-btn admin-btn-ghost py-2.5 text-danger!">
                  <AdminIcon name="ri-delete-bin-6-line" className="text-[18px]" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
