import type { DocType, LineItem, CompanyInfo } from "@/lib/admin/types";
import { formatDateKR, formatWonPlain, numberToKorean } from "@/lib/admin/format";

export function FormalDocument({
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
  id,
}: {
  docType: DocType;
  company: CompanyInfo;
  clientName: string;
  clientEmail: string;
  docNumber: string;
  docDate: string;
  validUntil: string;
  memo: string;
  items: LineItem[];
  supplyAmount: number;
  vat: number;
  total: number;
  id?: string;
}) {
  const title = docType === "quote" ? "견 적 서" : "영 수 증";
  const noLabel = docType === "quote" ? "견적번호" : "영수증번호";
  const emptyRows = Math.max(0, 6 - items.length);

  return (
    <div id={id} className="formal-doc">
      <table className="formal-doc__sheet">
        <colgroup>
          <col style={{ width: "6%" }} />
          <col style={{ width: "11%" }} />
          <col style={{ width: "17%" }} />
          <col style={{ width: "6%" }} />
          <col style={{ width: "11%" }} />
          <col style={{ width: "17%" }} />
          <col style={{ width: "16%" }} />
          <col style={{ width: "16%" }} />
        </colgroup>
        <tbody>
          <tr>
            <td colSpan={8} className="formal-doc__title">{title}</td>
          </tr>
          <tr>
            <td colSpan={2} className="formal-doc__label">{noLabel}</td>
            <td colSpan={2}>{docNumber}</td>
            <td colSpan={2} className="formal-doc__label">작성일자</td>
            <td colSpan={2}>{formatDateKR(docDate)}</td>
          </tr>
          {docType === "quote" && (
            <tr>
              <td colSpan={2} className="formal-doc__label">유효기간</td>
              <td colSpan={6}>{validUntil ? formatDateKR(validUntil) : "발행일로부터 30일"}</td>
            </tr>
          )}
          <tr>
            <td rowSpan={4} className="formal-doc__section-head">공<br />급<br />자</td>
            <td className="formal-doc__label">등록번호</td>
            <td colSpan={2}>{company.businessNumber}</td>
            <td rowSpan={4} className="formal-doc__section-head">공<br />급<br />받<br />는<br />자</td>
            <td className="formal-doc__label">상호(법인명)</td>
            <td colSpan={2}>{clientName || "　"}</td>
          </tr>
          <tr>
            <td className="formal-doc__label">상호(법인명)</td>
            <td colSpan={2}>{company.name}</td>
            <td className="formal-doc__label">성명</td>
            <td colSpan={2}>{clientName || "　"}</td>
          </tr>
          <tr>
            <td className="formal-doc__label">대표자</td>
            <td colSpan={2}>{company.ceo}</td>
            <td className="formal-doc__label">연락처</td>
            <td colSpan={2}>{clientEmail || "　"}</td>
          </tr>
          <tr>
            <td className="formal-doc__label">사업장주소</td>
            <td colSpan={2}>{company.address}</td>
            <td className="formal-doc__label">이메일</td>
            <td colSpan={2}>{clientEmail.includes("@") ? clientEmail : "　"}</td>
          </tr>
          <tr className="formal-doc__total-bar">
            <td colSpan={2} className="formal-doc__label">합계금액</td>
            <td colSpan={6}>
              <span>{numberToKorean(total)}</span>
              <span className="formal-doc__amount" style={{ marginLeft: 16 }}>{formatWonPlain(total)}</span>
            </td>
          </tr>
          <tr>
            <td className="formal-doc__col-head">NO</td>
            <td className="formal-doc__col-head">품명</td>
            <td className="formal-doc__col-head">규격</td>
            <td className="formal-doc__col-head">수량</td>
            <td className="formal-doc__col-head">단위</td>
            <td className="formal-doc__col-head">단가</td>
            <td className="formal-doc__col-head">공급가액</td>
            <td className="formal-doc__col-head">세액</td>
          </tr>
          {items.map((item, i) => {
            const lineSupply = item.qty * item.unitPrice;
            const lineVat = Math.floor(lineSupply * 0.1);
            return (
              <tr key={item.id}>
                <td className="formal-doc__center">{i + 1}</td>
                <td>{item.name || "　"}</td>
                <td className="formal-doc__center">-</td>
                <td className="formal-doc__center formal-doc__num">{item.qty.toLocaleString()}</td>
                <td className="formal-doc__center">EA</td>
                <td className="formal-doc__num">{item.unitPrice.toLocaleString()}</td>
                <td className="formal-doc__num">{lineSupply.toLocaleString()}</td>
                <td className="formal-doc__num">{lineVat.toLocaleString()}</td>
              </tr>
            );
          })}
          {Array.from({ length: emptyRows }).map((_, i) => (
            <tr key={`empty-${i}`}>
              <td className="formal-doc__empty formal-doc__center">{items.length + i + 1}</td>
              <td colSpan={7} className="formal-doc__empty">&nbsp;</td>
            </tr>
          ))}
          <tr>
            <td colSpan={6} className="formal-doc__summary-label">공급가액 계</td>
            <td className="formal-doc__num">{supplyAmount.toLocaleString()}</td>
            <td></td>
          </tr>
          <tr>
            <td colSpan={6} className="formal-doc__summary-label">부가세 (10%)</td>
            <td></td>
            <td className="formal-doc__num">{vat.toLocaleString()}</td>
          </tr>
          <tr>
            <td colSpan={6} className="formal-doc__summary-label">합　　계</td>
            <td colSpan={2} className="formal-doc__num" style={{ fontWeight: 800, fontSize: "10pt" }}>
              {total.toLocaleString()}
            </td>
          </tr>
          <tr>
            <td className="formal-doc__label">비고</td>
            <td colSpan={7} className="formal-doc__memo">{memo || "　"}</td>
          </tr>
          <tr>
            <td colSpan={8} className="formal-doc__sign">
              위 금액을 {docType === "quote" ? "견적" : "영수"}합니다.&nbsp;&nbsp;&nbsp;
              {formatDateKR(docDate)}&nbsp;&nbsp;&nbsp;
              {company.name}&nbsp;&nbsp;대표&nbsp;{company.ceo}
              <span className="formal-doc__sign-stamp">(인)</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
