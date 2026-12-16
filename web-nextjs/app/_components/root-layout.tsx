import { Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import "../globals.css";
import DomainChangeBanner from "../domain-change-banner";
import { siteJsonLd } from "../_lib/site";
import type { Lang } from "../_lib/translations";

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

export default function RootLayout({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={lang === "zh" ? "zh-CN" : lang}
      dir={lang === "ar" || lang === "he" || lang === "fa" || lang === "ur" ? "rtl" : undefined}
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansJP.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(lang)) }}
        />
        <DomainChangeBanner />
        {children}
      </body>
    </html>
  );
}
