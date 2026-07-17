import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "未晚｜个人手记",
  description: "记录生活、阅读与远行，也收藏那些让人停下脚步的瞬间。",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
