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
      <div className="ch-empty">
        <p className="text-[18px] font-bold" style={{ color: "var(--site-text)" }}>
          문의가 접수되었습니다.
        </p>
        <p className="mt-2">영업일 기준 24시간 이내에 검토 후 연락드리겠습니다.</p>
      </div>
    );
  }

  return (
    <div className="ch-contact">
      <aside className="ch-contact__info">
        <p className="subpage-lead__eyebrow">Contact Info</p>
        <p className="ch-contact__headline">{MYZ_CONTACT.headline}</p>
        <dl className="ch-contact__dl">
          <div>
            <dt>TEL</dt>
            <dd>{contact.phone}</dd>
          </div>
          <div>
            <dt>EMAIL</dt>
            <dd>{contact.email}</dd>
          </div>
          <div>
            <dt>ADDRESS</dt>
            <dd>{contact.address}</dd>
          </div>
          <div>
            <dt>HOURS</dt>
            <dd>평일 09:00 – 18:00</dd>
          </div>
        </dl>
      </aside>

      <form onSubmit={handleSubmit} className="ch-contact__form">
        <div className="ch-contact__row">
          <label className="site-field">
            <span className="site-field-label">회사명</span>
            <input required name="company" className="site-field-input" placeholder="회사명" />
          </label>
          <label className="site-field">
            <span className="site-field-label">담당자 성함</span>
            <input required name="name" className="site-field-input" placeholder="담당자 성함" />
          </label>
        </div>
        <div className="ch-contact__row">
          <label className="site-field">
            <span className="site-field-label">연락처</span>
            <input required name="phone" type="tel" className="site-field-input" placeholder="010-0000-0000" />
          </label>
          <label className="site-field">
            <span className="site-field-label">이메일</span>
            <input required name="email" type="email" className="site-field-input" placeholder="email@company.com" />
          </label>
        </div>
        <fieldset className="ch-contact__types">
          <legend className="site-field-label">문의 유형</legend>
          <div className="ch-contact__chips">
            {MYZ_CONTACT.inquiryTypes.map((type) => (
              <label key={type} className="site-field-chip">
                <input type="radio" name="type" value={type} required className="sr-only" />
                {type}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="site-field ch-contact__message">
          <span className="site-field-label">문의 내용</span>
          <textarea required name="message" rows={6} className="site-field-input min-h-[160px] resize-y" placeholder="프로젝트 개요, 일정, 예산 등을 작성해 주세요." />
        </label>
        <button type="submit" className="site-btn-primary site-btn-lg ch-contact__submit">
          상담 신청하기
        </button>
      </form>
    </div>
  );
}
