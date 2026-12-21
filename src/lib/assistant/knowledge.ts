import { dictionary, localePath, type Locale } from "@/lib/i18n";
import { getProjects, type Project } from "@/lib/projects";
import { displayName, site } from "@/lib/site";

const knowledgeCache = new Map<Locale, string>();

const validProjectSlugsSet = new Set<string>(
  getProjects().map((project) => project.slug)
);

export const VALID_PROJECT_SLUGS: ReadonlySet<string> = validProjectSlugsSet;

export function getValidProjectSlugList(): readonly string[] {
  return getProjects().map((project) => project.slug);
}

const CONDENSED_PROCESS: Record<Locale, readonly string[]> = {
  ar: [
    "فهم الاحتياج: تشرح عملك الحالي والمشكلة والهدف المطلوب.",
    "عرض نطاق واضح: وثيقة مكتوبة بما سيُبنى وخارج النطاق وخطة المراحل.",
    "التنفيذ بعروض دورية: بناء مرحلي مع نسخ تجريبية للتعديل مبكراً.",
    "الإطلاق والمتابعة: نشر وتسليم على خادمك أو استضافتك مع متابعة حسب الحاجة.",
  ],
  en: [
    "Discovery: share your current workflow, bottleneck, and goal.",
    "Clear-scope proposal: written deliverables, boundaries, and milestones before coding.",
    "Build with regular demos: staged delivery with working previews for early feedback.",
    "Launch & support: deployed and handed over on your hosting/server; optional follow-up.",
  ],
  tr: [
    "İhtiyacı anlama: mevcut iş akışınızı, sorunu ve hedefi özetlersiniz.",
    "Net kapsamlı teklif: geliştirmeden önce yazılı kapsam, sınırlar ve aşamalar.",
    "Düzenli demolarla geliştirme: erken geri bildirim için aşamalı çalışan ön izlemeler.",
    "Yayın ve takip: kendi sunucunuza/hesabınıza kurulum ve teslim; isteğe bağlı destek.",
  ],
};

const CONDENSED_FAQ: Record<Locale, readonly string[]> = {
  ar: [
    "البدء: راسل عبر صفحة التواصل؛ نتفق على نطاق مكتوب قبل التنفيذ.",
    "المدة والتسعير: حسب النطاق؛ مراحل مكتوبة وعروض دورية بلا أسعار أو مدد ثابتة مسبقاً.",
    "اللغات: تواصل بالعربية والإنجليزية والتركية؛ واجهات عربية (RTL) أو متعددة اللغات.",
    "التسليم والدعم: على خادمك أو محلياً (لـ wa-platform) مع الوصول والشيفرة حسب الاتفاق؛ دعم ما بعد الإطلاق متاح.",
  ],
  en: [
    "Start: brief note via contact page; written scope agreed before building.",
    "Timeline & pricing: depends on scope; written milestones & demos, no fixed upfront quotes.",
    "Languages: AR, EN, TR communication; Arabic RTL, EN, TR, or multilingual UIs.",
    "Handover & support: deployed to your server or locally (wa-platform) with access & agreed source code; post-launch support available.",
  ],
  tr: [
    "Başlangıç: iletişim sayfasından kısa özet; geliştirmeden önce yazılı kapsam.",
    "Süre ve fiyat: kapsama bağlı; sabit süre/fiyat verilmez, yazılı aşamalar ve demolarla ilerlenir.",
    "Diller: Arapça, İngilizce, Türkçe iletişim; Arapça (RTL) veya çok dilli arayüzler.",
    "Teslim ve destek: kendi sunucunuza veya yerel (wa-platform) kurulum, erişim ve anlaşılan kaynak kod; yayın sonrası destek mevcut.",
  ],
};

const SHORT_DEMO_NOTES: Record<string, Record<Locale, string>> = {
  "qr-menu": {
    ar: "قائمة ومطاعم وطلبات تجريبية؛ بيانات محلية وصور مولّدة بالذكاء الاصطناعي، بلا خادم",
    en: "Fictional restaurant and order data, browser storage, AI-generated images, no backend",
    tr: "Kurgusal restoran ve sipariş verileri, tarayıcı kaydı, yapay zekâ görselleri, sunucu yok",
  },
  "dar-syria": {
    ar: "عقارات تجريبية غير حقيقية وصور مولّدة بالذكاء الاصطناعي؛ بلا خادم",
    en: "Fictional property listings, AI-generated images, no backend",
    tr: "Kurgusal emlak ilanları, yapay zekâ görselleri, sunucu yok",
  },
  tabib: {
    ar: "تجريبي عام ببيانات وهمية وحسابات جاهزة، يُصفَّر يومياً",
    en: "Public demo, fake data & shared login, resets daily",
    tr: "Sahte verili herkese açık demo, hazır girişler, günlük sıfırlanır",
  },
  vitrin: {
    ar: "متجر تجريبي عام بمنتجات حقيقية وسلة محلية، بلا تقييمات مصطنعة",
    en: "Public demo store, real items/photos, local cart, no fake reviews",
    tr: "Gerçek ürün/fotoğraflı demo mağaza, yerel sepet, sahte yorum yok",
  },
  "wa-platform": {
    ar: "ليس SaaS عاماً ولا تسجيل ذاتي؛ يُنشر محلياً/على خادمك بعد العرض، لوحة إدارة خاصة",
    en: "Not public SaaS/no signup; deployed locally/on your server per walkthrough, private admin",
    tr: "Herkese açık SaaS/kayıt yok; tanıtım sonrası yerel/sunucuya kurulur, panel dışarı kapalı",
  },
  "khaled-lessons": {
    ar: "تطبيق ويب عام في المتصفح بلا حساب (عربي/تركي)",
    en: "Public browser app, no account needed (AR/TR)",
    tr: "Hesapsız herkese açık tarayıcı uygulaması (AR/TR)",
  },
};

function getShortDemoNote(project: Project, locale: Locale): string | null {
  const short = SHORT_DEMO_NOTES[project.slug]?.[locale];
  if (short) {
    return short;
  }
  const fallback = project.demoNote?.[locale]?.trim();
  if (!fallback) {
    return null;
  }
  return fallback.length > 100
    ? `${fallback.slice(0, 99).trimEnd()}…`
    : fallback;
}

function buildKnowledgeBlock(locale: Locale): string {
  const d = dictionary[locale];
  const ownerName =
    locale === "ar"
      ? `${displayName(locale)} (${site.nameEn})`
      : displayName(locale);

  const whatsappDigits = site.whatsapp.replace(/[^0-9]/g, "");

  const ownerLine = `Owner: ${ownerName} (${site.origin}) | ${d.about.locationValue} | ${d.about.modeValue} | ${d.brand.field} | ${d.about.languagesValue}`;

  const serviceLines = [
    "Services:",
    ...d.services.items.map((item) => `- ${item.title}: ${item.summary}`),
  ];

  const processLines = [
    "Process:",
    ...CONDENSED_PROCESS[locale].map((line) => `- ${line}`),
  ];

  const faqLines = ["FAQ:", ...CONDENSED_FAQ[locale].map((line) => `- ${line}`)];

  const projectLines = [
    "Projects:",
    ...getProjects().map((project) => {
      const fields = [
        `${project.title[locale]} (slug:${project.slug})`,
        project.clientType[locale],
        project.summary[locale],
        `tech: ${project.techStack.slice(0, 4).join(", ")}`,
      ];
      const note = getShortDemoNote(project, locale);
      if (note) {
        fields.push(`note: ${note}`);
      }
      if (project.liveUrl) {
        fields.push(`url: ${project.liveUrl}`);
      }
      return `- ${fields.join(" | ")}`;
    }),
  ];

  const contactChannels = [
    localePath(locale, "/contact"),
    site.email,
    `Facebook: ${site.facebookName} (${site.facebook})`,
  ];
  if (whatsappDigits) {
    contactChannels.push(`WhatsApp: +${whatsappDigits}`);
  }
  const contactLine = `Contact: ${contactChannels.join(" | ")} | ${d.contact.responsePromise}`;

  return [
    ownerLine,
    ...serviceLines,
    ...processLines,
    ...faqLines,
    ...projectLines,
    contactLine,
  ].join("\n");
}

export function getKnowledgeBlock(locale: Locale): string {
  const cached = knowledgeCache.get(locale);
  if (cached) {
    return cached;
  }
  const built = buildKnowledgeBlock(locale);
  knowledgeCache.set(locale, built);
  return built;
}
