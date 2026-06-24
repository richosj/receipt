export const DIGITS = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
const SMALL_UNITS = ["", "십", "백", "천"];
const LARGE_UNITS = ["", "만", "억", "조"];

function convertBelow10000(n: number): string {
  if (n === 0) return "";
  let result = "";
  const str = n.toString().padStart(4, "0");
  for (let i = 0; i < 4; i++) {
    const digit = parseInt(str[i], 10);
    if (digit === 0) continue;
    const unit = SMALL_UNITS[3 - i];
    result += digit === 1 && unit ? unit : DIGITS[digit] + unit;
  }
  return result;
}

export function numberToKorean(amount: number): string {
  const n = Math.floor(Math.abs(amount));
  if (n === 0) return "일금 영 원정";
  const parts: string[] = [];
  let remaining = n;
  let unitIndex = 0;
  while (remaining > 0 && unitIndex < LARGE_UNITS.length) {
    const chunk = remaining % 10000;
    if (chunk > 0) parts.unshift(convertBelow10000(chunk) + LARGE_UNITS[unitIndex]);
    remaining = Math.floor(remaining / 10000);
    unitIndex++;
  }
  return "일금 " + parts.join("") + " 원정";
}

export function formatWon(n: number): string {
  return n.toLocaleString("ko-KR") + "원";
}

export function formatWonPlain(n: number): string {
  return "₩" + n.toLocaleString("ko-KR");
}

export function formatDateKR(iso: string): string {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-");
  return `${y}년 ${m}월 ${d}일`;
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}
