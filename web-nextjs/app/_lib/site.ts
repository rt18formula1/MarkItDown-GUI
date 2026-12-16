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
    alternateLocale: ["en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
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
    alternateLocale: ["ja_JP", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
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
    alternateLocale: ["ja_JP", "en_US", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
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
  ko: {
    path: "/ko",
    title: "MarkItDown-GUI｜macOS에서 PDF와 Office 파일을 Markdown으로 변환",
    description:
      "MarkItDown-GUI는 PDF·Word·Excel·PowerPoint 파일을 드래그 앤 드롭으로 Markdown으로 변환하는 macOS 앱입니다. 터미널이나 Python 환경이 필요 없으며, AI에 자료를 넘기기 전 전처리에 활용할 수 있습니다.",
    ogDescription:
      "PDF·Word·Excel·PowerPoint 파일을 드래그 앤 드롭으로 Markdown으로 변환하세요. 터미널이나 Python 환경이 필요 없는 macOS 메뉴 막대 유틸리티입니다.",
    twitterDescription:
      "드래그 앤 드롭으로 파일을 Markdown으로 변환. 터미널이 필요 없는 macOS 유틸리티입니다.",
    locale: "ko_KR",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown 변환",
      "PDF Markdown 변환",
      "Word Markdown 변환",
      "macOS",
      "AI 전처리",
    ],
    websiteDescription:
      "MarkItDown-GUI는 PDF·Word·Excel·PowerPoint 파일을 드래그 앤 드롭으로 Markdown으로 변환하는 macOS 앱입니다.",
    appDescription:
      "터미널이나 Python 환경 없이 Microsoft의 오픈소스 도구 MarkItDown을 사용할 수 있는 macOS용 GUI 앱입니다. 파일을 드래그 앤 드롭하면 Markdown으로 변환되고, 미리보기와 원클릭 복사가 가능합니다.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  hi: {
    path: "/hi",
    title: "MarkItDown-GUI｜macOS पर PDF और Office फ़ाइलों को Markdown में बदलें",
    description:
      "MarkItDown-GUI एक macOS ऐप है जो PDF, Word, Excel और PowerPoint फ़ाइलों को ड्रैग एंड ड्रॉप से Markdown में बदल देता है — टर्मिनल या Python सेटअप की ज़रूरत नहीं। AI को दस्तावेज़ देने से पहले की तैयारी के लिए उपयोगी है।",
    ogDescription:
      "PDF, Word, Excel और PowerPoint फ़ाइलों को ड्रैग एंड ड्रॉप से Markdown में बदलें। macOS मेनू बार उपयोगिता — टर्मिनल या Python सेटअप की ज़रूरत नहीं।",
    twitterDescription:
      "ड्रैग एंड ड्रॉप से फ़ाइलों को Markdown में बदलें। टर्मिनल की ज़रूरत न पड़ने वाली macOS उपयोगिता।",
    locale: "hi_IN",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown रूपांतरण",
      "PDF से Markdown",
      "Word से Markdown",
      "macOS",
      "AI प्रीप्रोसेसिंग",
    ],
    websiteDescription:
      "MarkItDown-GUI एक macOS ऐप है जो PDF, Word, Excel और PowerPoint फ़ाइलों को ड्रैग एंड ड्रॉप से Markdown में बदल देता है।",
    appDescription:
      "Microsoft के ओपन-सोर्स टूल MarkItDown के लिए macOS GUI ऐप, जिसे टर्मिनल या Python सेटअप की ज़रूरत नहीं है। फ़ाइल को ड्रैग एंड ड्रॉप करते ही वह Markdown में बदल जाती है, परिणाम का प्रीव्यू देखकर एक क्लिक में कॉपी कर सकते हैं।",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  es: {
    path: "/es",
    title: "MarkItDown-GUI｜Convierte archivos PDF y de Office a Markdown en macOS",
    description:
      "MarkItDown-GUI es una app para macOS que convierte archivos PDF, Word, Excel y PowerPoint a Markdown con solo arrastrar y soltar, sin terminal ni entorno de Python. Ideal para preparar documentos antes de pasárselos a la IA.",
    ogDescription:
      "Convierte archivos PDF, Word, Excel y PowerPoint a Markdown arrastrando y soltando. Una utilidad para la barra de menús de macOS, sin terminal ni entorno de Python.",
    twitterDescription:
      "Arrastra y suelta para convertir archivos a Markdown. Una utilidad para macOS que no necesita terminal.",
    locale: "es_ES",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "conversor a Markdown",
      "PDF a Markdown",
      "Word a Markdown",
      "macOS",
      "preprocesamiento para IA",
    ],
    websiteDescription:
      "MarkItDown-GUI es una app para macOS que convierte archivos PDF, Word, Excel y PowerPoint a Markdown con solo arrastrar y soltar.",
    appDescription:
      "Una interfaz gráfica para macOS de MarkItDown, la herramienta de código abierto de Microsoft, que no necesita terminal ni entorno de Python. Arrastra y suelta un archivo para convertirlo a Markdown, revisa el resultado y cópialo con un clic.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  pt: {
    path: "/pt",
    title: "MarkItDown-GUI｜Converta arquivos PDF e do Office para Markdown no macOS",
    description:
      "O MarkItDown-GUI é um aplicativo para macOS que converte arquivos PDF, Word, Excel e PowerPoint para Markdown apenas arrastando e soltando, sem terminal nem ambiente Python. Ideal para preparar documentos antes de passá-los para a IA.",
    ogDescription:
      "Converta arquivos PDF, Word, Excel e PowerPoint para Markdown arrastando e soltando. Um utilitário para a barra de menus do macOS, sem terminal nem ambiente Python.",
    twitterDescription:
      "Arraste e solte para converter arquivos para Markdown. Um utilitário para macOS que não precisa de terminal.",
    locale: "pt_BR",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "conversor para Markdown",
      "PDF para Markdown",
      "Word para Markdown",
      "macOS",
      "pré-processamento para IA",
    ],
    websiteDescription:
      "O MarkItDown-GUI é um aplicativo para macOS que converte arquivos PDF, Word, Excel e PowerPoint para Markdown apenas arrastando e soltando.",
    appDescription:
      "Uma interface gráfica para macOS do MarkItDown, a ferramenta de código aberto da Microsoft, que não precisa de terminal nem ambiente Python. Arraste e solte um arquivo para convertê-lo para Markdown, confira o resultado e copie com um clique.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  de: {
    path: "/de",
    title: "MarkItDown-GUI｜PDF- und Office-Dateien auf macOS in Markdown umwandeln",
    description:
      "MarkItDown-GUI ist eine App für macOS, die PDF-, Word-, Excel- und PowerPoint-Dateien per Drag-and-drop in Markdown umwandelt – ganz ohne Terminal oder Python-Umgebung. Ideal, um Dokumente vorzubereiten, bevor du sie an die KI übergibst.",
    ogDescription:
      "Wandle PDF-, Word-, Excel- und PowerPoint-Dateien per Drag-and-drop in Markdown um. Ein Dienstprogramm für die macOS-Menüleiste – ohne Terminal oder Python-Umgebung.",
    twitterDescription:
      "Ziehen und ablegen, um Dateien in Markdown umzuwandeln. Ein Dienstprogramm für macOS, das kein Terminal braucht.",
    locale: "de_DE",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown-Konverter",
      "PDF zu Markdown",
      "Word zu Markdown",
      "macOS",
      "KI-Vorverarbeitung",
    ],
    websiteDescription:
      "MarkItDown-GUI ist eine App für macOS, die PDF-, Word-, Excel- und PowerPoint-Dateien per Drag-and-drop in Markdown umwandelt.",
    appDescription:
      "Eine grafische Oberfläche für macOS für MarkItDown, das Open-Source-Tool von Microsoft, die kein Terminal und keine Python-Umgebung braucht. Zieh eine Datei hinein, um sie in Markdown umzuwandeln, prüfe das Ergebnis und kopiere es mit einem Klick.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  fr: {
    path: "/fr",
    title: "MarkItDown-GUI｜Convertissez les fichiers PDF et Office en Markdown sur macOS",
    description:
      "MarkItDown-GUI est une application pour macOS qui convertit les fichiers PDF, Word, Excel et PowerPoint en Markdown par simple glisser-déposer, sans terminal ni environnement Python. Idéale pour préparer vos documents avant de les confier à l’IA.",
    ogDescription:
      "Convertissez les fichiers PDF, Word, Excel et PowerPoint en Markdown par glisser-déposer. Un utilitaire pour la barre des menus de macOS, sans terminal ni environnement Python.",
    twitterDescription:
      "Glissez-déposez pour convertir vos fichiers en Markdown. Un utilitaire pour macOS qui n’a pas besoin du terminal.",
    locale: "fr_FR",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "convertisseur Markdown",
      "PDF en Markdown",
      "Word en Markdown",
      "macOS",
      "prétraitement pour l’IA",
    ],
    websiteDescription:
      "MarkItDown-GUI est une application pour macOS qui convertit les fichiers PDF, Word, Excel et PowerPoint en Markdown par simple glisser-déposer.",
    appDescription:
      "Une interface graphique pour macOS pour MarkItDown, l’outil open source de Microsoft, qui n’a besoin ni du terminal ni d’un environnement Python. Glissez-déposez un fichier pour le convertir en Markdown, vérifiez le résultat et copiez-le en un clic.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  it: {
    path: "/it",
    title: "MarkItDown-GUI｜Converti file PDF e Office in Markdown su macOS",
    description:
      "MarkItDown-GUI è un’app per macOS che converte file PDF, Word, Excel e PowerPoint in Markdown con un semplice trascina e rilascia, senza terminale né ambiente Python. Ideale per preparare i documenti prima di affidarli all’IA.",
    ogDescription:
      "Converti file PDF, Word, Excel e PowerPoint in Markdown trascinando e rilasciando. Una utility per la barra dei menu di macOS, senza terminale né ambiente Python.",
    twitterDescription:
      "Trascina e rilascia per convertire i file in Markdown. Una utility per macOS che non ha bisogno del terminale.",
    locale: "it_IT",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "convertitore Markdown",
      "PDF in Markdown",
      "Word in Markdown",
      "macOS",
      "pre-elaborazione per l’IA",
    ],
    websiteDescription:
      "MarkItDown-GUI è un’app per macOS che converte file PDF, Word, Excel e PowerPoint in Markdown con un semplice trascina e rilascia.",
    appDescription:
      "Un’interfaccia grafica per macOS per MarkItDown, lo strumento open source di Microsoft, che non ha bisogno né del terminale né di un ambiente Python. Trascina e rilascia un file per convertirlo in Markdown, verifica il risultato e copialo con un clic.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  nl: {
    path: "/nl",
    title: "MarkItDown-GUI｜Zet PDF- en Office-bestanden om naar Markdown op macOS",
    description:
      "MarkItDown-GUI is een app voor macOS die PDF-, Word-, Excel- en PowerPoint-bestanden door slepen en neerzetten omzet naar Markdown, zonder terminal of Python-omgeving. Ideaal om documenten voor te bereiden voordat je ze aan AI geeft.",
    ogDescription:
      "Zet PDF-, Word-, Excel- en PowerPoint-bestanden om naar Markdown door ze te slepen en neer te zetten. Een hulpprogramma voor de macOS-menubalk, zonder terminal of Python-omgeving.",
    twitterDescription:
      "Sleep en zet neer om bestanden om te zetten naar Markdown. Een hulpprogramma voor macOS dat geen terminal nodig heeft.",
    locale: "nl_NL",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown-converter",
      "PDF naar Markdown",
      "Word naar Markdown",
      "macOS",
      "AI-voorverwerking",
    ],
    websiteDescription:
      "MarkItDown-GUI is een app voor macOS die PDF-, Word-, Excel- en PowerPoint-bestanden door slepen en neerzetten omzet naar Markdown.",
    appDescription:
      "Een grafische interface voor macOS voor MarkItDown, de opensourcetool van Microsoft, die geen terminal of Python-omgeving nodig heeft. Sleep een bestand erin om het om te zetten naar Markdown, controleer het resultaat en kopieer het met één klik.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  ru: {
    path: "/ru",
    title: "MarkItDown-GUI｜Преобразуйте файлы PDF и Office в Markdown на macOS",
    description:
      "MarkItDown-GUI — приложение для macOS, которое преобразует файлы PDF, Word, Excel и PowerPoint в Markdown простым перетаскиванием, без терминала и среды Python. Идеально для подготовки документов перед передачей ИИ.",
    ogDescription:
      "Преобразуйте файлы PDF, Word, Excel и PowerPoint в Markdown перетаскиванием. Утилита для строки меню macOS, без терминала и среды Python.",
    twitterDescription:
      "Перетащите файл, чтобы преобразовать его в Markdown. Утилита для macOS, которой не нужен терминал.",
    locale: "ru_RU",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "конвертер Markdown",
      "PDF в Markdown",
      "Word в Markdown",
      "macOS",
      "предобработка для ИИ",
    ],
    websiteDescription:
      "MarkItDown-GUI — приложение для macOS, которое преобразует файлы PDF, Word, Excel и PowerPoint в Markdown простым перетаскиванием.",
    appDescription:
      "Графический интерфейс для macOS для MarkItDown, инструмента Microsoft с открытым исходным кодом, которому не нужны терминал и среда Python. Перетащите файл, чтобы преобразовать его в Markdown, проверьте результат и скопируйте его в один клик.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  ar: {
    path: "/ar",
    title: "MarkItDown-GUI｜حوّل ملفات PDF وOffice إلى Markdown على macOS",
    description:
      "MarkItDown-GUI تطبيق لنظام macOS يحوّل ملفات PDF وWord وExcel وPowerPoint إلى Markdown بمجرد السحب والإفلات، دون طرفية أو بيئة Python. مثالي لتجهيز المستندات قبل تسليمها إلى الذكاء الاصطناعي.",
    ogDescription:
      "حوّل ملفات PDF وWord وExcel وPowerPoint إلى Markdown بالسحب والإفلات. أداة لشريط قوائم macOS، دون طرفية أو بيئة Python.",
    twitterDescription:
      "اسحب الملف وأفلته لتحويله إلى Markdown. أداة لنظام macOS لا تحتاج إلى الطرفية.",
    locale: "ar_AR",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "محول Markdown",
      "PDF إلى Markdown",
      "Word إلى Markdown",
      "macOS",
      "معالجة مسبقة للذكاء الاصطناعي",
    ],
    websiteDescription:
      "MarkItDown-GUI تطبيق لنظام macOS يحوّل ملفات PDF وWord وExcel وPowerPoint إلى Markdown بمجرد السحب والإفلات.",
    appDescription:
      "واجهة رسومية لنظام macOS لأداة MarkItDown مفتوحة المصدر من Microsoft، لا تحتاج إلى طرفية أو بيئة Python. اسحب الملف وأفلته لتحويله إلى Markdown، وتحقق من النتيجة وانسخها بنقرة واحدة.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  id: {
    path: "/id",
    title: "MarkItDown-GUI｜Konversikan Berkas PDF dan Office ke Markdown di macOS",
    description:
      "MarkItDown-GUI adalah aplikasi untuk macOS yang mengonversi berkas PDF, Word, Excel, dan PowerPoint ke Markdown hanya dengan menyeret dan meletakkan, tanpa terminal atau lingkungan Python. Ideal untuk menyiapkan dokumen sebelum menyerahkannya ke AI.",
    ogDescription:
      "Konversikan berkas PDF, Word, Excel, dan PowerPoint ke Markdown dengan menyeret dan meletakkan. Utilitas bilah menu macOS, tanpa terminal atau lingkungan Python.",
    twitterDescription:
      "Seret dan letakkan untuk mengonversi berkas ke Markdown. Utilitas macOS yang tidak memerlukan terminal.",
    locale: "id_ID",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "pengonversi Markdown",
      "PDF ke Markdown",
      "Word ke Markdown",
      "macOS",
      "praproses untuk AI",
    ],
    websiteDescription:
      "MarkItDown-GUI adalah aplikasi untuk macOS yang mengonversi berkas PDF, Word, Excel, dan PowerPoint ke Markdown hanya dengan menyeret dan meletakkan.",
    appDescription:
      "Antarmuka grafis untuk macOS bagi MarkItDown, alat sumber terbuka dari Microsoft, yang tidak memerlukan terminal atau lingkungan Python. Seret dan letakkan berkas untuk mengonversinya ke Markdown, periksa hasilnya, dan salin dengan satu klik.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  vi: {
    path: "/vi",
    title: "MarkItDown-GUI｜Chuyển đổi tệp PDF và Office sang Markdown trên macOS",
    description:
      "MarkItDown-GUI là ứng dụng dành cho macOS chuyển đổi tệp PDF, Word, Excel và PowerPoint sang Markdown chỉ bằng cách kéo và thả, không cần terminal hay môi trường Python. Lý tưởng để chuẩn bị tài liệu trước khi giao cho AI.",
    ogDescription:
      "Chuyển đổi tệp PDF, Word, Excel và PowerPoint sang Markdown bằng cách kéo và thả. Tiện ích thanh menu macOS, không cần terminal hay môi trường Python.",
    twitterDescription:
      "Kéo và thả để chuyển đổi tệp sang Markdown. Tiện ích macOS không cần terminal.",
    locale: "vi_VN",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "trình chuyển đổi Markdown",
      "PDF sang Markdown",
      "Word sang Markdown",
      "macOS",
      "tiền xử lý cho AI",
    ],
    websiteDescription:
      "MarkItDown-GUI là ứng dụng dành cho macOS chuyển đổi tệp PDF, Word, Excel và PowerPoint sang Markdown chỉ bằng cách kéo và thả.",
    appDescription:
      "Giao diện đồ họa dành cho macOS cho MarkItDown, công cụ mã nguồn mở của Microsoft, không cần terminal hay môi trường Python. Kéo và thả tệp để chuyển đổi sang Markdown, kiểm tra kết quả và sao chép chỉ với một cú nhấp.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  th: {
    path: "/th",
    title: "MarkItDown-GUI｜แปลงไฟล์ PDF และ Office เป็น Markdown บน macOS",
    description:
      "MarkItDown-GUI เป็นแอปสำหรับ macOS ที่แปลงไฟล์ PDF, Word, Excel และ PowerPoint เป็น Markdown เพียงลากแล้ววาง โดยไม่ต้องใช้เทอร์มินัลหรือสภาพแวดล้อม Python เหมาะสำหรับการเตรียมเอกสารก่อนส่งให้ AI",
    ogDescription:
      "แปลงไฟล์ PDF, Word, Excel และ PowerPoint เป็น Markdown ด้วยการลากแล้ววาง ยูทิลิตีแถบเมนูของ macOS ที่ไม่ต้องใช้เทอร์มินัลหรือสภาพแวดล้อม Python",
    twitterDescription:
      "ลากแล้ววางเพื่อแปลงไฟล์เป็น Markdown ยูทิลิตี macOS ที่ไม่ต้องใช้เทอร์มินัล",
    locale: "th_TH",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "แปลงเป็น Markdown",
      "PDF เป็น Markdown",
      "Word เป็น Markdown",
      "macOS",
      "การเตรียมข้อมูลสำหรับ AI",
    ],
    websiteDescription:
      "MarkItDown-GUI เป็นแอปสำหรับ macOS ที่แปลงไฟล์ PDF, Word, Excel และ PowerPoint เป็น Markdown เพียงลากแล้ววาง",
    appDescription:
      "อินเทอร์เฟซกราฟิกสำหรับ macOS สำหรับ MarkItDown เครื่องมือโอเพนซอร์สของ Microsoft ที่ไม่ต้องใช้เทอร์มินัลหรือสภาพแวดล้อม Python ลากแล้ววางไฟล์เพื่อแปลงเป็น Markdown ตรวจสอบผลลัพธ์ และคัดลอกด้วยคลิกเดียว",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  tr: {
    path: "/tr",
    title: "MarkItDown-GUI｜macOS’te PDF ve Office dosyalarını Markdown’a dönüştürün",
    description:
      "MarkItDown-GUI, PDF, Word, Excel ve PowerPoint dosyalarını sürükleyip bırakarak Markdown’a dönüştüren bir macOS uygulamasıdır. Terminal veya Python ortamı gerekmez; belgeleri yapay zekâya vermeden önce hazırlamak için idealdir.",
    ogDescription:
      "PDF, Word, Excel ve PowerPoint dosyalarını sürükleyip bırakarak Markdown’a dönüştürün. Terminal veya Python ortamı gerektirmeyen bir macOS menü çubuğu aracı.",
    twitterDescription:
      "Sürükleyip bırakarak dosyaları Markdown’a dönüştürün. Terminal gerektirmeyen bir macOS aracı.",
    locale: "tr_TR",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown dönüştürücü",
      "PDF’den Markdown’a",
      "Word’den Markdown’a",
      "macOS",
      "yapay zekâ ön işleme",
    ],
    websiteDescription:
      "MarkItDown-GUI, PDF, Word, Excel ve PowerPoint dosyalarını sürükleyip bırakarak Markdown’a dönüştüren bir macOS uygulamasıdır.",
    appDescription:
      "Microsoft’un açık kaynaklı aracı MarkItDown için, terminal veya Python ortamı gerektirmeyen bir macOS grafik arayüzü. Dosyayı sürükleyip bırakarak Markdown’a dönüştürün, sonucu kontrol edin ve tek tıkla kopyalayın.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  pl: {
    path: "/pl",
    title: "MarkItDown-GUI｜Konwertuj pliki PDF i Office do Markdown na macOS",
    description:
      "MarkItDown-GUI to aplikacja dla macOS, która konwertuje pliki PDF, Word, Excel i PowerPoint do formatu Markdown metodą przeciągnij i upuść. Nie wymaga terminala ani środowiska Python i świetnie nadaje się do przygotowywania dokumentów przed przekazaniem ich AI.",
    ogDescription:
      "Konwertuj pliki PDF, Word, Excel i PowerPoint do formatu Markdown metodą przeciągnij i upuść. Narzędzie w pasku menu macOS, bez terminala i środowiska Python.",
    twitterDescription:
      "Przeciągnij i upuść, aby konwertować pliki do Markdown. Narzędzie dla macOS, które nie wymaga terminala.",
    locale: "pl_PL",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "konwerter Markdown",
      "PDF do Markdown",
      "Word do Markdown",
      "macOS",
      "wstępne przetwarzanie dla AI",
    ],
    websiteDescription:
      "MarkItDown-GUI to aplikacja dla macOS, która konwertuje pliki PDF, Word, Excel i PowerPoint do formatu Markdown metodą przeciągnij i upuść.",
    appDescription:
      "Graficzny interfejs dla macOS do MarkItDown, otwartoźródłowego narzędzia Microsoftu, który nie wymaga terminala ani środowiska Python. Przeciągnij i upuść plik, aby przekonwertować go do Markdown, sprawdź wynik i skopiuj go jednym kliknięciem.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  sv: {
    path: "/sv",
    title: "MarkItDown-GUI｜Konvertera PDF- och Office-filer till Markdown på macOS",
    description:
      "MarkItDown-GUI är en app för macOS som konverterar PDF-, Word-, Excel- och PowerPoint-filer till Markdown genom att dra och släppa — ingen terminal eller Python-installation behövs. Förbered dokument för AI på några sekunder.",
    ogDescription:
      "Konvertera PDF-, Word-, Excel- och PowerPoint-filer till Markdown genom att dra och släppa. Ett menyradsverktyg för macOS — ingen terminal eller Python-installation behövs.",
    twitterDescription:
      "Dra och släpp för att konvertera filer till Markdown. Ett verktyg för macOS som inte behöver någon terminal.",
    locale: "sv_SE",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown-konverterare",
      "PDF till Markdown",
      "Word till Markdown",
      "macOS",
      "AI-förbehandling",
    ],
    websiteDescription:
      "MarkItDown-GUI är en app för macOS som konverterar PDF-, Word-, Excel- och PowerPoint-filer till Markdown genom att dra och släppa.",
    appDescription:
      "Ett grafiskt gränssnitt för macOS för Microsofts MarkItDown med öppen källkod, som inte behöver någon terminal eller Python-installation. Dra och släpp en fil för att konvertera den till Markdown, förhandsgranska resultatet och kopiera det med ett klick.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  uk: {
    path: "/uk",
    title: "MarkItDown-GUI｜Перетворюйте файли PDF та Office на Markdown у macOS",
    description:
      "MarkItDown-GUI — застосунок для macOS, який перетворює файли PDF, Word, Excel і PowerPoint на Markdown перетягуванням: без термінала й налаштування Python. Підготуйте документи для ШІ за лічені секунди.",
    ogDescription:
      "Перетворюйте файли PDF, Word, Excel і PowerPoint на Markdown перетягуванням. Утиліта в рядку меню macOS — без термінала й налаштування Python.",
    twitterDescription:
      "Перетягніть і відпустіть, щоб перетворити файли на Markdown. Утиліта для macOS, якій не потрібен термінал.",
    locale: "uk_UA",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "конвертер Markdown",
      "PDF у Markdown",
      "Word у Markdown",
      "macOS",
      "підготовка для ШІ",
    ],
    websiteDescription:
      "MarkItDown-GUI — застосунок для macOS, який перетворює файли PDF, Word, Excel і PowerPoint на Markdown перетягуванням.",
    appDescription:
      "Графічний інтерфейс для macOS до MarkItDown від Microsoft з відкритим кодом, якому не потрібні термінал чи налаштування Python. Перетягніть файл, щоб перетворити його на Markdown, перегляньте результат і скопіюйте його в один клік.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  cs: {
    path: "/cs",
    title: "MarkItDown-GUI｜Převádějte soubory PDF a Office do Markdownu v macOS",
    description:
      "MarkItDown-GUI je aplikace pro macOS, která přetáhnutím převádí soubory PDF, Word, Excel a PowerPoint do Markdownu — bez terminálu a nastavování Pythonu. Připravte dokumenty pro AI během několika sekund.",
    ogDescription:
      "Převádějte soubory PDF, Word, Excel a PowerPoint do Markdownu přetáhnutím. Utilita v liště nabídek macOS — bez terminálu a nastavování Pythonu.",
    twitterDescription:
      "Přetáhněte a pusťte, abyste převedli soubory do Markdownu. Utilita pro macOS, která nepotřebuje terminál.",
    locale: "cs_CZ",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "převodník Markdownu",
      "PDF do Markdownu",
      "Word do Markdownu",
      "macOS",
      "příprava pro AI",
    ],
    websiteDescription:
      "MarkItDown-GUI je aplikace pro macOS, která přetáhnutím převádí soubory PDF, Word, Excel a PowerPoint do Markdownu.",
    appDescription:
      "Grafické rozhraní pro macOS k open-source nástroji MarkItDown od Microsoftu, které nepotřebuje terminál ani nastavování Pythonu. Přetáhněte soubor, abyste ho převedli do Markdownu, zkontrolujte výsledek a zkopírujte ho jedním kliknutím.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  da: {
    path: "/da",
    title: "MarkItDown-GUI｜Konvertér PDF- og Office-filer til Markdown på macOS",
    description:
      "MarkItDown-GUI er en app til macOS, der konverterer PDF-, Word-, Excel- og PowerPoint-filer til Markdown ved at trække og slippe — ingen terminal eller Python-opsætning nødvendig. Forbered dokumenter til AI på få sekunder.",
    ogDescription:
      "Konvertér PDF-, Word-, Excel- og PowerPoint-filer til Markdown ved at trække og slippe. Et værktøj i menulinjen på macOS — ingen terminal eller Python-opsætning nødvendig.",
    twitterDescription:
      "Træk og slip for at konvertere filer til Markdown. Et værktøj til macOS, der ikke har brug for en terminal.",
    locale: "da_DK",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown-konverter",
      "PDF til Markdown",
      "Word til Markdown",
      "macOS",
      "AI-forbehandling",
    ],
    websiteDescription:
      "MarkItDown-GUI er en app til macOS, der konverterer PDF-, Word-, Excel- og PowerPoint-filer til Markdown ved at trække og slippe.",
    appDescription:
      "En grafisk brugerflade til macOS til Microsofts open source-værktøj MarkItDown, som ikke kræver terminal eller Python-opsætning. Træk og slip en fil for at konvertere den til Markdown, se resultatet i forhåndsvisningen, og kopiér det med ét klik.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  fi: {
    path: "/fi",
    title: "MarkItDown-GUI｜Muunna PDF- ja Office-tiedostot Markdowniksi macOS:llä",
    description:
      "MarkItDown-GUI on macOS-sovellus, joka muuntaa PDF-, Word-, Excel- ja PowerPoint-tiedostot Markdowniksi vetämällä ja pudottamalla — ei päätettä tai Pythonin käyttöönottoa. Valmistele asiakirjat tekoälylle muutamassa sekunnissa.",
    ogDescription:
      "Muunna PDF-, Word-, Excel- ja PowerPoint-tiedostot Markdowniksi vetämällä ja pudottamalla. Valikkopalkkityökalu macOS:lle — ei päätettä tai Pythonin käyttöönottoa.",
    twitterDescription:
      "Vedä ja pudota muuntaaksesi tiedostot Markdowniksi. macOS-apuohjelma, joka ei tarvitse päätettä.",
    locale: "fi_FI",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown-muunnin",
      "PDF Markdowniksi",
      "Word Markdowniksi",
      "macOS",
      "tekoälyn esikäsittely",
    ],
    websiteDescription:
      "MarkItDown-GUI on macOS-sovellus, joka muuntaa PDF-, Word-, Excel- ja PowerPoint-tiedostot Markdowniksi vetämällä ja pudottamalla.",
    appDescription:
      "Graafinen käyttöliittymä macOS:lle Microsoftin avoimen lähdekoodin MarkItDowniin, joka ei vaadi päätettä tai Pythonin käyttöönottoa. Vedä ja pudota tiedosto muuntaaksesi sen Markdowniksi, katso tulos esikatselussa ja kopioi se yhdellä napsautuksella.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  no: {
    path: "/no",
    title: "MarkItDown-GUI｜Konverter PDF- og Office-filer til Markdown på macOS",
    description:
      "MarkItDown-GUI er en app for macOS som konverterer PDF-, Word-, Excel- og PowerPoint-filer til Markdown ved å dra og slippe — ingen terminal eller Python-oppsett nødvendig. Forbered dokumenter for AI på få sekunder.",
    ogDescription:
      "Konverter PDF-, Word-, Excel- og PowerPoint-filer til Markdown ved å dra og slippe. Et verktøy i menylinjen på macOS — ingen terminal eller Python-oppsett nødvendig.",
    twitterDescription:
      "Dra og slipp for å konvertere filer til Markdown. Et verktøy for macOS som ikke trenger terminal.",
    locale: "nb_NO",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown-konverter",
      "PDF til Markdown",
      "Word til Markdown",
      "macOS",
      "AI-forbehandling",
    ],
    websiteDescription:
      "MarkItDown-GUI er en app for macOS som konverterer PDF-, Word-, Excel- og PowerPoint-filer til Markdown ved å dra og slippe.",
    appDescription:
      "Et grafisk brukergrensesnitt for macOS til Microsofts MarkItDown med åpen kildekode, som ikke krever terminal eller Python-oppsett. Dra og slipp en fil for å konvertere den til Markdown, se resultatet i forhåndsvisningen, og kopier det med ett klikk.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  hu: {
    path: "/hu",
    title: "MarkItDown-GUI｜PDF- és Office-fájlok átalakítása Markdownná macOS-en",
    description:
      "A MarkItDown-GUI macOS-alkalmazás, amely húzással és ejtéssel PDF-, Word-, Excel- és PowerPoint-fájlokat alakít Markdownná — terminál vagy Python-beállítás nélkül. Készítsd elő a dokumentumokat az MI-hez másodpercek alatt.",
    ogDescription:
      "Alakíts PDF-, Word-, Excel- és PowerPoint-fájlokat Markdownná húzással és ejtéssel. Menüsávos segédprogram macOS-re — terminál vagy Python-beállítás nélkül.",
    twitterDescription:
      "Húzd és ejtsd a fájlokat a Markdownná alakításhoz. macOS segédprogram, amelyhez nem kell terminál.",
    locale: "hu_HU",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown-átalakító",
      "PDF Markdownná",
      "Word Markdownná",
      "macOS",
      "MI-előfeldolgozás",
    ],
    websiteDescription:
      "A MarkItDown-GUI macOS-alkalmazás, amely húzással és ejtéssel PDF-, Word-, Excel- és PowerPoint-fájlokat alakít Markdownná.",
    appDescription:
      "Grafikus felület macOS-re a Microsoft nyílt forráskódú MarkItDownjához, amelyhez nem kell terminál vagy Python-beállítás. Húzz és ejts egy fájlt a Markdownná alakításhoz, nézd meg az eredményt az előnézetben, és másold egy kattintással.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  ro: {
    path: "/ro",
    title: "MarkItDown-GUI｜Convertește fișiere PDF și Office în Markdown pe macOS",
    description:
      "MarkItDown-GUI este o aplicație pentru macOS care convertește fișiere PDF, Word, Excel și PowerPoint în Markdown prin tragere și plasare — fără terminal sau configurare Python. Pregătește documentele pentru inteligența artificială în câteva secunde.",
    ogDescription:
      "Convertește fișiere PDF, Word, Excel și PowerPoint în Markdown prin tragere și plasare. Un utilitar din bara de meniu macOS — fără terminal sau configurare Python.",
    twitterDescription:
      "Trage și plasează pentru a converti fișiere în Markdown. Un utilitar pentru macOS care nu are nevoie de terminal.",
    locale: "ro_RO",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "convertor Markdown",
      "PDF în Markdown",
      "Word în Markdown",
      "macOS",
      "preprocesare pentru inteligența artificială",
    ],
    websiteDescription:
      "MarkItDown-GUI este o aplicație pentru macOS care convertește fișiere PDF, Word, Excel și PowerPoint în Markdown prin tragere și plasare.",
    appDescription:
      "O interfață grafică pentru macOS pentru MarkItDown, instrumentul open source de la Microsoft, care nu are nevoie de terminal sau configurare Python. Trage și plasează un fișier pentru a-l converti în Markdown, previzualizează rezultatul și copiază-l cu un clic.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  sk: {
    path: "/sk",
    title: "MarkItDown-GUI｜Prevádza súbory PDF a Office do Markdownu na macOS",
    description:
      "MarkItDown-GUI je aplikácia pre macOS, ktorá pretiahnutím prevádza súbory PDF, Word, Excel a PowerPoint do Markdownu — bez terminálu a nastavovania Pythonu. Pripravte dokumenty pre AI v priebehu niekoľkých sekúnd.",
    ogDescription:
      "Prevádza súbory PDF, Word, Excel a PowerPoint do Markdownu pretiahnutím. Utilita v paneli ponúk macOS — bez terminálu a nastavovania Pythonu.",
    twitterDescription:
      "Pretiahnite a pustite, aby ste previedli súbory do Markdownu. Utilita pre macOS, ktorá nepotrebuje terminál.",
    locale: "sk_SK",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "prevodník Markdownu",
      "PDF do Markdownu",
      "Word do Markdownu",
      "macOS",
      "príprava pre AI",
    ],
    websiteDescription:
      "MarkItDown-GUI je aplikácia pre macOS, ktorá pretiahnutím prevádza súbory PDF, Word, Excel a PowerPoint do Markdownu.",
    appDescription:
      "Grafické rozhranie pre macOS k open-source nástroju MarkItDown od Microsoftu, ktoré nepotrebuje terminál ani nastavovanie Pythonu. Pretiahnite súbor, aby ste ho previedli do Markdownu, skontrolujte výsledok a skopírujte ho jedným kliknutím.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  bg: {
    path: "/bg",
    title: "MarkItDown-GUI｜Преобразува файлове PDF и Office в Markdown на macOS",
    description:
      "MarkItDown-GUI е приложение за macOS, което чрез плъзгане и пускане преобразува файлове PDF, Word, Excel и PowerPoint в Markdown — без терминал и настройка на Python. Подгответе документи за AI за секунди.",
    ogDescription:
      "Преобразува файлове PDF, Word, Excel и PowerPoint в Markdown чрез плъзгане и пускане. Помощна програма в лентата с менюта на macOS — без терминал и настройка на Python.",
    twitterDescription:
      "Плъзнете и пуснете, за да преобразувате файлове в Markdown. Помощна програма за macOS, която не се нуждае от терминал.",
    locale: "bg_BG",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "конвертор за Markdown",
      "PDF в Markdown",
      "Word в Markdown",
      "macOS",
      "подготовка за AI",
    ],
    websiteDescription:
      "MarkItDown-GUI е приложение за macOS, което чрез плъзгане и пускане преобразува файлове PDF, Word, Excel и PowerPoint в Markdown.",
    appDescription:
      "Графичен интерфейс за macOS за MarkItDown, инструмента с отворен код от Microsoft, който не се нуждае от терминал или настройка на Python. Плъзнете и пуснете файл, за да го преобразувате в Markdown, проверете резултата и го копирайте с едно щракване.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  hr: {
    path: "/hr",
    title: "MarkItDown-GUI｜Pretvara datoteke PDF i Office u Markdown na macOS-u",
    description:
      "MarkItDown-GUI je aplikacija za macOS koja povlačenjem i ispuštanjem pretvara datoteke PDF, Word, Excel i PowerPoint u Markdown — bez terminala i postavljanja Pythona. Pripremite dokumente za AI u nekoliko sekundi.",
    ogDescription:
      "Pretvara datoteke PDF, Word, Excel i PowerPoint u Markdown povlačenjem i ispuštanjem. Uslužni program u traci izbornika macOS-a — bez terminala i postavljanja Pythona.",
    twitterDescription:
      "Povucite i ispustite da biste pretvorili datoteke u Markdown. Uslužni program za macOS kojem terminal ne treba.",
    locale: "hr_HR",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "pretvarač u Markdown",
      "PDF u Markdown",
      "Word u Markdown",
      "macOS",
      "priprema za AI",
    ],
    websiteDescription:
      "MarkItDown-GUI je aplikacija za macOS koja povlačenjem i ispuštanjem pretvara datoteke PDF, Word, Excel i PowerPoint u Markdown.",
    appDescription:
      "Grafičko sučelje za macOS za MarkItDown, Microsoftov alat otvorenog koda, kojem ne trebaju terminal ni postavljanje Pythona. Povucite i ispustite datoteku da biste je pretvorili u Markdown, provjerite rezultat i kopirajte ga jednim klikom.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  sl: {
    path: "/sl",
    title: "MarkItDown-GUI｜Pretvarja datoteke PDF in Office v Markdown v sistemu macOS",
    description:
      "MarkItDown-GUI je aplikacija za macOS, ki s povleci in spusti pretvarja datoteke PDF, Word, Excel in PowerPoint v Markdown — brez terminala in nameščanja Pythona. Dokumente za AI pripravite v nekaj sekundah.",
    ogDescription:
      "Pretvarja datoteke PDF, Word, Excel in PowerPoint v Markdown s povleci in spusti. Pripomoček v menijski vrstici macOS — brez terminala in nameščanja Pythona.",
    twitterDescription:
      "Povlecite in spustite, da datoteke pretvorite v Markdown. Pripomoček za macOS, ki ne potrebuje terminala.",
    locale: "sl_SI",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "pretvornik v Markdown",
      "PDF v Markdown",
      "Word v Markdown",
      "macOS",
      "priprava za AI",
    ],
    websiteDescription:
      "MarkItDown-GUI je aplikacija za macOS, ki s povleci in spusti pretvarja datoteke PDF, Word, Excel in PowerPoint v Markdown.",
    appDescription:
      "Grafični vmesnik za macOS za MarkItDown, Microsoftovo odprtokodno orodje, ki ne potrebuje terminala ali nameščanja Pythona. Datoteko povlecite in spustite, da jo pretvorite v Markdown, rezultat preverite in ga kopirajte z enim klikom.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  lt: {
    path: "/lt",
    title: "MarkItDown-GUI｜PDF ir Office failų konvertavimas į Markdown sistemoje macOS",
    description:
      "MarkItDown-GUI yra macOS programa, vilkimu ir numetimu konvertuojanti PDF, Word, Excel ir PowerPoint failus į Markdown – be terminalo ir Python diegimo. Dokumentus DI paruoškite per kelias sekundes.",
    ogDescription:
      "PDF, Word, Excel ir PowerPoint failus vilkimu ir numetimu konvertuokite į Markdown. macOS meniu juostos įrankis – be terminalo ir Python diegimo.",
    twitterDescription:
      "Vilkite ir numeskite, kad failus konvertuotumėte į Markdown. macOS įrankis, kuriam nereikia terminalo.",
    locale: "lt_LT",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown konvertavimas",
      "PDF į Markdown",
      "Word į Markdown",
      "macOS",
      "paruošimas DI",
    ],
    websiteDescription:
      "MarkItDown-GUI yra macOS programa, vilkimu ir numetimu konvertuojanti PDF, Word, Excel ir PowerPoint failus į Markdown.",
    appDescription:
      "macOS grafinė sąsaja „Microsoft“ atvirojo kodo įrankiui „MarkItDown“, kuriai nereikia terminalo ar Python diegimo. Failą nuvilkite ir numeskite, kad jį konvertuotumėte į Markdown, peržiūrėkite rezultatą ir nukopijuokite vienu spustelėjimu.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  lv: {
    path: "/lv",
    title: "MarkItDown-GUI｜PDF un Office failu pārveidošana Markdown formātā operētājsistēmā macOS",
    description:
      "MarkItDown-GUI ir macOS lietotne, kas ar vilkšanu un nomešanu pārveido PDF, Word, Excel un PowerPoint failus Markdown formātā — bez termināļa un Python iestatīšanas. Sagatavojiet dokumentus MI dažu sekunžu laikā.",
    ogDescription:
      "Pārveidojiet PDF, Word, Excel un PowerPoint failus Markdown formātā ar vilkšanu un nomešanu. macOS izvēlnes joslas rīks — bez termināļa un Python iestatīšanas.",
    twitterDescription:
      "Velciet un nometiet, lai failus pārveidotu Markdown formātā. macOS rīks, kuram nav vajadzīgs termināls.",
    locale: "lv_LV",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown pārveidošana",
      "PDF uz Markdown",
      "Word uz Markdown",
      "macOS",
      "sagatavošana MI",
    ],
    websiteDescription:
      "MarkItDown-GUI ir macOS lietotne, kas ar vilkšanu un nomešanu pārveido PDF, Word, Excel un PowerPoint failus Markdown formātā.",
    appDescription:
      "macOS grafiskais interfeiss Microsoft atvērtā koda rīkam MarkItDown, kuram nav vajadzīgs termināls vai Python iestatīšana. Velciet un nometiet failu, lai to pārveidotu Markdown formātā, apskatiet rezultātu priekšskatījumā un nokopējiet ar vienu klikšķi.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  et: {
    path: "/et",
    title: "MarkItDown-GUI｜PDF- ja Office’i failide teisendamine Markdowni vormingusse macOS-is",
    description:
      "MarkItDown-GUI on macOS rakendus, mis teisendab lohistamise ja kukutamisega PDF-, Wordi, Exceli ja PowerPointi failid Markdowni vormingusse — ilma terminali ja Pythoni seadistamiseta. Valmistage dokumendid tehisintellektile ette mõne sekundiga.",
    ogDescription:
      "Teisendage PDF-, Wordi, Exceli ja PowerPointi failid lohistamise ja kukutamisega Markdowni vormingusse. macOS menüüriba tööriist — ilma terminali ja Pythoni seadistamiseta.",
    twitterDescription:
      "Lohistage ja kukutage, et teisendada failid Markdowni vormingusse. macOS tööriist, mis ei vaja terminali.",
    locale: "et_EE",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdowni teisendamine",
      "PDF Markdowni",
      "Word Markdowni",
      "macOS",
      "ettevalmistamine tehisintellektile",
    ],
    websiteDescription:
      "MarkItDown-GUI on macOS rakendus, mis teisendab lohistamise ja kukutamisega PDF-, Wordi, Exceli ja PowerPointi failid Markdowni vormingusse.",
    appDescription:
      "macOS graafiline liides Microsofti avatud lähtekoodiga tööriistale MarkItDown, mis ei vaja terminali ega Pythoni seadistamist. Lohistage ja kukutage fail, et see Markdowni vormingusse teisendada, vaadake tulemust eelvaates ja kopeerige ühe klõpsuga.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  el: {
    path: "/el",
    title: "MarkItDown-GUI｜Μετατρέψτε αρχεία PDF και Office σε Markdown στο macOS",
    description:
      "Το MarkItDown-GUI είναι μια εφαρμογή macOS που μετατρέπει αρχεία PDF, Word, Excel και PowerPoint σε Markdown με σύρσιμο και απόθεση — χωρίς τερματικό ή ρύθμιση Python. Ιδανική για την προετοιμασία εγγράφων πριν τα δώσετε στην τεχνητή νοημοσύνη.",
    ogDescription:
      "Μετατρέψτε αρχεία PDF, Word, Excel και PowerPoint σε Markdown με σύρσιμο και απόθεση. Ένα βοηθητικό πρόγραμμα στη γραμμή μενού του macOS — χωρίς τερματικό ή ρύθμιση Python.",
    twitterDescription:
      "Σύρετε και αποθέστε για να μετατρέψετε αρχεία σε Markdown. Ένα βοηθητικό πρόγραμμα για macOS που δεν χρειάζεται τερματικό.",
    locale: "el_GR",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "μετατροπή σε Markdown",
      "PDF σε Markdown",
      "Word σε Markdown",
      "macOS",
      "προεπεξεργασία για τεχνητή νοημοσύνη",
    ],
    websiteDescription:
      "Το MarkItDown-GUI είναι μια εφαρμογή macOS που μετατρέπει αρχεία PDF, Word, Excel και PowerPoint σε Markdown με σύρσιμο και απόθεση.",
    appDescription:
      "Γραφική διεπαφή macOS για το MarkItDown, το εργαλείο ανοιχτού κώδικα της Microsoft, που δεν χρειάζεται τερματικό ή ρύθμιση Python. Σύρετε και αποθέστε ένα αρχείο για να το μετατρέψετε σε Markdown, δείτε το αποτέλεσμα σε προεπισκόπηση και αντιγράψτε το με ένα κλικ.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  he: {
    path: "/he",
    title: "MarkItDown-GUI｜המרת קבצי PDF ו-Office ל-Markdown ב-macOS",
    description:
      "MarkItDown-GUI היא אפליקציית macOS שממירה קבצי PDF, Word, Excel ו-PowerPoint ל-Markdown בגרירה ושחרור — בלי טרמינל ובלי הגדרת Python. אידיאלית להכנת מסמכים לפני מסירתם לכלי בינה מלאכותית.",
    ogDescription:
      "המירו קבצי PDF, Word, Excel ו-PowerPoint ל-Markdown בגרירה ושחרור. כלי בשורת התפריטים של macOS — בלי טרמינל ובלי הגדרת Python.",
    twitterDescription:
      "גררו ושחררו כדי להמיר קבצים ל-Markdown. כלי ל-macOS שאינו זקוק לטרמינל.",
    locale: "he_IL",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "המרה ל-Markdown",
      "PDF ל-Markdown",
      "Word ל-Markdown",
      "macOS",
      "עיבוד מקדים לבינה מלאכותית",
    ],
    websiteDescription:
      "MarkItDown-GUI היא אפליקציית macOS שממירה קבצי PDF, Word, Excel ו-PowerPoint ל-Markdown בגרירה ושחרור.",
    appDescription:
      "ממשק גרפי ל-macOS עבור MarkItDown, הכלי בקוד פתוח של Microsoft, שאינו זקוק לטרמינל או להגדרת Python. גררו ושחררו קובץ כדי להמיר אותו ל-Markdown, צפו בתוצאה בתצוגה מקדימה והעתיקו בלחיצה אחת.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  fa: {
    path: "/fa",
    title: "MarkItDown-GUI｜تبدیل فایل‌های PDF و Office به Markdown در macOS",
    description:
      "MarkItDown-GUI برنامه‌ای برای macOS است که فایل‌های PDF، Word، Excel و PowerPoint را با کشیدن و رها کردن به Markdown تبدیل می‌کند — بدون ترمینال یا آماده‌سازی Python. برای آماده‌سازی اسناد پیش از سپردن آن‌ها به ابزارهای هوش مصنوعی ایده‌آل است.",
    ogDescription:
      "فایل‌های PDF، Word، Excel و PowerPoint را با کشیدن و رها کردن به Markdown تبدیل کنید. ابزاری در نوار منوی macOS — بدون ترمینال یا آماده‌سازی Python.",
    twitterDescription:
      "بکشید و رها کنید تا فایل‌ها را به Markdown تبدیل کنید. ابزاری برای macOS که به ترمینال نیاز ندارد.",
    locale: "fa_IR",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "تبدیل به Markdown",
      "PDF به Markdown",
      "Word به Markdown",
      "macOS",
      "پیش‌پردازش برای هوش مصنوعی",
    ],
    websiteDescription:
      "MarkItDown-GUI برنامه‌ای برای macOS است که فایل‌های PDF، Word، Excel و PowerPoint را با کشیدن و رها کردن به Markdown تبدیل می‌کند.",
    appDescription:
      "رابط گرافیکی macOS برای MarkItDown، ابزار متن‌باز Microsoft، که به ترمینال یا آماده‌سازی Python نیاز ندارد. فایل را بکشید و رها کنید تا به Markdown تبدیل شود، نتیجه را در پیش‌نمایش ببینید و با یک کلیک کپی کنید.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  ur: {
    path: "/ur",
    title: "MarkItDown-GUI｜macOS پر PDF اور Office فائلوں کو Markdown میں تبدیل کریں",
    description:
      "MarkItDown-GUI macOS کی ایک ایپ ہے جو PDF، Word، Excel اور PowerPoint فائلوں کو ڈریگ اور ڈراپ سے Markdown میں تبدیل کرتی ہے — ٹرمینل یا Python کی تیاری کی ضرورت نہیں۔ دستاویزات کو AI ٹولز کے حوالے کرنے سے پہلے تیار کرنے کے لیے بہترین ہے۔",
    ogDescription:
      "PDF، Word، Excel اور PowerPoint فائلوں کو ڈریگ اور ڈراپ سے Markdown میں تبدیل کریں۔ macOS کے مینو بار کی یوٹیلیٹی — ٹرمینل یا Python کی تیاری کی ضرورت نہیں۔",
    twitterDescription:
      "فائلوں کو Markdown میں تبدیل کرنے کے لیے ڈریگ اور ڈراپ کریں۔ macOS کی یوٹیلیٹی جسے ٹرمینل کی ضرورت نہیں۔",
    locale: "ur_PK",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown میں تبدیلی",
      "PDF سے Markdown",
      "Word سے Markdown",
      "macOS",
      "AI کے لیے پیشگی تیاری",
    ],
    websiteDescription:
      "MarkItDown-GUI macOS کی ایک ایپ ہے جو PDF، Word، Excel اور PowerPoint فائلوں کو ڈریگ اور ڈراپ سے Markdown میں تبدیل کرتی ہے۔",
    appDescription:
      "Microsoft کے اوپن سورس MarkItDown کے لیے macOS کا گرافیکل انٹرفیس، جسے ٹرمینل یا Python کی تیاری کی ضرورت نہیں۔ فائل کو ڈریگ اور ڈراپ کر کے Markdown میں تبدیل کریں، نتیجے کا پیش منظر دیکھیں، اور ایک کلک سے کاپی کریں۔",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  bn: {
    path: "/bn",
    title: "MarkItDown-GUI｜macOS-এ PDF ও Office ফাইল Markdown-এ রূপান্তর করুন",
    description:
      "MarkItDown-GUI হলো macOS-এর একটি অ্যাপ, যা PDF, Word, Excel ও PowerPoint ফাইলকে ড্র্যাগ অ্যান্ড ড্রপে Markdown-এ রূপান্তর করে — টার্মিনাল বা Python সেট আপের দরকার নেই। AI টুলকে দেওয়ার আগে নথি প্রস্তুত করার জন্য আদর্শ।",
    ogDescription:
      "PDF, Word, Excel ও PowerPoint ফাইলকে ড্র্যাগ অ্যান্ড ড্রপে Markdown-এ রূপান্তর করুন। macOS মেনু বারের ইউটিলিটি — টার্মিনাল বা Python সেট আপের দরকার নেই।",
    twitterDescription:
      "ফাইলকে Markdown-এ রূপান্তর করতে ড্র্যাগ অ্যান্ড ড্রপ করুন। macOS ইউটিলিটি, যার টার্মিনালের দরকার নেই।",
    locale: "bn_BD",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown রূপান্তর",
      "PDF থেকে Markdown",
      "Word থেকে Markdown",
      "macOS",
      "AI-এর জন্য প্রস্তুতি",
    ],
    websiteDescription:
      "MarkItDown-GUI হলো macOS-এর একটি অ্যাপ, যা PDF, Word, Excel ও PowerPoint ফাইলকে ড্র্যাগ অ্যান্ড ড্রপে Markdown-এ রূপান্তর করে।",
    appDescription:
      "Microsoft-এর ওপেন-সোর্স MarkItDown-এর জন্য macOS গ্রাফিক্যাল ইন্টারফেস, যার টার্মিনাল বা Python সেট আপের দরকার নেই। ফাইল ড্র্যাগ অ্যান্ড ড্রপ করে Markdown-এ রূপান্তর করুন, ফলাফলের প্রিভিউ দেখুন, আর এক ক্লিকে কপি করুন।",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  ta: {
    path: "/ta",
    title: "MarkItDown-GUI｜macOS-இல் PDF மற்றும் Office கோப்புகளை Markdown ஆக மாற்றவும்",
    description:
      "MarkItDown-GUI என்பது PDF, Word, Excel, PowerPoint கோப்புகளை இழுத்து விடுவதன் மூலம் Markdown ஆக மாற்றும் macOS ஆப் — டெர்மினல் அல்லது Python அமைப்பு தேவையில்லை. AI கருவிகளுக்குக் கொடுப்பதற்கு முன் ஆவணங்களைத் தயாரிப்பதற்கு ஏற்றது.",
    ogDescription:
      "PDF, Word, Excel, PowerPoint கோப்புகளை இழுத்து விடுவதன் மூலம் Markdown ஆக மாற்றவும். macOS மெனு பட்டி பயன்பாடு — டெர்மினல் அல்லது Python அமைப்பு தேவையில்லை.",
    twitterDescription:
      "கோப்புகளை Markdown ஆக மாற்ற இழுத்து விடுங்கள். டெர்மினல் தேவையில்லாத macOS பயன்பாடு.",
    locale: "ta_IN",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown மாற்றம்",
      "PDF-இலிருந்து Markdown",
      "Word-இலிருந்து Markdown",
      "macOS",
      "AI தயாரிப்பு",
    ],
    websiteDescription:
      "MarkItDown-GUI என்பது PDF, Word, Excel, PowerPoint கோப்புகளை இழுத்து விடுவதன் மூலம் Markdown ஆக மாற்றும் macOS ஆப்.",
    appDescription:
      "Microsoft-இன் திறந்த மூல MarkItDown-க்கான macOS வரைகலை இடைமுகம், டெர்மினல் அல்லது Python அமைப்பு தேவையில்லை. கோப்பை இழுத்து விட்டு Markdown ஆக மாற்றுங்கள், முடிவை முன்னோட்டத்தில் பாருங்கள், ஒரு கிளிக்கில் நகலெடுங்கள்.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  te: {
    path: "/te",
    title: "MarkItDown-GUI｜macOSలో PDF, Office ఫైళ్లను Markdown‌గా మార్చండి",
    description:
      "MarkItDown-GUI అనేది PDF, Word, Excel, PowerPoint ఫైళ్లను డ్రాగ్ చేసి డ్రాప్ చేయడం ద్వారా Markdown‌గా మార్చే macOS యాప్ — టెర్మినల్ లేదా Python సెటప్ అవసరం లేదు. AI సాధనాలకు ఇవ్వడానికి ముందు పత్రాలను సిద్ధం చేయడానికి అనుకూలం.",
    ogDescription:
      "PDF, Word, Excel, PowerPoint ఫైళ్లను డ్రాగ్ చేసి డ్రాప్ చేయడం ద్వారా Markdown‌గా మార్చండి. macOS మెనూ బార్ యుటిలిటీ — టెర్మినల్ లేదా Python సెటప్ అవసరం లేదు.",
    twitterDescription:
      "ఫైళ్లను Markdown‌గా మార్చడానికి డ్రాగ్ చేసి డ్రాప్ చేయండి. టెర్మినల్ అవసరం లేని macOS యుటిలిటీ.",
    locale: "te_IN",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown మార్పిడి",
      "PDF నుండి Markdown",
      "Word నుండి Markdown",
      "macOS",
      "AI సిద్ధత",
    ],
    websiteDescription:
      "MarkItDown-GUI అనేది PDF, Word, Excel, PowerPoint ఫైళ్లను డ్రాగ్ చేసి డ్రాప్ చేయడం ద్వారా Markdown‌గా మార్చే macOS యాప్.",
    appDescription:
      "Microsoft ఓపెన్-సోర్స్ MarkItDown కోసం macOS గ్రాఫికల్ ఇంటర్‌ఫేస్, టెర్మినల్ లేదా Python సెటప్ అవసరం లేదు. ఫైల్‌ను డ్రాగ్ చేసి డ్రాప్ చేసి Markdown‌గా మార్చండి, ఫలితాన్ని ప్రివ్యూలో చూడండి, ఒక క్లిక్‌తో కాపీ చేయండి.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  mr: {
    path: "/mr",
    title: "MarkItDown-GUI｜macOS वर PDF आणि Office फाइल्स Markdown मध्ये रूपांतरित करा",
    description:
      "MarkItDown-GUI हे PDF, Word, Excel आणि PowerPoint फाइल्स ड्रॅग करून ड्रॉप केल्याने Markdown मध्ये रूपांतरित करणारे macOS ॲप आहे — टर्मिनल किंवा Python मांडणीची गरज नाही. AI साधनांकडे देण्यापूर्वी कागदपत्रे तयार करण्यासाठी उपयुक्त.",
    ogDescription:
      "PDF, Word, Excel आणि PowerPoint फाइल्स ड्रॅग करून ड्रॉप केल्याने Markdown मध्ये रूपांतरित करा. macOS मेनू बार युटिलिटी — टर्मिनल किंवा Python मांडणीची गरज नाही.",
    twitterDescription:
      "फाइल्स Markdown मध्ये रूपांतरित करण्यासाठी ड्रॅग करून ड्रॉप करा. टर्मिनलची गरज नसलेले macOS युटिलिटी.",
    locale: "mr_IN",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown रूपांतर",
      "PDF ते Markdown",
      "Word ते Markdown",
      "macOS",
      "AI तयारी",
    ],
    websiteDescription:
      "MarkItDown-GUI हे PDF, Word, Excel आणि PowerPoint फाइल्स ड्रॅग करून ड्रॉप केल्याने Markdown मध्ये रूपांतरित करणारे macOS ॲप आहे.",
    appDescription:
      "Microsoft च्या ओपन-सोर्स MarkItDown साठी macOS ग्राफिकल इंटरफेस, टर्मिनल किंवा Python मांडणीची गरज नाही. फाइल ड्रॅग करून ड्रॉप करून Markdown मध्ये रूपांतरित करा, निकालाचे पूर्वावलोकन पाहा आणि एका क्लिकमध्ये कॉपी करा.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  gu: {
    path: "/gu",
    title: "MarkItDown-GUI｜macOS પર PDF અને Office ફાઇલોને Markdown માં ફેરવો",
    description:
      "MarkItDown-GUI એ macOS એપ છે જે PDF, Word, Excel અને PowerPoint ફાઇલોને ડ્રેગ અને ડ્રોપ કરીને Markdown માં ફેરવે છે — ટર્મિનલ કે Python સેટઅપની જરૂર નથી. AI ટૂલ્સને આપતા પહેલાં દસ્તાવેજો તૈયાર કરવા માટે ઉપયોગી.",
    ogDescription:
      "PDF, Word, Excel અને PowerPoint ફાઇલોને ડ્રેગ અને ડ્રોપ કરીને Markdown માં ફેરવો. macOS મેનુ બાર યુટિલિટી — ટર્મિનલ કે Python સેટઅપની જરૂર નથી.",
    twitterDescription:
      "ફાઇલોને Markdown માં ફેરવવા માટે ડ્રેગ અને ડ્રોપ કરો. ટર્મિનલની જરૂર વગરની macOS યુટિલિટી.",
    locale: "gu_IN",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown રૂપાંતર",
      "PDF થી Markdown",
      "Word થી Markdown",
      "macOS",
      "AI તૈયારી",
    ],
    websiteDescription:
      "MarkItDown-GUI એ macOS એપ છે જે PDF, Word, Excel અને PowerPoint ફાઇલોને ડ્રેગ અને ડ્રોપ કરીને Markdown માં ફેરવે છે.",
    appDescription:
      "Microsoft ના ઓપન-સોર્સ MarkItDown માટે macOS ગ્રાફિકલ ઇન્ટરફેસ, ટર્મિનલ કે Python સેટઅપની જરૂર વગર. ફાઇલ ડ્રેગ અને ડ્રોપ કરીને Markdown માં ફેરવો, પરિણામનું પ્રિવ્યૂ જુઓ અને એક ક્લિકમાં કૉપિ કરો.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  kn: {
    path: "/kn",
    title: "MarkItDown-GUI｜macOS ನಲ್ಲಿ PDF ಮತ್ತು Office ಫೈಲ್‌ಗಳನ್ನು Markdown ಗೆ ಪರಿವರ್ತಿಸಿ",
    description:
      "MarkItDown-GUI ಎಂಬುದು PDF, Word, Excel ಮತ್ತು PowerPoint ಫೈಲ್‌ಗಳನ್ನು ಎಳೆದು ಬಿಟ್ಟು Markdown ಗೆ ಪರಿವರ್ತಿಸುವ macOS ಆಪ್ — ಟರ್ಮಿನಲ್ ಅಥವಾ Python ಸೆಟಪ್ ಬೇಡ. AI ಟೂಲ್‌ಗಳಿಗೆ ಕೊಡುವ ಮೊದಲು ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲು ಉಪಯುಕ್ತ.",
    ogDescription:
      "PDF, Word, Excel ಮತ್ತು PowerPoint ಫೈಲ್‌ಗಳನ್ನು ಎಳೆದು ಬಿಟ್ಟು Markdown ಗೆ ಪರಿವರ್ತಿಸಿ. macOS ಮೆನು ಬಾರ್ ಯುಟಿಲಿಟಿ — ಟರ್ಮಿನಲ್ ಅಥವಾ Python ಸೆಟಪ್ ಬೇಡ.",
    twitterDescription:
      "ಫೈಲ್‌ಗಳನ್ನು Markdown ಗೆ ಪರಿವರ್ತಿಸಲು ಎಳೆದು ಬಿಡಿ. ಟರ್ಮಿನಲ್ ಬೇಡದ macOS ಯುಟಿಲಿಟಿ.",
    locale: "kn_IN",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown ಪರಿವರ್ತನೆ",
      "PDF ನಿಂದ Markdown",
      "Word ನಿಂದ Markdown",
      "macOS",
      "AI ಸಿದ್ಧತೆ",
    ],
    websiteDescription:
      "MarkItDown-GUI ಎಂಬುದು PDF, Word, Excel ಮತ್ತು PowerPoint ಫೈಲ್‌ಗಳನ್ನು ಎಳೆದು ಬಿಟ್ಟು Markdown ಗೆ ಪರಿವರ್ತಿಸುವ macOS ಆಪ್.",
    appDescription:
      "Microsoft ನ ಓಪನ್-ಸೋರ್ಸ್ MarkItDown ಗಾಗಿ macOS ಗ್ರಾಫಿಕಲ್ ಇಂಟರ್‌ಫೇಸ್, ಟರ್ಮಿನಲ್ ಅಥವಾ Python ಸೆಟಪ್ ಬೇಡ. ಫೈಲ್ ಅನ್ನು ಎಳೆದು ಬಿಟ್ಟು Markdown ಗೆ ಪರಿವರ್ತಿಸಿ, ಫಲಿತಾಂಶವನ್ನು ಪೂರ್ವವೀಕ್ಷಿಸಿ ಮತ್ತು ಒಂದು ಕ್ಲಿಕ್‌ನಲ್ಲಿ ನಕಲಿಸಿ.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  ml: {
    path: "/ml",
    title: "MarkItDown-GUI｜macOS-ൽ PDF, Office ഫയലുകൾ Markdown ആക്കി മാറ്റുക",
    description:
      "MarkItDown-GUI എന്നത് PDF, Word, Excel, PowerPoint ഫയലുകൾ വലിച്ചിട്ട് Markdown ആക്കി മാറ്റുന്ന macOS ആപ്പാണ് — ടെർമിനലോ Python സജ്ജീകരണമോ ആവശ്യമില്ല. AI ടൂളുകൾക്ക് നൽകുന്നതിന് മുമ്പ് രേഖകൾ തയ്യാറാക്കാൻ ഉപയോഗപ്രദം.",
    ogDescription:
      "PDF, Word, Excel, PowerPoint ഫയലുകൾ വലിച്ചിട്ട് Markdown ആക്കി മാറ്റുക. macOS മെനു ബാർ യൂട്ടിലിറ്റി — ടെർമിനലോ Python സജ്ജീകരണമോ ആവശ്യമില്ല.",
    twitterDescription:
      "ഫയലുകൾ Markdown ആക്കാൻ വലിച്ചിടുക. ടെർമിനൽ ആവശ്യമില്ലാത്ത macOS യൂട്ടിലിറ്റി.",
    locale: "ml_IN",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "pa_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown പരിവർത്തനം",
      "PDF-ൽ നിന്ന് Markdown",
      "Word-ൽ നിന്ന് Markdown",
      "macOS",
      "AI തയ്യാറെടുപ്പ്",
    ],
    websiteDescription:
      "MarkItDown-GUI എന്നത് PDF, Word, Excel, PowerPoint ഫയലുകൾ വലിച്ചിട്ട് Markdown ആക്കി മാറ്റുന്ന macOS ആപ്പാണ്.",
    appDescription:
      "ടെർമിനലോ Python സജ്ജീകരണമോ ഇല്ലാതെ Microsoft-ന്റെ ഓപ്പൺ സോഴ്‌സ് MarkItDown ഉപയോഗിക്കാനുള്ള macOS ഗ്രാഫിക്കൽ ഇന്റർഫേസ്. ഫയൽ വലിച്ചിട്ട് Markdown ആക്കുക, ഫലം പ്രിവ്യൂ ചെയ്യുക, ഒരു ക്ലിക്കിൽ പകർത്തുക.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  pa: {
    path: "/pa",
    title: "MarkItDown-GUI｜macOS ਉੱਤੇ PDF ਅਤੇ Office ਫਾਈਲਾਂ ਨੂੰ Markdown ਵਿੱਚ ਬਦਲੋ",
    description:
      "MarkItDown-GUI ਇੱਕ macOS ਐਪ ਹੈ ਜੋ PDF, Word, Excel ਅਤੇ PowerPoint ਫਾਈਲਾਂ ਨੂੰ ਡਰੈਗ ਅਤੇ ਡਰਾਪ ਨਾਲ Markdown ਵਿੱਚ ਬਦਲਦੀ ਹੈ — ਟਰਮੀਨਲ ਜਾਂ Python ਸੈੱਟਅੱਪ ਦੀ ਲੋੜ ਨਹੀਂ। AI ਟੂਲਾਂ ਨੂੰ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਦਸਤਾਵੇਜ਼ ਤਿਆਰ ਕਰਨ ਲਈ ਸੁਵਿਧਾਜਨਕ।",
    ogDescription:
      "PDF, Word, Excel ਅਤੇ PowerPoint ਫਾਈਲਾਂ ਨੂੰ ਡਰੈਗ ਅਤੇ ਡਰਾਪ ਨਾਲ Markdown ਵਿੱਚ ਬਦਲੋ। ਇੱਕ macOS ਮੀਨੂ ਬਾਰ ਯੂਟਿਲਿਟੀ — ਟਰਮੀਨਲ ਜਾਂ Python ਸੈੱਟਅੱਪ ਦੀ ਲੋੜ ਨਹੀਂ।",
    twitterDescription:
      "ਫਾਈਲਾਂ ਨੂੰ Markdown ਵਿੱਚ ਬਦਲਣ ਲਈ ਡਰੈਗ ਅਤੇ ਡਰਾਪ ਕਰੋ। ਇੱਕ macOS ਯੂਟਿਲਿਟੀ ਜਿਸ ਨੂੰ ਟਰਮੀਨਲ ਦੀ ਲੋੜ ਨਹੀਂ।",
    locale: "pa_IN",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "sw_KE", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown ਬਦਲਾਅ",
      "PDF ਤੋਂ Markdown",
      "Word ਤੋਂ Markdown",
      "macOS",
      "AI ਤਿਆਰੀ",
    ],
    websiteDescription:
      "MarkItDown-GUI ਇੱਕ macOS ਐਪ ਹੈ ਜੋ PDF, Word, Excel ਅਤੇ PowerPoint ਫਾਈਲਾਂ ਨੂੰ ਡਰੈਗ ਅਤੇ ਡਰਾਪ ਨਾਲ Markdown ਵਿੱਚ ਬਦਲਦੀ ਹੈ।",
    appDescription:
      "Microsoft ਦੇ ਓਪਨ-ਸੋਰਸ MarkItDown ਲਈ macOS ਗ੍ਰਾਫ਼ੀਕਲ ਇੰਟਰਫੇਸ, ਜਿਸ ਨੂੰ ਟਰਮੀਨਲ ਜਾਂ Python ਸੈੱਟਅੱਪ ਦੀ ਲੋੜ ਨਹੀਂ। ਫਾਈਲ ਨੂੰ ਡਰੈਗ ਅਤੇ ਡਰਾਪ ਕਰਕੇ Markdown ਵਿੱਚ ਬਦਲੋ, ਨਤੀਜੇ ਦੀ ਝਲਕ ਵੇਖੋ ਅਤੇ ਇੱਕ ਕਲਿੱਕ ਨਾਲ ਕਾਪੀ ਕਰੋ।",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  sw: {
    path: "/sw",
    title: "MarkItDown-GUI｜Badilisha Faili za PDF na Office kuwa Markdown kwenye macOS",
    description:
      "MarkItDown-GUI ni programu ya macOS inayobadilisha faili za PDF, Word, Excel na PowerPoint kuwa Markdown kwa kuburuta na kudondosha — hakuna terminal au usanidi wa Python unaohitajika. Andaa nyaraka kwa AI kwa sekunde chache.",
    ogDescription:
      "Badilisha faili za PDF, Word, Excel na PowerPoint kuwa Markdown kwa kuburuta na kudondosha. Huduma ya upau wa menyu ya macOS — hakuna terminal au usanidi wa Python unaohitajika.",
    twitterDescription:
      "Buruta na udondoshe ili kubadilisha faili kuwa Markdown. Huduma ya macOS isiyohitaji terminal.",
    locale: "sw_KE",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "fil_PH", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Kibadilishaji cha Markdown",
      "PDF kuwa Markdown",
      "Word kuwa Markdown",
      "macOS",
      "Maandalizi ya AI",
    ],
    websiteDescription:
      "MarkItDown-GUI ni programu ya macOS inayobadilisha faili za PDF, Word, Excel na PowerPoint kuwa Markdown kwa kuburuta na kudondosha.",
    appDescription:
      "Kiolesura cha picha cha macOS kwa MarkItDown ya Microsoft, ambayo ni ya chanzo huria, kisichohitaji terminal au usanidi wa Python. Buruta na udondoshe faili ili kuibadilisha kuwa Markdown, hakiki matokeo, na unakili kwa mbofyo mmoja.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  fil: {
    path: "/fil",
    title: "MarkItDown-GUI｜I-convert ang PDF at Office File sa Markdown sa macOS",
    description:
      "Ang MarkItDown-GUI ay isang macOS app na nagko-convert ng mga file na PDF, Word, Excel, at PowerPoint sa Markdown sa pamamagitan ng drag and drop — hindi kailangan ng terminal o Python setup. Ihanda ang mga dokumento para sa AI sa ilang segundo.",
    ogDescription:
      "I-convert ang mga file na PDF, Word, Excel, at PowerPoint sa Markdown sa pamamagitan ng drag and drop. Isang utility sa menu bar ng macOS — hindi kailangan ng terminal o Python setup.",
    twitterDescription:
      "I-drag and drop para i-convert ang mga file sa Markdown. Isang utility para sa macOS na hindi nangangailangan ng terminal.",
    locale: "fil_PH",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "ms_MY"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Markdown converter",
      "PDF sa Markdown",
      "Word sa Markdown",
      "macOS",
      "Paghahanda para sa AI",
    ],
    websiteDescription:
      "Ang MarkItDown-GUI ay isang macOS app na nagko-convert ng mga file na PDF, Word, Excel, at PowerPoint sa Markdown sa pamamagitan ng drag and drop.",
    appDescription:
      "Isang macOS GUI para sa open-source na MarkItDown ng Microsoft na hindi nangangailangan ng terminal o Python setup. I-drag and drop ang file para i-convert ito sa Markdown, i-preview ang resulta, at kopyahin sa isang click.",
    authorName: "Ryusei Tsukamoto",
    authorAlternateName: "塚本隆正",
  },
  ms: {
    path: "/ms",
    title: "MarkItDown-GUI｜Tukar Fail PDF dan Office kepada Markdown pada macOS",
    description:
      "MarkItDown-GUI ialah aplikasi macOS yang menukar fail PDF, Word, Excel dan PowerPoint kepada Markdown dengan seret dan lepas — tidak perlu terminal atau persediaan Python. Sediakan dokumen untuk AI dalam beberapa saat.",
    ogDescription:
      "Tukar fail PDF, Word, Excel dan PowerPoint kepada Markdown dengan seret dan lepas. Utiliti bar menu macOS — tidak perlu terminal atau persediaan Python.",
    twitterDescription:
      "Seret dan lepas untuk menukar fail kepada Markdown. Utiliti macOS yang tidak memerlukan terminal.",
    locale: "ms_MY",
    alternateLocale: ["ja_JP", "en_US", "zh_CN", "ko_KR", "hi_IN", "es_ES", "pt_BR", "de_DE", "fr_FR", "it_IT", "nl_NL", "ru_RU", "ar_AR", "id_ID", "vi_VN", "th_TH", "tr_TR", "pl_PL", "sv_SE", "uk_UA", "cs_CZ", "da_DK", "fi_FI", "nb_NO", "hu_HU", "ro_RO", "sk_SK", "bg_BG", "hr_HR", "sl_SI", "lt_LT", "lv_LV", "et_EE", "el_GR", "he_IL", "fa_IR", "ur_PK", "bn_BD", "ta_IN", "te_IN", "mr_IN", "gu_IN", "kn_IN", "ml_IN", "pa_IN", "sw_KE", "fil_PH"],
    keywords: [
      "MarkItDown",
      "MarkItDown-GUI",
      "Penukar Markdown",
      "PDF kepada Markdown",
      "Word kepada Markdown",
      "macOS",
      "Penyediaan untuk AI",
    ],
    websiteDescription:
      "MarkItDown-GUI ialah aplikasi macOS yang menukar fail PDF, Word, Excel dan PowerPoint kepada Markdown dengan seret dan lepas.",
    appDescription:
      "GUI macOS untuk MarkItDown sumber terbuka Microsoft yang tidak memerlukan terminal atau persediaan Python. Seret dan lepas fail untuk menukarnya kepada Markdown, pratonton hasilnya, dan salin dengan satu klik.",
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
        ko: "/ko",
        hi: "/hi",
        es: "/es",
        pt: "/pt",
        de: "/de",
        fr: "/fr",
        it: "/it",
        nl: "/nl",
        ru: "/ru",
        ar: "/ar",
        id: "/id",
        vi: "/vi",
        th: "/th",
        tr: "/tr",
        pl: "/pl",
        sv: "/sv",
        uk: "/uk",
        cs: "/cs",
        da: "/da",
        fi: "/fi",
        no: "/no",
        hu: "/hu",
        ro: "/ro",
        sk: "/sk",
        bg: "/bg",
        hr: "/hr",
        sl: "/sl",
        lt: "/lt",
        lv: "/lv",
        et: "/et",
        el: "/el",
        he: "/he",
        fa: "/fa",
        ur: "/ur",
        bn: "/bn",
        ta: "/ta",
        te: "/te",
        mr: "/mr",
        gu: "/gu",
        kn: "/kn",
        ml: "/ml",
        pa: "/pa",
        sw: "/sw",
        "fil-PH": "/fil",
        ms: "/ms",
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
