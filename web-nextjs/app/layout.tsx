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
    title: "MarkItDown-GUI｜PDFやOfficeファイルをMarkdownに変換するmacOSアプリ",
    description:
      "MarkItDown-GUIは、PDF・Word・Excel・PowerPointをドラッグ＆ドロップでMarkdownに変換するmacOS向けアプリです。ターミナルやPython環境は不要です。",
    url: "/",
    siteName: "MarkItDown-GUI",
    type: "website",
    locale: "ja_JP",
    images: ["/screenshot-1.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "MarkItDown-GUI｜PDFやOfficeファイルをMarkdownに変換するmacOSアプリ",
    description:
      "ドラッグ＆ドロップでMarkdownに変換。ターミナル不要のmacOS向けユーティリティです。",
    images: ["/screenshot-1.png"],
  },
  keywords: [
    "MarkItDown",
    "MarkItDown-GUI",
    "Markdown変換",
    "PDF Markdown 変換",
    "macOS",
    "AI 前処理",
  ],
  title: "MarkItDown-GUI｜PDFやOfficeファイルをMarkdownに変換するmacOSアプリ",
  description:
    "MarkItDown-GUIは、PDF・Word・Excel・PowerPointをドラッグ＆ドロップでMarkdownに変換するmacOS向けアプリです。ターミナルやPython環境は不要で、AIに資料を読み込ませる前処理に使えます。",
};


const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://markitdown.meteora-cs.com/#website",
      name: "MarkItDown-GUI",
      url: "https://markitdown.meteora-cs.com/",
      inLanguage: ["ja", "en"],
      description:
        "MarkItDown-GUIは、PDF・Word・Excel・PowerPointをドラッグ＆ドロップでMarkdownに変換するmacOS向けアプリです。",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://markitdown.meteora-cs.com/#app",
      name: "MarkItDown-GUI",
      url: "https://markitdown.meteora-cs.com/",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "macOS",
      description:
        "MicrosoftのオープンソースツールMarkItDownを、ターミナルやPython環境なしで使えるmacOS向けGUIアプリです。ファイルをドラッグ＆ドロップするだけでMarkdownに変換し、プレビューとワンクリックコピーができます。",
      offers: {
        "@type": "Offer",
        price: "500",
        priceCurrency: "JPY",
        url: "https://meteor-cs.booth.pm/items/9057523",
      },
      author: {
        "@type": "Person",
        name: "塚本隆正",
        alternateName: "Ryusei Tsukamoto",
        url: "https://ryusei-tsukamoto.meteora-cs.com/",
        email: "support@meteora-cs.com",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://markitdown.meteora-cs.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "MarkItDown-GUIとは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "MarkItDown-GUIは、PDF・Word・Excel・PowerPointなどのファイルをドラッグ＆ドロップでMarkdownに変換するmacOS向けアプリです。MicrosoftのオープンソースツールMarkItDownを、ターミナルやPython環境なしで使えます。",
          },
        },
        {
          "@type": "Question",
          name: "対応OSは何ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "macOSに対応しています。WindowsとLinuxには対応していません。",
          },
        },
        {
          "@type": "Question",
          name: "価格はいくらですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "500円の買い切りで、BOOTHでダウンロード販売しています。",
          },
        },
        {
          "@type": "Question",
          name: "ターミナルやPythonの準備は必要ですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "必要ありません。ファイルをアプリにドラッグ＆ドロップするだけで変換でき、結果はプレビューで確認してワンクリックでコピーできます。",
          },
        },
        {
          "@type": "Question",
          name: "問い合わせ先はどこですか？",
          acceptedAnswer: {
            "@type": "Answer",
            text: "support@meteora-cs.com までご連絡ください。",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansJP.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <DomainChangeBanner />
        {children}
      </body>
    </html>
  );
}
