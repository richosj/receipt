"use client";

import { useState } from "react";
import { corporateDefaultConfig } from "@/lib/site/configs/corporate-default";
import { MYZ_CONTACT } from "@/lib/site/content/myz-studio";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { contact } = corporateDefaultConfig;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-[var(--site-border)] bg-[var(--site-bg-muted)] p-12 text-center md:p-16">
        <p className="text-[20px] font-bold" style={{ color: "var(--site-text)" }}>
          문의가 접수되었습니다.
        </p>
        <p className="mt-3 text-[15px]" style={{ color: "var(--site-text-secondary)" }}>
          영업일 기준 24시간 이내에 검토 후 연락드리겠습니다.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(240px,300px)_1fr] lg:gap-16">
      <aside className="space-y-8">
        <div>
          <p className="home-en-title">Contact Info</p>
          <p className="mt-4 text-[15px] leading-[1.85]" style={{ color: "var(--site-text-secondary)" }}>
            {MYZ_CONTACT.headline}
          </p>
        </div>
        <dl className="space-y-6 border-t pt-6" style={{ borderColor: "var(--site-border)" }}>
          <div>
            <dt className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: "var(--site-text-muted)" }}>대표 전화</dt>
            <dd className="mt-1.5 text-[15px]" style={{ color: "var(--site-text)" }}>{contact.phone}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: "var(--site-text-muted)" }}>이메일</dt>
            <dd className="mt-1.5 text-[15px]" style={{ color: "var(--site-text)" }}>{contact.email}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: "var(--site-text-muted)" }}>본사</dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed" style={{ color: "var(--site-text)" }}>{contact.address}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: "var(--site-text-muted)" }}>운영 시간</dt>
            <dd className="mt-1.5 text-[15px]" style={{ color: "var(--site-text)" }}>평일 09:00 – 18:00</dd>
          </div>
        </dl>
      </aside>

      <form onSubmit={handleSubmit} className="border border-[var(--site-border)] bg-[var(--site-bg)] p-8 md:p-10">
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="site-field">
            <span className="site-field-label">회사명</span>
            <input required name="company" className="site-field-input" placeholder="회사명" />
          </label>
          <label className="site-field">
            <span className="site-field-label">담당자 성함</span>
            <input required name="name" className="site-field-input" placeholder="담당자 성함" />
          </label>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <label className="site-field">
            <span className="site-field-label">연락처</span>
            <input required name="phone" type="tel" className="site-field-input" placeholder="010-0000-0000" />
          </label>
          <label className="site-field">
            <span className="site-field-label">이메일</span>
            <input required name="email" type="email" className="site-field-input" placeholder="email@company.com" />
          </label>
        </div>
        <fieldset className="mt-6">
          <legend className="site-field-label mb-3">문의 유형</legend>
          <div className="flex flex-wrap gap-2">
            {MYZ_CONTACT.inquiryTypes.map((type) => (
              <label key={type} className="site-field-chip">
                <input type="radio" name="type" value={type} required className="sr-only" />
                {type}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="site-field mt-6 block">
          <span className="site-field-label">문의 내용</span>
          <textarea required name="message" rows={6} className="site-field-input min-h-[160px] resize-y" placeholder="프로젝트 개요, 일정, 예산 등을 작성해 주세요." />
        </label>
        <button type="submit" className="site-btn-primary site-btn-lg mt-8">
          상담 신청하기
        </button>
      </form>
    </div>
  );
}
