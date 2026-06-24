import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MYZ Studio",
    template: "%s | MYZ Studio",
  },
  description: "혁신적인 기술과 감각적인 디자인으로 비즈니스의 미래를 엽니다.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
