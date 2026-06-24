"use client";

import Link from "next/link";
import { useCmsNotices } from "@/lib/site/use-cms";
import { DEFAULT_NOTICE_BODY } from "@/lib/site/content/subpages";

export function CorpNewsList() {
  const notices = useCmsNotices();
  const press = notices.filter((n) => n.category === "보도자료");
  const items = press.length ? press : notices;
  const [featured, ...rest] = items;

  if (!featured) {
    return (
      <div className="corp-board-empty">
        <p>등록된 보도자료가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="corp-news">
      <Link href="/media" className="corp-news__featured group">
        <span className="corp-board__badge">{featured.category}</span>
        <h2 className="corp-news__featured-title">{featured.title}</h2>
        <p className="corp-news__featured-excerpt">
          {DEFAULT_NOTICE_BODY[featured.category] ?? "MYZ Studio 공식 보도자료입니다."}
        </p>
        <time className="corp-news__date">{featured.date}</time>
      </Link>

      <ul className="corp-news__list">
        {rest.map((item, i) => (
          <li key={item.id}>
            <Link href="/media" className="corp-news__row group">
              <span className="corp-board__col-no tabular-nums">{String(rest.length - i).padStart(2, "0")}</span>
              <span className="corp-board__badge">{item.category}</span>
              <span className="corp-news__row-title">{item.title}</span>
              <time className="corp-news__date">{item.date}</time>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
