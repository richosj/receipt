"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { AdminIcon } from "@/components/admin/AdminIcon";
import { FormalDocument } from "@/components/admin/FormalDocument";
import { formatWon, numberToKorean, uid } from "@/lib/admin/format";
import type { CompanyInfo, DocType, LineItem, MobileTab } from "@/lib/admin/types";
import { corporateDefaultConfig } from "@/lib/site/configs/corporate-default";

const DEFAULT_COMPANY: CompanyInfo = {
  name: corporateDefaultConfig.brand.name,
  tagline: corporateDefaultConfig.brand.tagline,
  phone: corporateDefaultConfig.contact.phone,
  email: corporateDefaultConfig.contact.email,
  address: corporateDefaultConfig.contact.address,
  businessNumber: "123-45-67890",
  ceo: "홍길동",
  services: ["견적서 자동 발행", "영수증 즉시 출력", "매출 통계 대시보드"],
};

function mockSendEmail(email: string, docType: DocType, total: number) {
  console.log(`[Mock Email] ${email} → ${docType === "quote" ? "견적서" : "영수증"} (${formatWon(total)})`);
}

function mockSendKakao(phone: string, docType: DocType, total: number) {
  console.log(`[Mock Kakao] ${phone} 알림톡 → ${docType === "quote" ? "견적서" : "영수증"} (${formatWon(total)})`);
}

function IconPlus({ className = "w-4 h-4" }: { className?: string }) {
  return <AdminIcon name="ri-add-line" className={className} />;
}

function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-[15px] font-bold text-ink">{children}</h3>
      {action}
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-medium text-ink-secondary">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-surface-elevated px-4 py-3 text-[15px] text-ink placeholder:text-ink-disabled outline-none transition focus:border-brand focus:ring-[3px] focus:ring-brand/10"
      />
    </div>
  );
}

function Toggle({ enabled, onChange, label }: { enabled: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3.5">
      <span className="text-[14px] font-medium text-ink">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={enabled ? "true" : "false"}
        onClick={() => onChange(!enabled)}
        className={`relative h-[26px] w-[46px] shrink-0 rounded-full transition-colors duration-200 ${
          enabled ? "bg-brand" : "bg-border-strong"
        }`}
      >
        <span
          className={`absolute top-[3px] left-[3px] h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.15)] transition-transform duration-200 ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex rounded-xl bg-surface p-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`flex-1 rounded-[10px] py-2.5 text-[14px] font-semibold transition-all ${
            value === opt.value
              ? "bg-surface-elevated text-ink shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
              : "text-ink-tertiary hover:text-ink-secondary"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function docProps(
  docType: DocType,
  company: CompanyInfo,
  clientName: string,
  clientEmail: string,
  docNumber: string,
  docDate: string,
  validUntil: string,
  memo: string,
  items: LineItem[],
  supplyAmount: number,
  vat: number,
  total: number,
) {
  return {
    docType,
    company,
    clientName,
    clientEmail,
    docNumber,
    docDate,
    validUntil,
    memo,
    items,
    supplyAmount,
    vat,
    total,
  };
}

export function QuoteEditor() {
  const [mobileTab, setMobileTab] = useState<MobileTab>("input");
  const [docType, setDocType] = useState<DocType>("quote");

  const [company, setCompany] = useState<CompanyInfo>(DEFAULT_COMPANY);

  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [docNumber, setDocNumber] = useState("Q-2024-001");
  const [docDate, setDocDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [validUntil, setValidUntil] = useState("");
  const [memo, setMemo] = useState("아래와 같이 견적드립니다.");

  const [items, setItems] = useState<LineItem[]>([
    { id: uid(), name: "웹사이트 제작", qty: 1, unitPrice: 2500000 },
    { id: uid(), name: "유지보수 (월)", qty: 3, unitPrice: 150000 },
  ]);

  const [sendEmail, setSendEmail] = useState(false);
  const [sendKakao, setSendKakao] = useState(false);
  const [recipientEmail, setRecipientEmail] = useState("");

  const { supplyAmount, vat, total } = useMemo(() => {
    const supply = items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
    const tax = Math.floor(supply * 0.1);
    return { supplyAmount: supply, vat: tax, total: supply + tax };
  }, [items]);

  const updateItem = useCallback((id: string, field: keyof LineItem, value: string | number) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  }, []);

  const addItem = useCallback(() => {
    setItems((prev) => [...prev, { id: uid(), name: "", qty: 1, unitPrice: 0 }]);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => (prev.length <= 1 ? prev : prev.filter((item) => item.id !== id)));
  }, []);

  const handlePrint = useCallback(() => {
    if (sendEmail && recipientEmail) mockSendEmail(recipientEmail, docType, total);
    if (sendKakao && clientEmail) mockSendKakao(clientEmail, docType, total);
    window.print();
  }, [sendEmail, sendKakao, recipientEmail, clientEmail, docType, total]);

  const handleDocTypeChange = (type: DocType) => {
    setDocType(type);
    setDocNumber(type === "quote" ? "Q-2024-001" : "R-2024-001");
    setMemo(type === "quote" ? "아래와 같이 견적드립니다." : "아래 금액을 영수하였습니다.");
  };

  const sharedDoc = docProps(
    docType,
    company,
    clientName,
    clientEmail,
    docNumber,
    docDate,
    validUntil,
    memo,
    items,
    supplyAmount,
    vat,
    total,
  );

  const AmountHero = (
    <div className="relative overflow-hidden rounded-[20px] bg-ink px-6 py-5 text-white shadow-[0_8px_24px_rgba(25,31,40,0.2)]">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand/20 blur-2xl" />
      <p className="relative text-[13px] font-medium text-white/60">실시간 합계</p>
      <p className="relative mt-1 text-[28px] font-bold tracking-tight tabular-nums">{formatWon(total)}</p>
      <p className="relative mt-1 text-[13px] font-medium text-white/50">{numberToKorean(total)}</p>
      <div className="relative mt-4 flex gap-5 border-t border-white/10 pt-4 text-[13px] text-white/60">
        <span>
          공급가 <strong className="font-semibold text-white/90 tabular-nums">{formatWon(supplyAmount)}</strong>
        </span>
        <span>
          부가세 <strong className="font-semibold text-white/90 tabular-nums">{formatWon(vat)}</strong>
        </span>
      </div>
    </div>
  );

  return (
    <>
      <div className="no-print bg-surface">
        <div className="sticky top-[73px] z-30 border-b border-border bg-surface-elevated lg:hidden">
          <div className="mx-auto flex max-w-7xl gap-2 p-3">
            {(["input", "preview"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setMobileTab(tab)}
                className={`flex-1 rounded-xl py-3.5 text-[15px] font-bold transition-all ${
                  mobileTab === tab
                    ? "bg-brand text-white shadow-[0_4px_12px_rgba(49,130,246,0.3)]"
                    : "bg-surface text-ink-tertiary"
                }`}
              >
                {tab === "input" ? "입력하기" : "미리보기"}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-0 py-4 lg:py-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
            <div className={`lg:w-[58%] ${mobileTab === "preview" ? "hidden lg:block" : "block"}`}>
              <div className="admin-card p-5 sm:p-7">
                <div className="mb-6">
                  <SegmentedControl
                    options={[
                      { value: "quote" as DocType, label: "견적서" },
                      { value: "receipt" as DocType, label: "영수증" },
                    ]}
                    value={docType}
                    onChange={handleDocTypeChange}
                  />
                </div>

                <div className="mb-8">{AmountHero}</div>

                <SectionTitle>내 사업자 정보</SectionTitle>
                <div className="mb-8 grid gap-4 sm:grid-cols-2">
                  <InputField label="상호" value={company.name} onChange={(v) => setCompany({ ...company, name: v })} />
                  <InputField label="대표자" value={company.ceo} onChange={(v) => setCompany({ ...company, ceo: v })} />
                  <InputField label="연락처" value={company.phone} onChange={(v) => setCompany({ ...company, phone: v })} />
                  <InputField
                    label="사업자번호"
                    value={company.businessNumber}
                    onChange={(v) => setCompany({ ...company, businessNumber: v })}
                  />
                </div>

                <SectionTitle>고객 정보</SectionTitle>
                <div className="mb-8 grid gap-4 sm:grid-cols-2">
                  <InputField
                    label="고객명 / 거래처"
                    value={clientName}
                    onChange={setClientName}
                    placeholder="(주)고객사 또는 홍길동"
                  />
                  <InputField
                    label="고객 연락처 / 이메일"
                    value={clientEmail}
                    onChange={setClientEmail}
                    placeholder="010-0000-0000"
                  />
                  <InputField label="문서번호" value={docNumber} onChange={setDocNumber} />
                  <InputField label="발행일" value={docDate} onChange={setDocDate} type="date" />
                  {docType === "quote" && (
                    <InputField label="유효기간" value={validUntil} onChange={setValidUntil} type="date" />
                  )}
                </div>

                <SectionTitle
                  action={
                    <button
                      onClick={addItem}
                      className="flex items-center gap-1 rounded-lg bg-brand-soft px-3 py-1.5 text-[13px] font-semibold text-brand transition hover:bg-brand/15"
                    >
                      <IconPlus /> 품목 추가
                    </button>
                  }
                >
                  품목
                </SectionTitle>
                <div className="mb-8 space-y-3">
                  {items.map((item, idx) => (
                    <div key={item.id} className="rounded-xl border border-border bg-surface p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-[12px] font-semibold text-ink-tertiary">품목 {idx + 1}</span>
                        {items.length > 1 && (
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-[12px] font-medium text-danger hover:underline"
                          >
                            삭제
                          </button>
                        )}
                      </div>
                      <input
                        value={item.name}
                        onChange={(e) => updateItem(item.id, "name", e.target.value)}
                        placeholder="품목명을 입력하세요"
                        aria-label={`품목 ${idx + 1} 이름`}
                        className="mb-3 w-full rounded-xl border border-border bg-surface-elevated px-4 py-3 text-[15px] outline-none focus:border-brand focus:ring-[3px] focus:ring-brand/10"
                      />
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="mb-1.5 block text-[12px] font-medium text-ink-tertiary">수량</label>
                          <input
                            type="number"
                            min={1}
                            value={item.qty}
                            aria-label={`품목 ${idx + 1} 수량`}
                            onChange={(e) => updateItem(item.id, "qty", Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-full rounded-xl border border-border bg-surface-elevated px-3 py-2.5 text-[15px] tabular-nums outline-none focus:border-brand focus:ring-[3px] focus:ring-brand/10"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[12px] font-medium text-ink-tertiary">단가</label>
                          <input
                            type="number"
                            min={0}
                            value={item.unitPrice}
                            aria-label={`품목 ${idx + 1} 단가`}
                            onChange={(e) =>
                              updateItem(item.id, "unitPrice", Math.max(0, parseInt(e.target.value) || 0))
                            }
                            className="w-full rounded-xl border border-border bg-surface-elevated px-3 py-2.5 text-[15px] tabular-nums outline-none focus:border-brand focus:ring-[3px] focus:ring-brand/10"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-[12px] font-medium text-ink-tertiary">금액</label>
                          <div className="flex h-[42px] items-center rounded-xl bg-ink/[0.04] px-3 text-[14px] font-bold tabular-nums text-ink">
                            {formatWon(item.qty * item.unitPrice)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <InputField label="비고" value={memo} onChange={setMemo} />

                <div className="mt-8 border-t border-border pt-8">
                  <SectionTitle>발송 설정</SectionTitle>
                  <div className="space-y-3">
                    <Toggle label="고객 메일로 즉시 발송" enabled={sendEmail} onChange={setSendEmail} />
                    {sendEmail && (
                      <InputField
                        label="수신 이메일"
                        value={recipientEmail}
                        onChange={setRecipientEmail}
                        placeholder="customer@example.com"
                        type="email"
                      />
                    )}
                    <Toggle label="카카오톡 알림톡 전송" enabled={sendKakao} onChange={setSendKakao} />
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <button
                    onClick={handlePrint}
                    className="admin-btn admin-btn-primary flex w-full py-4 text-[16px]"
                  >
                    <AdminIcon name="ri-printer-line" className="text-[20px]" /> 인쇄 및 PDF 저장
                  </button>
                  <button
                    onClick={() => setMobileTab("preview")}
                    className="rounded-2xl border border-border py-4 text-[16px] font-bold text-ink-secondary lg:hidden"
                  >
                    미리보기 보기
                  </button>
                </div>
              </div>
            </div>

            <div className={`lg:w-[42%] ${mobileTab === "input" ? "hidden lg:block" : "block"}`}>
              <div className="sticky top-[7.5rem] lg:top-20">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[14px] font-bold text-ink">A4 미리보기</span>
                  <button
                    onClick={handlePrint}
                    className="admin-btn admin-btn-secondary hidden gap-1.5 sm:inline-flex"
                  >
                    <AdminIcon name="ri-printer-line" className="text-[16px]" /> 인쇄 / PDF 저장
                  </button>
                </div>
                <div className="formal-doc-preview">
                  <FormalDocument {...sharedDoc} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="print-root" aria-hidden="true">
        <FormalDocument {...sharedDoc} id="print-area" />
      </div>
    </>
  );
}

export default QuoteEditor;
