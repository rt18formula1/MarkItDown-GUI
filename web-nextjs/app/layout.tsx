import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import DomainChangeBanner from "./domain-change-banner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://markitdown.meteora-cs.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    type: "website",
    locale: "ja_JP",
  },
  title: "MarkItDown-GUI — AI時代のファイル変換ユーティリティ",
  description:
    "PDF、Word、Excel、PowerPointなどをMarkdownに変換するmacOS向けデスクトップアプリ。ターミナル不要、ドラッグ＆ドロップで簡単変換。AIに資料を読み込ませる前の前処理に。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansJP.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900">
        <DomainChangeBanner />
        {children}
      </body>
    </html>
  );
}
