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
    alternateLocale: ["en_US", "zh_CN"],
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
    alternateLocale: ["ja_JP", "zh_CN"],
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
  zh: {
    path: "/zh",
    title: "MarkItDown-GUI｜在 macOS 上将 PDF 和 Office 文件转换为 Markdown",
    description:
      "MarkItDown-GUI 是一款 macOS 应用，只需拖放即可将 PDF、Word、Excel 和 PowerPoint 文件转换为 Markdown，无需终端，也无需配置 Python 环境。适合在把资料交给 AI 之前做预处理。",
    ogDescription:
      "拖放即可将 PDF、Word、Excel 和 PowerPoint 文件转换为 Markdown。一款 macOS 菜单栏工具，无需终端，也无需配置 Python 环境。",
    twitterDescription:
      "拖放即可把文件转换成 Markdown。一款无需终端的 macOS 工具。",
    locale: "zh_CN",
    alternateLocale: ["ja_JP", "en_US"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown 转换",
      "PDF 转 Markdown",
      "Word 转 Markdown",
      "macOS",
      "AI 预处理",
    ],
    websiteDescription:
      "MarkItDown-GUI 是一款 macOS 应用，只需拖放即可将 PDF、Word、Excel 和 PowerPoint 文件转换为 Markdown。",
    appDescription:
      "Microsoft 开源工具 MarkItDown 的 macOS 图形界面应用，无需终端或 Python 环境。拖放文件即可转换为 Markdown，预览结果并一键复制。",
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
        "zh-CN": "/zh",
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
      alternateLocale: [...c.alternateLocale],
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
  const inLanguage = lang === "zh" ? "zh-CN" : lang;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "MarkItDown-GUI",
        url: pageUrl,
        inLanguage,
        description: c.websiteDescription,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "MarkItDown-GUI",
        url: pageUrl,
        inLanguage,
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
        inLanguage,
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
