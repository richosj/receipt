"use client";

import { useMemo, useState } from "react";
import { useCmsNotices } from "@/lib/site/use-cms";
import { DEFAULT_NOTICE_BODY } from "@/lib/site/content/subpages";

const CATEGORIES = ["전체", "안내", "보도자료", "인증"] as const;

export function NoticeList() {
  const notices = useCmsNotices();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("전체");

  const filtered = useMemo(() => {
    if (filter === "전체") return notices;
    return notices.filter((n) => n.category === filter);
  }, [notices, filter]);

  if (!notices.length) {
    return (
      <div className="corp-board-empty">
        <p>등록된 공지가 없습니다.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="corp-board-filters" role="tablist" aria-label="공지 구분">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            className={`corp-board-filters__btn ${filter === cat ? "is-active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="corp-board">
        <div className="corp-board__head" aria-hidden>
          <span className="corp-board__col-no">No.</span>
          <span className="corp-board__col-cat">구분</span>
          <span className="corp-board__col-title">제목</span>
          <span className="corp-board__col-date">등록일</span>
        </div>
        <ul className="corp-board__list">
          {filtered.map((notice, i) => (
            <li key={notice.id} className="corp-board__row group">
              <span className="corp-board__col-no tabular-nums" style={{ color: "var(--site-text-muted)" }}>
                {String(filtered.length - i).padStart(2, "0")}
              </span>
              <span className="corp-board__col-cat">
                <span className="corp-board__badge">{notice.category}</span>
              </span>
              <div className="corp-board__col-title min-w-0">
                <p className="corp-board__title">{notice.title}</p>
                <p className="corp-board__excerpt">
                  {DEFAULT_NOTICE_BODY[notice.category] ?? "MYZ Studio 공식 공지사항입니다."}
                </p>
              </div>
              <time className="corp-board__col-date tabular-nums" dateTime={notice.date.replace(/\.\s/g, "-")}>
                {notice.date}
              </time>
            </li>
          ))}
        </ul>
        {!filtered.length && (
          <div className="corp-board-empty !border-0">
            <p>해당 구분의 공지가 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
