"use client";

import { useMemo } from "react";
import { AdminIcon } from "@/components/admin/AdminIcon";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { formatWon } from "@/lib/admin/format";

const MONTHLY_SALES = [
  { month: "1월", amount: 4200000 },
  { month: "2월", amount: 3800000 },
  { month: "3월", amount: 5100000 },
  { month: "4월", amount: 4600000 },
  { month: "5월", amount: 5800000 },
  { month: "6월", amount: 6200000 },
];

const RECENT_DOCS = [
  { id: "Q-2024-061", client: "(주)테크솔루션", type: "견적서", amount: 2800000, date: "2024-06-17", status: "발송완료" },
  { id: "R-2024-058", client: "김민수", type: "영수증", amount: 450000, date: "2024-06-16", status: "결제완료" },
  { id: "Q-2024-055", client: "스마트물류", type: "견적서", amount: 1200000, date: "2024-06-15", status: "미수금" },
  { id: "R-2024-052", client: "이영희", type: "영수증", amount: 890000, date: "2024-06-14", status: "결제완료" },
  { id: "Q-2024-049", client: "(주)그린에너지", type: "견적서", amount: 3500000, date: "2024-06-12", status: "발송완료" },
];

const MAX_BAR = Math.max(...MONTHLY_SALES.map((m) => m.amount));

export function StatsDashboard() {
  const statsKpi = useMemo(
    () => ({
      thisMonth: MONTHLY_SALES[MONTHLY_SALES.length - 1].amount,
      issued: RECENT_DOCS.length + 12,
      unpaid: RECENT_DOCS.filter((d) => d.status === "미수금").reduce((s, d) => s + d.amount, 0),
    }),
    [],
  );

  return (
    <>
      <AdminPageHeader
        title="매출 통계"
        description="2024년 6월 기준 · 발행 건수와 매출 추이를 확인합니다."
        icon="ri-bar-chart-box-line"
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: "이번 달 총 매출", value: formatWon(statsKpi.thisMonth), icon: "ri-money-dollar-circle-line", color: "text-brand" },
          { label: "발행 건수", value: `${statsKpi.issued}건`, icon: "ri-file-paper-2-line", color: "text-success" },
          { label: "미수금 현황", value: formatWon(statsKpi.unpaid), icon: "ri-error-warning-line", color: "text-warning" },
        ].map((kpi) => (
          <div key={kpi.label} className="admin-kpi">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[13px] font-semibold text-ink-secondary">{kpi.label}</span>
              <AdminIcon name={kpi.icon} className={`text-[20px] ${kpi.color}`} />
            </div>
            <p className={`text-[28px] font-bold tabular-nums tracking-tight ${kpi.color}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="admin-card mb-6 p-6">
        <h2 className="mb-6 flex items-center gap-2 text-[16px] font-bold text-ink">
          <AdminIcon name="ri-line-chart-line" className="text-brand" />
          6개월 매출 추이
        </h2>
        <div className="flex h-[200px] items-end justify-between gap-2 sm:gap-4">
          {MONTHLY_SALES.map((m) => {
            const pct = (m.amount / MAX_BAR) * 100;
            const isLast = m.month === "6월";
            return (
              <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[11px] font-semibold tabular-nums text-ink-tertiary">{(m.amount / 10000).toFixed(0)}만</span>
                <div className="relative flex h-36 w-full items-end">
                  <div className={`w-full rounded-t-xl transition-all ${isLast ? "bg-brand" : "bg-brand/20"}`} style={{ height: `${pct}%` }} />
                </div>
                <span className={`text-[13px] font-bold ${isLast ? "text-brand" : "text-ink-secondary"}`}>{m.month}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="admin-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="flex items-center gap-2 text-[16px] font-bold text-ink">
            <AdminIcon name="ri-history-line" className="text-brand" />
            최근 발행 내역
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[14px]">
            <thead>
              <tr className="border-b border-border bg-surface text-left text-[12px] font-bold text-ink-tertiary">
                <th className="px-6 py-3">문서번호</th>
                <th className="px-6 py-3">거래처</th>
                <th className="px-6 py-3">유형</th>
                <th className="px-6 py-3 text-right">금액</th>
                <th className="px-6 py-3">발행일</th>
                <th className="px-6 py-3">상태</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_DOCS.map((doc) => (
                <tr key={doc.id} className="border-b border-border/60 transition hover:bg-surface/80">
                  <td className="px-6 py-4 font-bold text-ink">{doc.id}</td>
                  <td className="px-6 py-4 text-ink-secondary">{doc.client}</td>
                  <td className="px-6 py-4">
                    <span className={`admin-badge ${doc.type === "견적서" ? "admin-badge-blue" : "admin-badge-green"}`}>{doc.type}</span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold tabular-nums text-ink">{formatWon(doc.amount)}</td>
                  <td className="px-6 py-4 tabular-nums text-ink-secondary">{doc.date}</td>
                  <td className="px-6 py-4">
                    <span className={`admin-badge ${doc.status === "미수금" ? "bg-amber-50 text-warning" : doc.status === "결제완료" ? "admin-badge-green" : "admin-badge-gray"}`}>
                      {doc.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
