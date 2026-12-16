import type { Metadata } from "next";
import { translations, type Lang } from "./translations";

export const SITE_URL = "https://markitdown.meteora-cs.com";
const BOOTH_URL = "https://meteor-cs.booth.pm/items/9057523";

const copy = {
  ja: {
    path: "/",
    title: "MarkItDown-GUI｜PDFやOfficeファイルをMarkdownに変換するmacOSアプリ",
    description:
      "MarkItDown-GUIは、PDF・Word・Excel・PowerPointをドラッグ＆ドロップでMarkdownに変換するmacOS向けアプリです。ターミナルやPython環境は不要で、AIに資料を読み込ませる前処理に使えます。",
    ogDescription:
      "MarkItDown-GUIは、PDF・Word・Excel・PowerPointをドラッグ＆ドロップでMarkdownに変換するmacOS向けアプリです。ターミナルやPython環境は不要です。",
    twitterDescription:
      "ドラッグ＆ドロップでMarkdownに変換。ターミナル不要のmacOS向けユーティリティです。",
    locale: "ja_JP",
    alternateLocale: "en_US",
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown変換",
      "PDF Markdown 変換",
      "macOS",
      "AI 前処理",
    ],
    websiteDescription:
      "MarkItDown-GUIは、PDF・Word・Excel・PowerPointをドラッグ＆ドロップでMarkdownに変換するmacOS向けアプリです。",
    appDescription:
      "MicrosoftのオープンソースツールMarkItDownを、ターミナルやPython環境なしで使えるmacOS向けGUIアプリです。ファイルをドラッグ＆ドロップするだけでMarkdownに変換し、プレビューとワンクリックコピーができます。",
    authorName: "塚本隆正",
    authorAlternateName: "Ryusei Tsukamoto",
  },
  en: {
    path: "/en",
    title: "MarkItDown-GUI | Convert PDF and Office Files to Markdown on macOS",
    description:
      "MarkItDown-GUI is a macOS app that converts PDF, Word, Excel, and PowerPoint files to Markdown by drag and drop — no terminal or Python setup required. Prepare documents for AI in seconds.",
    ogDescription:
      "Convert PDF, Word, Excel, and PowerPoint files to Markdown by drag and drop. A macOS menu-bar utility — no terminal or Python setup required.",
    twitterDescription:
      "Drag and drop to convert files to Markdown. A macOS utility that needs no terminal.",
    locale: "en_US",
    alternateLocale: "ja_JP",
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown converter",
      "PDF to Markdown",
      "Word to Markdown",
      "macOS",
      "AI preprocessing",
    ],
    websiteDescription:
      "MarkItDown-GUI is a macOS app that converts PDF, Word, Excel, and PowerPoint files to Markdown by drag and drop.",
    appDescription:
      "A macOS GUI for Microsoft's open-source MarkItDown that needs no terminal or Python setup. Drag and drop a file to convert it to Markdown, preview the result, and copy it with one click.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
} as const;

export function siteMetadata(lang: Lang): Metadata {
  const c = copy[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: c.title,
    description: c.description,
    keywords: [...c.keywords],
    alternates: {
      canonical: c.path,
      languages: {
        ja: "/",
        en: "/en",
        "x-default": "/",
      },
    },
    openGraph: {
      title: c.title,
      description: c.ogDescription,
      url: c.path,
      siteName: "MarkItDown-GUI",
      type: "website",
      locale: c.locale,
      alternateLocale: [c.alternateLocale],
      images: ["/screenshot-1.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.twitterDescription,
      images: ["/screenshot-1.png"],
    },
  };
}

export function siteJsonLd(lang: Lang) {
  const c = copy[lang];
  const pageUrl = `${SITE_URL}${c.path === "/" ? "/" : c.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "MarkItDown-GUI",
        url: pageUrl,
        inLanguage: lang,
        description: c.websiteDescription,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "MarkItDown-GUI",
        url: pageUrl,
        inLanguage: lang,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "macOS",
        description: c.appDescription,
        offers: {
          "@type": "Offer",
          price: "500",
          priceCurrency: "JPY",
          url: BOOTH_URL,
        },
        author: {
          "@type": "Person",
          name: c.authorName,
          alternateName: c.authorAlternateName,
          url: "https://ryusei-tsukamoto.meteora-cs.com/",
          email: "support@meteora-cs.com",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: lang,
        mainEntity: translations[lang].faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };
}
