export const locales = ["ar", "en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export const localeShortLabels: Record<Locale, string> = {
  ar: "ع",
  en: "EN",
  tr: "TR",
};

const localePrefixPattern = new RegExp(`^/(${locales.join("|")})(?=/|$)`);

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function currentPath(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const stripped = normalized.replace(localePrefixPattern, "") || "/";
  return stripped.length > 1 && stripped.endsWith("/")
    ? stripped.slice(0, -1)
    : stripped;
}

export function localePath(locale: Locale, path = "/"): string {
  const stripped = currentPath(path);
  const normalized = stripped === "/" ? "" : stripped;
  return locale === defaultLocale ? normalized || "/" : `/${locale}${normalized}`;
}

export function switchLocale(targetLocale: Locale, pathname: string): string {
  return localePath(targetLocale, currentPath(pathname));
}

export function localeAlternates(locale: Locale, path = "/") {
  return {
    canonical: localePath(locale, path),
    languages: {
      ar: localePath("ar", path),
      en: localePath("en", path),
      tr: localePath("tr", path),
      "x-default": localePath(defaultLocale, path),
    },
  };
}

export const dictionary = {
  ar: {
    dir: "rtl" as const,
    htmlLang: "ar",
    meta: {
      title: "محمد نعسان — أنظمة ويب مخصّصة، أتمتة واتساب، وأدوات ذكاء اصطناعي",
      description:
        "مطوّر مستقل في إسطنبول أبني للشركات والعيادات والفرق أنظمة ويب مخصّصة، وحلول أتمتة وربط واتساب، وأدوات ذكاء اصطناعي عملية تُسلَّم جاهزة للتشغيل.",
    },
    nav: {
      home: "الرئيسية",
      work: "أعمالي",
      services: "الخدمات",
      about: "عنّي",
      contact: "تواصل",
      cta: "ابدأ مشروعك",
      languageLabel: "اللغة",
      languageSwitcher: "اختيار اللغة",
      languageCurrent: "اللغة الحالية",
      languages: {
        ar: "العربية",
        en: "الإنجليزية",
        tr: "التركية",
      },
      switchTo: {
        ar: "التبديل إلى العربية",
        en: "التبديل إلى الإنجليزية",
        tr: "التبديل إلى التركية",
      },
      primaryNav: "التنقل الرئيسي",
      mobileNav: "قائمة الجوال",
      footerNav: "روابط التذييل",
      themeLabel: "المظهر",
      themeToLight: "التبديل إلى الوضع الفاتح",
      themeToDark: "التبديل إلى الوضع الداكن",
      themeLight: "فاتح",
      themeDark: "داكن",
      menu: "القائمة",
      close: "إغلاق",
    },
    brand: {
      name: "محمد نعسان",
      mark: "ن",
      place: "إسطنبول · سوريا",
      field: "حلول تقنية · أتمتة · ذكاء اصطناعي",
    },
    home: {
      eyebrow: "إسطنبول · سوريا",
      status: "متاح لمشاريع جديدة",
      headline: "أنظمة ويب وأتمتة وأدوات ذكاء اصطناعي للشركات والفرق",
      headlinePrefix: "أنظمة ويب وأتمتة وأدوات ذكاء اصطناعي ",
      headlineAccent: "للشركات والفرق",
      headlineStaticBefore: "",
      headlineRotating: [
        "أنظمة ويب مخصّصة",
        "أتمتة وربط واتساب",
        "أدوات ذكاء اصطناعي",
      ],
      headlineStaticAfter: "للشركات والفرق",
      techMarqueeLabel: "التقنيات المستخدمة في المشاريع",
      showcaseAriaLabel:
        "معاينة مرئية لمشاريع حقيقية: نظام طبيب، بوابة wa-platform، وتطبيق دروس خالد",
      lead: "مطوّر مستقل أعمل من إسطنبول على تحويل العمليات اليدوية إلى برمجيات واضحة يعتمد عليها فريقك كل يوم — من لوحات الإدارة المخصّصة إلى تكاملات واتساب وأدوات الذكاء الاصطناعي، بتواصل مباشر ونطاق عمل واضح.",
      primary: "ابدأ مشروعك",
      secondary: "تصفّح الأعمال",
      servicesKicker: "الخدمات",
      servicesTitle: "ماذا يمكنني أن أبني لك",
      servicesLead:
        "أربعة مسارات عمل واضحة، يُفصَّل كل مشروع فيها حسب طبيعة عملك لا حسب قالب جاهز.",
      servicesAllCta: "تفاصيل الخدمات والأسئلة الشائعة",
      workKicker: "أعمال مختارة",
      workTitle: "مشاريع حقيقية تعمل على أرض الواقع",
      workLead:
        "نماذج من أنظمة وتطبيقات بُنيت لاستخدام فعلي — من إدارة العيادات إلى المتاجر الإلكترونية وأتمتة واتساب.",
      workAllCta: "عرض كل الأعمال",
      processKicker: "طريقة العمل",
      processTitle: "من الفكرة إلى نظام يعمل لدى فريقك",
      processLead:
        "خطوات واضحة ومتابعة مستمرة حتى لا تكون هناك مفاجآت في النطاق أو النتيجة.",
      processSteps: [
        {
          num: "01",
          title: "فهم الاحتياج",
          body: "نبدأ بمحادثة أو رسالة تشرح فيها طريقة عملك الحالية، والمشكلة التي تريد حلها، والهدف المطلوب من النظام.",
        },
        {
          num: "02",
          title: "عرض نطاق واضح",
          body: "أقدّم لك تصوّراً مكتوباً يشمل ما سيُبنى، وما هو خارج النطاق، وخطة التنفيذ المتفق عليها قبل البدء.",
        },
        {
          num: "03",
          title: "التنفيذ بعروض دورية",
          body: "أبني النظام على مراحل مع نسخ تجريبية منتظمة تتيح لك المعاينة والتجربة وتثبيت التعديلات مبكراً.",
        },
        {
          num: "04",
          title: "الإطلاق والمتابعة",
          body: "أشرف على النشر والتشغيل والتسليم على خادمك أو استضافتك، مع إمكانية المتابعة والدعم بعد الإطلاق حسب الحاجة.",
        },
      ],
      contactBandTitle: "لديك مشروع أو فكرة تريد تحويلها إلى نظام عملي؟",
      contactBandBody:
        "شاركني وصفاً مختصراً لما تحتاج إليه، وسأردّ عليك لتحديد إن كان المشروع مناسباً وكيف يمكن البدء بخطوة أولى واضحة.",
      contactBandCta: "ابدأ مشروعك",
    },
    work: {
      kicker: "معرض الأعمال",
      title: "أعمالي",
      lead: "مشاريع حقيقية بُنيت لتعمل في بيئات فعلية — كل دراسة حالة توضّح المشكلة، الحل، والتقنيات المستخدمة دون مبالغة.",
      metaDescription:
        "معرض أعمال محمد نعسان: نظام إدارة العيادات «طبيب»، ومتجر «فيترين» متعدد اللغات، وبوابة واتساب المحلية wa-platform، وتطبيق «دروس خالد» التعليمي.",
      filterLabel: "تصفية المشاريع حسب التصنيف",
      filterAll: "الكل",
      caseStudy: "دراسة الحالة",
      liveDemo: "عرض مباشر",
      requestWalkthrough: "طلب عرض",
      backToWork: "العودة إلى الأعمال",
      clientTypeLabel: "نوع المشروع",
      yearLabel: "السنة",
      problemTitle: "المشكلة",
      solutionTitle: "الحل",
      featuresTitle: "المزايا الأساسية",
      stackTitle: "التقنيات المستخدمة",
      galleryTitle: "لقطات من النظام",
      desktopView: "عرض سطح المكتب",
      mobileView: "عرض الجوال",
      nextProjectLabel: "المشروع التالي",
      contactCtaTitle: "لديك مشروع مشابه أو نظام تريد بناءه؟",
      contactCtaBody:
        "شاركني وصفاً مختصراً للمسار الذي تريد تشغيله، وأردّ عليك بنطاق عمل واضح.",
      contactCtaButton: "تواصل لمناقشة مشروعك",
      waCover: {
        badge: "بوابة محلية · مخطط معماري",
        intake: "استقبال واتساب",
        sessions: "جلسات معزولة",
        agents: "وكلاء قابلة للاستبدال",
        admin: "لوحة إدارة محلية",
        policy: "منع افتراضي · أسرار مقنّعة",
        note: "توضيح معماري — العرض المباشر عند الطلب",
      },
    },
    caseStudy: {
      tocLabel: "محتويات الدراسة",
      overview: "نظرة عامة",
      scope: "حدود النطاق",
      inspect: "معاينة",
      openImage: "عرض الصورة بحجم كامل",
      lightboxLabel: "عارض لقطات المشروع",
      previousImage: "اللقطة السابقة",
      nextImage: "اللقطة التالية",
    },
    services: {
      kicker: "ماذا أقدّم",
      title: "الخدمات",
      lead: "أبني أنظمة وأدوات برمجية مخصّصة حسب احتياج عملك الفعلي. لا باقات جامدة ولا وعود فضفاضة — كل مشروع يبدأ بفهم المسار والاتفاق على نطاق واضح.",
      metaDescription:
        "خدمات محمد نعسان في تطوير الأنظمة: أنظمة ويب ولوحات إدارة مخصّصة، مواقع وصفحات هبوط، أتمتة واتساب وربط الأنظمة، وأدوات ذكاء اصطناعي عملية.",
      forWhoLabel: "لمن هذه الخدمة",
      deliverablesLabel: "ما ستحصل عليه",
      exampleLabel: "مثال من أعمالي",
      viewCaseStudy: "عرض دراسة الحالة",
      discussService: "ناقش متطلبات موقعك",
      items: [
        {
          id: "web-systems",
          num: "01",
          title: "أنظمة ويب ولوحات إدارة مخصّصة",
          summary:
            "أنظمة تشغيلية وإدارية للعيادات والشركات تجمع البيانات والصلاحيات والتقارير في واجهة واحدة.",
          forWho:
            "للعيادات والمراكز الطبية والشركات والفرق التي تدير عملها اليومي عبر جداول متفرقة أو سجلات ورقية وتحتاج إلى نظام موحّد يناسب مسارها الفعلي.",
          deliverables: [
            "واجهة ويب متجاوبة تدعم العربية (RTL) واللغات الأخرى حسب الحاجة",
            "صلاحيات متعددة الأدوار وعزل منضبط للبيانات على مستوى قاعدة البيانات",
            "إدارة السجلات والمهام اليومية وتقارير قابلة للتصدير",
            "نشر على استضافتك أو خادمك مع تسليم منظّم للمشروع",
          ],
          exampleSlug: "tabib",
          exampleTitle: "نظام «طبيب» لإدارة العيادات والمراكز الطبية",
        },
        {
          id: "websites",
          num: "02",
          title: "مواقع تعريفية وصفحات هبوط",
          summary:
            "مواقع سريعة ومتعددة اللغات تعرّف بعملك بوضوح وتسهّل على العميل فهم خدماتك والتواصل معك.",
          forWho:
            "للشركات والمكاتب والمستقلين الذين يحتاجون إلى حضور احترافي واضح على الويب يعرض خدماتهم أو أعمالهم بواجهة حديثة وسهلة التصفح.",
          deliverables: [
            "تصميم متجاوب يعمل بسلاسة على الجوال وسطح المكتب",
            "دعم تعدد اللغات (العربية، الإنجليزية، التركية) والوضع الفاتح والداكن",
            "هيكلة واضحة للمحتوى وتهيئة أساسية لمحركات البحث وسرعة التحميل",
            "قنوات تواصل مباشرة وربط بالنطاق والاستضافة الخاصة بك",
          ],
          exampleSlug: null,
          exampleTitle: null,
        },
        {
          id: "whatsapp-automation",
          num: "03",
          title: "أتمتة واتساب وربط أنظمة الأعمال",
          summary:
            "بوابات واتساب كلاود ومسارات أتمتة تربط محادثات العملاء وأنظمتك لتقليل العمل اليدوي المتكرر.",
          forWho:
            "للفرق والأنشطة التجارية التي تستقبل حجماً يومياً من رسائل واتساب أو تنقل البيانات يدوياً بين أكثر من أداة وتريد مساراً منظّماً ومستقراً.",
          deliverables: [
            "ربط رسمي مع WhatsApp Cloud API لاستقبال الرسائل وتوجيهها ومنع التكرار",
            "تنظيم الجلسات وعزل سياق المحادثات حسب القناة أو المرسل",
            "جسر برمجي يربط واتساب بقاعدة بياناتك أو نظامك الداخلي",
            "لوحة إدارة محلية أو خاصة تعمل على جهازك أو خادمك مع حماية الأسرار",
          ],
          exampleSlug: "wa-platform",
          exampleTitle: "منصة wa-platform — بوابة واتساب كلاود محلية",
        },
        {
          id: "ai-tools",
          num: "04",
          title: "أدوات ووكلاء ذكاء اصطناعي لسير العمل",
          summary:
            "وكلاء وأدوات مساعدة تعمل ضمن صلاحيات وحدود واضحة لتسريع الردود والفرز وتجهيز الخطوات التالية.",
          forWho:
            "للشركات والفرق التي تريد الاستفادة العملية من الذكاء الاصطناعي داخل عملها اليومي دون فقدان السيطرة على البيانات أو منح النظام صلاحيات مفتوحة.",
          deliverables: [
            "تحديد دقيق لدور الأداة أو الوكيل وحدود ما يُسمح له بقراءته أو تنفيذه",
            "نظام صلاحيات بالمنع الافتراضي وعزل واضح للجلسات والسياق",
            "ربط الوكيل بقنواتك أو أدواتك القائمة ببنية قابلة للاستبدال والتطوير",
            "اختبار عملي على حالات واقعية قبل الاعتماد في التشغيل اليومي",
          ],
          exampleSlug: "wa-platform",
          exampleTitle: "منصة wa-platform — وكلاء قابلة للاستبدال بصلاحيات مضبوطة",
        },
      ],
      faqKicker: "أسئلة شائعة",
      faqTitle: "أسئلة تتكرر قبل بدء المشروع",
      faqLead: "إجابات مباشرة حول آلية العمل والتسليم والمتابعة.",
      faq: [
        {
          q: "كيف نبدأ العمل على مشروع؟",
          a: "أرسل رسالة مختصرة عبر صفحة التواصل تصف فيها عملك وما تحتاج إلى بنائه أو تحسينه. أراجع التفاصيل وأردّ عليك بأسئلة توضيحية إن لزم، ثم نحدّد نطاق عمل مكتوباً وواضحاً قبل بدء التنفيذ.",
        },
        {
          q: "كم يستغرق تنفيذ المشروع؟",
          a: "تُحدَّد المدة الزمنية حسب نطاق المشروع وتفاصيله بعد فهم المتطلبات كاملة. لا أضع مدداً موحّدة مسبقاً، بل نتفق على جدول مراحل واضح ومكتوب قبل البدء، مع عروض دورية لمتابعة التقدم.",
        },
        {
          q: "ما اللغات التي تدعمها في التواصل وبناء الأنظمة؟",
          a: "أعمل وأتواصل بشكل مباشر باللغات العربية والإنجليزية والتركية. كما يمكن بناء المواقع والأنظمة بواجهة عربية كاملة (RTL) أو متعددة اللغات حسب احتياج مستخدميك.",
        },
        {
          q: "كيف يتم الاستضافة وتسليم المشروع؟",
          a: "يُنشر النظام على استضافتك أو خادمك الخاص — أو يُشغَّل محلياً على جهازك حسب طبيعة المشروع — مع تسليم منظّم للوصول وإعدادات التشغيل (والشيفرة المصدرية في المشاريع المخصّصة وفق الاتفاق) حتى يبقى النظام تحت إدارتك وتحكّمك.",
        },
        {
          q: "هل يتوفر دعم بعد الإطلاق؟",
          a: "نعم، يمكن الاتفاق على متابعة بعد الإطلاق لمعالجة الملاحظات أو إضافة تحسينات ومراحل جديدة وفق احتياجك الفعلي، ويُحدَّد شكل المتابعة بوضوح ضمن الاتفاق.",
        },
      ],
      ctaTitle: "هل لديك مشروع أو مسار عمل تريد تنظيمه؟",
      ctaBody:
        "اشرح لي الوضع الحالي والهدف المطلوب، وسأعود إليك بتصوّر واضح للخطوة الأولى.",
      ctaButton: "ابدأ مشروعك",
      ctaSecondary: "تصفّح أعمالي",
    },
    about: {
      kicker: "محمد نعسان",
      title: "عنّي",
      lead: "مطوّر برمجيات مستقل أعمل من إسطنبول، أبني أنظمة ويب وأتمتة وأدوات ذكاء اصطناعي عملية تُستخدم فعلياً كل يوم.",
      metaDescription:
        "تعرّف على محمد نعسان: مطوّر مستقل في إسطنبول يبني أنظمة ويب مخصّصة، وحلول أتمتة واتساب، وأدوات ذكاء اصطناعي عملية بالتواصل المباشر باللغات العربية والإنجليزية والتركية.",
      bioTitle: "من أنا",
      p1: "أنا محمد نعسان، مطوّر مستقل سوري أعمل من إسطنبول. أركّز على بناء أنظمة ويب مخصّصة، وحلول أتمتة وربط واتساب، وأدوات مساعدة بالذكاء الاصطناعي تُصمَّم لتعمل بسلاسة داخل بيئة العمل الفعلية.",
      p2: "أهتم بأن يكون كل نظام واضح الحدود ومناسباً لحجم المشكلة الحقيقية — سواء كان منصة متعددة الأدوار لإدارة العيادات مثل «طبيب»، أو تطبيقاً تفاعلياً لتعليم الأطفال مثل «دروس خالد»، أو بوابة واتساب كلاود محلية بصلاحيات مضبوطة مثل wa-platform.",
      p3: "أعمل بشكل مباشر مع صاحب المشروع من لحظة فهم الاحتياج وحتى التشغيل والتسليم، دون وسطاء أو تعقيد غير ضروري، مع اهتمام خاص بالأمان، وببساطة الاستخدام، وبأن يبقى النظام قابلاً للتشغيل والإدارة لديك.",
      profileTitle: "معلومات سريعة",
      locationLabel: "الموقع",
      locationValue: "إسطنبول · سوريا",
      languagesLabel: "لغات التواصل",
      languagesValue: "العربية · الإنجليزية · التركية",
      modeLabel: "نمط العمل",
      modeValue: "عمل مستقل ومباشر",
      linksTitle: "روابط مباشرة",
      emailLabel: "البريد الإلكتروني",
      facebookLabel: "فيسبوك",
      howKicker: "منهجية العمل",
      howTitle: "كيف أعمل معك",
      howLead:
        "أربعة مبادئ ألتزم بها في كل مشروع للحفاظ على الوضوح وجودة التسليم.",
      principles: [
        {
          num: "01",
          title: "الوضوح قبل البدء",
          body: "أستمع لطبيعة عملك ومسارك الحالي أولاً، وأقترح الحل الأنسب لحاجتك دون مبالغة أو إضافة مزايا لا تلزمك.",
        },
        {
          num: "02",
          title: "نطاق عمل محدد ومكتوب",
          body: "قبل كتابة الشيفرة، نتفق على نطاق واضح يبيّن المخرجات والخطوات والحدود حتى تكون التوقعات متطابقة من اليوم الأول.",
        },
        {
          num: "03",
          title: "عروض دورية على نسخ حقيقية",
          body: "أشاركك تقدّم العمل بشكل منتظم عبر نسخ قابلة للتجربة لتراجع التفاصيل وتوجّه التعديلات أثناء البناء لا بعد انتهائه.",
        },
        {
          num: "04",
          title: "تواصل بالعربية والإنجليزية والتركية",
          body: "نتواصل باللغة الأنسب لك ولفريقك، مع بناء واجهات عربية (RTL) وتطبيقات متعددة اللغات حسب احتياج المستخدمين.",
        },
      ],
      techKicker: "التقنيات",
      techTitle: "التقنيات التي أستخدمها",
      techLead:
        "الأدوات والتقنيات المستخدمة فعلياً في المشاريع المنشورة في معرض الأعمال.",
      techGroups: [
        {
          id: "interfaces",
          title: "الواجهات وتطبيقات الويب",
        },
        {
          id: "backend",
          title: "الخوادم وقواعد البيانات والتكاملات",
        },
      ],
      techWorkLink: "شاهد هذه التقنيات في المشاريع الفعلية",
      ctaTitle: "هل لديك مشروع تودّ مناقشته؟",
      ctaBody:
        "أرسل لي فكرة مختصرة عن النظام أو الأداة التي تحتاج إليها، ولنناقش كيف نبدأ بشكل عملي وواضح.",
      ctaButton: "تواصل معي",
    },
    contact: {
      title: "تواصل",
      metaDescription:
        "تواصل مع محمد نعسان لمناقشة بناء نظام ويب، موقع، أتمتة واتساب، أو أداة ذكاء اصطناعي. بريد مباشر ونموذج إرسال فوري.",
      kicker: "تواصل مباشر",
      status: "متاح لمشاريع جديدة",
      headline: "ابدأ المحادثة حول مشروعك",
      lead: "صف النظام الحالي أو المسار الذي تريد بناءه، سواء كان نظام ويب أو موقعاً أو أتمتة واتساب أو أداة ذكاء اصطناعي.",
      responsePromise:
        "أقرأ كل رسالة بنفسي وأردّ خلال وقت معقول بنطاق عمل واضح أو بالخطوة التالية المناسبة.",
      channelsTitle: "قنوات التواصل المباشر",
      emailLabel: "البريد المباشر",
      emailNote: "مناسب لرسائل المشاريع المفصّلة أو إرسال وصف المتطلبات.",
      emailAction: "فتح تطبيق البريد",
      copy: "نسخ العنوان",
      copied: "نُسخ العنوان",
      whatsappLabel: "واتساب",
      whatsappTitle: "محادثة واتساب مباشرة",
      whatsappNote:
        "للاستفسارات السريعة أو تنسيق عرض قصير لنظام wa-platform.",
      whatsappCta: "ابدأ محادثة عبر واتساب",
      whatsappAriaLabel: "فتح محادثة واتساب مع محمد نعسان في نافذة جديدة",
      whatsappGreeting: "مرحباً محمد، أود مناقشة مشروع تقني.",
      guideTitle: "ما يساعدني على الرد بدقة",
      guideItems: [
        "فكرة مختصرة عن الوضع الحالي والمشكلة التي تريد حلّها.",
        "النتيجة العملية التي تتوقعها بعد التشغيل.",
        "إن كان لديك أنظمة قائمة يجب الربط معها أو توقيت مفضّل.",
      ],
      formKicker: "نموذج التواصل",
      formTitle: "أرسل تفاصيل مشروعك",
      formSubtitle:
        "تصل رسالتك مباشرة إلى بريدي، وسأردّ عليك على البريد الذي تكتبه أدناه.",
      name: "الاسم",
      namePh: "اسمك الكامل",
      email: "البريد الإلكتروني",
      emailPh: "you@example.com",
      projectType: "نوع المشروع",
      projectTypeOptional: "اختياري",
      projectTypePh: "اختر نوع المشروع",
      projectTypes: {
        webSystem: "نظام ويب",
        website: "موقع إلكتروني",
        whatsappAutomation: "أتمتة واتساب",
        aiTool: "أداة ذكاء اصطناعي",
        other: "أخرى",
      },
      subject: "الموضوع",
      subjectOptional: "اختياري",
      subjectPh: "مثال: نظام إدارة أو wa-platform",
      message: "تفاصيل المشروع أو الرسالة",
      messagePh: "صف النظام الحالي وما تريد تشغيله أو بناءه.",
      messageHint: "بين 10 و5000 حرف.",
      submit: "إرسال الرسالة",
      submitting: "جارٍ الإرسال…",
      sentTitle: "تم إرسال رسالتك",
      sentBody: "شكراً لتواصلك. وصلت الرسالة بنجاح وسأردّ عليك قريباً.",
      opened:
        "فُتح برنامج البريد. إن لم يظهر شيء، راسل العنوان أعلاه مباشرة.",
      fallbackTitle: "الإرسال المباشر من الموقع غير مفعّل حالياً",
      fallbackBody:
        "جهّزت لك مسودة ببيانات رسالتك لفتحها في تطبيق البريد. إن لم يُفتح تلقائياً، اضغط الزر أدناه أو راسل البريد المباشر.",
      fallbackCta: "فتح المسودة في تطبيق البريد",
      errorName: "يرجى إدخال اسمك (حرفان على الأقل).",
      errorEmail: "يرجى إدخال بريد إلكتروني صالح.",
      errorMessage: "يرجى كتابة رسالة لا تقل عن 10 أحرف.",
      errorMessageLong: "الرسالة طويلة جداً (الحد الأقصى 5000 حرف).",
      errorRateLimit:
        "تم إرسال عدة رسائل مؤخراً. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى، أو المراسلة عبر البريد المباشر.",
      errorGeneric:
        "تعذّر إرسال الرسالة حالياً. يمكنك المحاولة مرة أخرى أو إرسالها مباشرة عبر تطبيق البريد.",
      github: "غيت هب",
    },
    assistant: {
      launcherLabel: "اسأل المساعد",
      launcherAriaOpen: "فتح مساعد محمد الآلي",
      launcherAriaClose: "إغلاق مساعد محمد الآلي",
      name: "مساعد محمد",
      badge: "مساعد آلي",
      dialogLabel: "محادثة مساعد محمد الآلي",
      newChat: "محادثة جديدة",
      close: "إغلاق",
      welcomeTitle: "أهلاً بك، كيف أساعدك؟",
      welcomeBody:
        "أجيبك اعتماداً على محتوى الموقع فقط: الخدمات، آلية العمل، الأسئلة الشائعة، ومشاريع المعرض.",
      quickPromptsLabel: "أسئلة سريعة للبدء",
      quickPrompts: ["ماذا تبني؟", "كيف نبدأ مشروعاً؟", "أرني أعمالك"],
      messagesLabel: "سجل المحادثة",
      youLabel: "أنت",
      thinking: "جارٍ صياغة الرد…",
      relatedProjects: "مشاريع ذات صلة",
      viewProject: "عرض المشروع",
      continueContact: "متابعة عبر نموذج التواصل",
      continueContactHint: "سيُنقل ملخص أسئلتك تلقائياً إلى نموذج التواصل.",
      inputLabel: "اكتب سؤالك للمساعد",
      inputPlaceholder: "اسأل عن الخدمات، طريقة العمل، أو المشاريع…",
      send: "إرسال",
      composerHint: "Enter للإرسال · Shift+Enter لسطر جديد",
      charCountAria: "عدد الأحرف",
      fallbackUnavailable:
        "المساعد غير متاح مؤقتاً في الوقت الحالي. يمكنك المتابعة مباشرة عبر نموذج التواصل.",
      fallbackRateLimited:
        "وصلت إلى الحد المؤقت من الرسائل. يمكنك الانتظار قليلاً أو المتابعة عبر نموذج التواصل.",
      fallbackDisabled:
        "المساعد الآلي غير مفعّل حالياً. يمكنك التواصل مباشرة عبر النموذج.",
    },
    footer: {
      rights: "محمد نعسان",
      note: "عمل مستقل — لا شهادات عملاء مخترعة.",
      backToTop: "العودة للأعلى",
    },
    notFound: {
      title: "الصفحة غير موجودة",
      description:
        "الرابط الذي طلبته غير متاح أو ربما تم نقله. يمكنك العودة للرئيسية أو تصفّح الأعمال.",
      home: "الرئيسية",
    },
  },
  en: {
    dir: "ltr" as const,
    htmlLang: "en",
    meta: {
      title: "Muhammed Nasen — Custom web systems, WhatsApp automation & AI tools",
      description:
        "Independent developer in Istanbul building custom web systems, WhatsApp automation, and practical AI-assisted tools for businesses and teams.",
    },
    nav: {
      home: "Home",
      work: "Work",
      services: "Services",
      about: "About",
      contact: "Contact",
      cta: "Start a project",
      languageLabel: "Language",
      languageSwitcher: "Language selection",
      languageCurrent: "Current language",
      languages: {
        ar: "Arabic",
        en: "English",
        tr: "Turkish",
      },
      switchTo: {
        ar: "Switch to Arabic",
        en: "Switch to English",
        tr: "Switch to Turkish",
      },
      primaryNav: "Primary navigation",
      mobileNav: "Mobile navigation",
      footerNav: "Footer navigation",
      themeLabel: "Theme",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
      themeLight: "Light",
      themeDark: "Dark",
      menu: "Menu",
      close: "Close",
    },
    brand: {
      name: "Muhammed Nasen",
      mark: "N",
      place: "Istanbul · Syria",
      field: "Technical solutions · Automation · AI",
    },
    home: {
      eyebrow: "Istanbul · Syria",
      status: "Available for projects",
      headline:
        "Custom web systems, automation, and AI tools for businesses and teams",
      headlinePrefix: "Custom web systems, automation, and AI tools ",
      headlineAccent: "for businesses and teams",
      headlineStaticBefore: "",
      headlineRotating: [
        "Custom web systems",
        "WhatsApp automation",
        "Practical AI tools",
      ],
      headlineStaticAfter: "for businesses and teams",
      techMarqueeLabel: "Technologies used across projects",
      showcaseAriaLabel:
        "Visual preview of real projects: Tabib clinic platform, wa-platform gateway, and Khaled's Lessons",
      lead: "I’m an independent developer in Istanbul turning manual daily operations into reliable software — from custom dashboards and clinic platforms to WhatsApp integrations and practical AI tools, with direct communication and clear scope.",
      primary: "Start a project",
      secondary: "View work",
      servicesKicker: "Services",
      servicesTitle: "What I can build for you",
      servicesLead:
        "Four focused areas of work, scoped around how your team actually operates rather than rigid templates.",
      servicesAllCta: "Explore services & FAQ",
      workKicker: "Selected work",
      workTitle: "Real projects built for daily use",
      workLead:
        "Systems and apps built to run in real settings — from clinic operations to online storefronts and WhatsApp automation.",
      workAllCta: "View all work",
      processKicker: "How we work",
      processTitle: "From first conversation to a running system",
      processLead:
        "A straightforward process with clear boundaries and regular demos, so there are no surprises along the way.",
      processSteps: [
        {
          num: "01",
          title: "Discovery",
          body: "Start with a short message or call explaining your current workflow, what is slowing you down, and what you need running.",
        },
        {
          num: "02",
          title: "Clear-scope proposal",
          body: "You get a written scope outlining what will be built, what stays out of scope, and the agreed milestones before work begins.",
        },
        {
          num: "03",
          title: "Build with regular demos",
          body: "Development moves in stages with working previews so you can test progress and adjust details early.",
        },
        {
          num: "04",
          title: "Launch & support",
          body: "I deploy and hand over the system on your hosting or server, with post-launch follow-up available as needed.",
        },
      ],
      contactBandTitle: "Have a system or workflow you need built?",
      contactBandBody:
        "Send a short note about what you’re trying to solve. I’ll reply directly to see if it’s a fit and outline a clear first step.",
      contactBandCta: "Start a project",
    },
    work: {
      kicker: "Portfolio",
      title: "Work",
      lead: "Real projects built to run in practical settings — each case study outlines the problem, the solution, and the stack without hype.",
      metaDescription:
        "Selected work by Muhammed Nasen: Tabib clinic management system, Vitrin multilingual storefront, wa-platform local WhatsApp Cloud gateway, and Khaled's Lessons interactive reading app.",
      filterLabel: "Filter projects by category",
      filterAll: "All",
      caseStudy: "Case study",
      liveDemo: "Live demo",
      requestWalkthrough: "Request walkthrough",
      backToWork: "Back to work",
      clientTypeLabel: "Project type",
      yearLabel: "Year",
      problemTitle: "The problem",
      solutionTitle: "The solution",
      featuresTitle: "Key features",
      stackTitle: "Tech stack",
      galleryTitle: "Screenshots",
      desktopView: "Desktop view",
      mobileView: "Mobile view",
      nextProjectLabel: "Next project",
      contactCtaTitle: "Have a similar system in mind?",
      contactCtaBody:
        "Share a brief note about the workflow you want running, and I will reply with a clear scope.",
      contactCtaButton: "Discuss your project",
      waCover: {
        badge: "Local gateway · Architecture overview",
        intake: "WhatsApp intake",
        sessions: "Isolated sessions",
        agents: "Pluggable agents",
        admin: "Local admin",
        policy: "Deny-by-default · Masked env",
        note: "Architectural illustration — walkthrough on request",
      },
    },
    caseStudy: {
      tocLabel: "On this page",
      overview: "Overview",
      scope: "Scope limits",
      inspect: "Inspect",
      openImage: "View full-size screenshot",
      lightboxLabel: "Project screenshot viewer",
      previousImage: "Previous screenshot",
      nextImage: "Next screenshot",
    },
    services: {
      kicker: "What I build",
      title: "Services",
      lead: "Tailored software built around your actual workflow. No bloated packages or vague promises — every project starts with a clear written scope.",
      metaDescription:
        "Services by Muhammed Nasen: custom web systems and dashboards, websites and landing pages, WhatsApp and business automation, and practical AI-assisted workflow tools.",
      forWhoLabel: "Who it’s for",
      deliverablesLabel: "What you get",
      exampleLabel: "Portfolio example",
      viewCaseStudy: "Read case study",
      discussService: "Discuss your website",
      items: [
        {
          id: "web-systems",
          num: "01",
          title: "Custom web systems & dashboards",
          summary:
            "Operational platforms for clinics, businesses, and teams — combining records, roles, and reporting in one interface.",
          forWho:
            "Clinics, medical centers, businesses, and teams running daily operations across scattered spreadsheets or paper records who need one system tailored to their workflow.",
          deliverables: [
            "Responsive web interface with full Arabic (RTL) and multilingual support as needed",
            "Multi-role permissions and strict database-level data isolation",
            "Structured record management, daily workflows, and exportable reports",
            "Deployment on your hosting or server with an organized handover",
          ],
          exampleSlug: "tabib",
          exampleTitle: "Tabib — Clinic & medical facility platform",
        },
        {
          id: "websites",
          num: "02",
          title: "Websites & landing pages",
          summary:
            "Fast, multilingual websites that present your work clearly and make it easy for clients to reach you.",
          forWho:
            "Companies, practices, and independent professionals who need a clean, credible web presence to present their services and work without unnecessary complexity.",
          deliverables: [
            "Responsive layout built for both mobile and desktop screens",
            "Multilingual support (Arabic, English, Turkish) and light/dark themes",
            "Clear content structure, clean performance, and foundational SEO metadata",
            "Direct contact paths connected to your own domain and hosting",
          ],
          exampleSlug: null,
          exampleTitle: null,
        },
        {
          id: "whatsapp-automation",
          num: "03",
          title: "WhatsApp & business automation",
          summary:
            "WhatsApp Cloud gateways and workflow integrations that cut repetitive manual tasks and keep conversations organized.",
          forWho:
            "Teams and businesses handling daily WhatsApp inquiries or copying data manually between tools who want a reliable, structured automated path.",
          deliverables: [
            "Official WhatsApp Cloud API intake, routing, and message deduplication",
            "Isolated conversation sessions per channel and sender so context stays clean",
            "Custom bridges connecting WhatsApp with your database or internal tools",
            "Private or local admin console on your machine or server with masked secrets",
          ],
          exampleSlug: "wa-platform",
          exampleTitle: "wa-platform — Local WhatsApp Cloud gateway",
        },
        {
          id: "ai-tools",
          num: "04",
          title: "AI-assisted tools & workflow agents",
          summary:
            "Focused AI agents and assistants operating within explicit permissions to speed up triage, drafting, and next steps.",
          forWho:
            "Businesses and teams that want practical AI assistance inside daily workflows without giving up data control or exposing open-ended permissions.",
          deliverables: [
            "Well-defined agent role and explicit boundaries on what it can read or trigger",
            "Deny-by-default permissions and isolated session context",
            "Pluggable architecture connected to your existing channels or tools",
            "Hands-on testing against real scenarios before daily operational use",
          ],
          exampleSlug: "wa-platform",
          exampleTitle:
            "wa-platform — Pluggable agents with deny-by-default permissions",
        },
      ],
      faqKicker: "FAQ",
      faqTitle: "Common questions before starting",
      faqLead:
        "Straight answers on scope, timelines, languages, handover, and ongoing support.",
      faq: [
        {
          q: "How does a project start?",
          a: "Send a short note through the contact page describing your workflow and what you want built. I’ll review it, ask any clarifying questions, and share a clear written scope before development starts.",
        },
        {
          q: "How long does a project take?",
          a: "Timelines depend on the scope and complexity of the system and are agreed in writing once requirements are clear. Rather than quoting arbitrary timeframes upfront, we set realistic milestones with regular demos along the way.",
        },
        {
          q: "Which languages do you work in?",
          a: "I communicate directly in Arabic, English, and Turkish, and I build interfaces in Arabic (full RTL), English, Turkish, or multilingual setups depending on your audience.",
        },
        {
          q: "How do hosting and handover work?",
          a: "Your system is deployed to your own hosting account or server — or run locally on your machine for local-first tools like wa-platform — with organized handover of access, setup details, and source code for custom builds as agreed.",
        },
        {
          q: "Is support available after launch?",
          a: "Yes. Post-launch follow-up, bug fixes, or next-phase additions can be arranged based on what your team needs, with terms agreed clearly upfront.",
        },
      ],
      ctaTitle: "Ready to scope your project?",
      ctaBody:
        "Tell me what your team currently uses and what you’d like running instead. I’ll reply with a clear next step.",
      ctaButton: "Start a project",
      ctaSecondary: "View selected work",
    },
    about: {
      kicker: "Muhammed Nasen",
      title: "About",
      lead: "Independent developer in Istanbul building custom web systems, WhatsApp automation, and practical AI tools meant for real daily work.",
      metaDescription:
        "About Muhammed Nasen — independent developer based in Istanbul building web systems, WhatsApp integrations, and AI-assisted tools in Arabic, English, and Turkish.",
      bioTitle: "Who I am",
      p1: "I’m Muhammed Nasen, a Syrian independent developer based in Istanbul. I build custom web systems, WhatsApp and business automation, and practical AI-assisted tools designed to fit cleanly into day-to-day operations.",
      p2: "I focus on software with clear boundaries that solves a real operational problem — whether that’s a multi-role clinic platform like Tabib, a bilingual interactive reading app like Khaled’s Lessons, or a locally run WhatsApp Cloud gateway like wa-platform.",
      p3: "When we work together, you deal directly with the person designing, building, and deploying the system — no agency handoffs, no inflated promises, and a strong focus on security, clarity, and maintainability.",
      profileTitle: "At a glance",
      locationLabel: "Location",
      locationValue: "Istanbul · Syria",
      languagesLabel: "Languages",
      languagesValue: "Arabic · English · Turkish",
      modeLabel: "Work style",
      modeValue: "Independent, direct collaboration",
      linksTitle: "Direct links",
      emailLabel: "Email",
      facebookLabel: "Facebook",
      howKicker: "Working style",
      howTitle: "How I work",
      howLead:
        "Four principles that keep projects clear, predictable, and useful.",
      principles: [
        {
          num: "01",
          title: "Clarity before code",
          body: "I start by understanding your actual workflow and constraints so we build what solves the problem, without unnecessary features.",
        },
        {
          num: "02",
          title: "Clear, written scope",
          body: "Before implementation begins, we agree on concrete deliverables, boundaries, and milestones so expectations stay aligned.",
        },
        {
          num: "03",
          title: "Regular working demos",
          body: "You see runnable progress at regular checkpoints so feedback and adjustments happen early rather than at the very end.",
        },
        {
          num: "04",
          title: "Arabic, English & Turkish",
          body: "Direct communication in whichever language fits you and your team best, alongside RTL and multilingual UI work.",
        },
      ],
      techKicker: "Tech stack",
      techTitle: "Technologies I use",
      techLead:
        "Tools and technologies used across the published projects in my portfolio.",
      techGroups: [
        {
          id: "interfaces",
          title: "Interfaces & web apps",
        },
        {
          id: "backend",
          title: "Backend, data & integrations",
        },
      ],
      techWorkLink: "See these technologies in real case studies",
      ctaTitle: "Have a project you’d like to discuss?",
      ctaBody:
        "Share a brief description of the system or workflow you need, and I’ll reply with a clear next step.",
      ctaButton: "Get in touch",
    },
    contact: {
      title: "Contact",
      metaDescription:
        "Get in touch with Muhammed Nasen to discuss a web system, website, WhatsApp automation, or AI tool. Direct email and instant contact form.",
      kicker: "Direct contact",
      status: "Available for projects",
      headline: "Start a conversation about your project",
      lead: "Describe your current workflow or what you want built — whether a web system, website, WhatsApp automation, or an AI tool.",
      responsePromise:
        "I read every message personally and reply within a reasonable time with a clear scope or next step.",
      channelsTitle: "Direct channels",
      emailLabel: "Direct email",
      emailNote: "Best for detailed project briefs or sending requirements.",
      emailAction: "Open mail app",
      copy: "Copy address",
      copied: "Address copied",
      whatsappLabel: "WhatsApp",
      whatsappTitle: "Direct WhatsApp chat",
      whatsappNote:
        "Best for a quick question or scheduling a short wa-platform walkthrough.",
      whatsappCta: "Message on WhatsApp",
      whatsappAriaLabel:
        "Open a WhatsApp conversation with Muhammed Nasen in a new tab",
      whatsappGreeting:
        "Hi Muhammed, I'd like to discuss a technical project.",
      guideTitle: "What helps me give a useful reply",
      guideItems: [
        "A brief note on your current setup and the problem you want solved.",
        "The practical outcome you need once it is running.",
        "Any existing tools to integrate with or preferred timing.",
      ],
      formKicker: "Contact form",
      formTitle: "Send your project details",
      formSubtitle:
        "Your message goes straight to my inbox, and I'll reply to the email you enter below.",
      name: "Name",
      namePh: "Your full name",
      email: "Your email",
      emailPh: "you@example.com",
      projectType: "Project type",
      projectTypeOptional: "Optional",
      projectTypePh: "Select project type",
      projectTypes: {
        webSystem: "Web system",
        website: "Website",
        whatsappAutomation: "WhatsApp automation",
        aiTool: "AI tool",
        other: "Other",
      },
      subject: "Subject",
      subjectOptional: "Optional",
      subjectPh: "e.g. Web portal or wa-platform",
      message: "Project details or message",
      messagePh: "Describe the current system and what you want running.",
      messageHint: "10 to 5,000 characters.",
      submit: "Send message",
      submitting: "Sending…",
      sentTitle: "Message sent",
      sentBody:
        "Thanks for reaching out. Your message is in my inbox and I'll reply soon.",
      opened:
        "Your mail app should open. If nothing appears, write to the address above.",
      fallbackTitle: "Direct web delivery is not enabled yet",
      fallbackBody:
        "I prepared a pre-filled draft in your mail app with your message. If it did not open automatically, use the button below or email directly.",
      fallbackCta: "Open draft in mail app",
      errorName: "Please enter your name (at least 2 characters).",
      errorEmail: "Please enter a valid email address.",
      errorMessage: "Please write a message of at least 10 characters.",
      errorMessageLong: "Message is too long (maximum 5,000 characters).",
      errorRateLimit:
        "Too many messages sent recently. Please wait a bit and try again, or use direct email.",
      errorGeneric:
        "Could not send your message right now. You can try again or send it directly through your mail app.",
      github: "GitHub",
    },
    assistant: {
      launcherLabel: "Ask assistant",
      launcherAriaOpen: "Open Muhammed’s automated assistant",
      launcherAriaClose: "Close Muhammed’s automated assistant",
      name: "Muhammed’s assistant",
      badge: "Automated assistant",
      dialogLabel: "Muhammed’s automated assistant conversation",
      newChat: "New chat",
      close: "Close",
      welcomeTitle: "Welcome — how can I help?",
      welcomeBody:
        "I answer strictly from this site’s content: services, process, FAQ, and portfolio projects.",
      quickPromptsLabel: "Quick questions to get started",
      quickPrompts: [
        "What do you build?",
        "How do we start a project?",
        "Show me your work",
      ],
      messagesLabel: "Conversation history",
      youLabel: "You",
      thinking: "Drafting a reply…",
      relatedProjects: "Related projects",
      viewProject: "View project",
      continueContact: "Continue on the contact form",
      continueContactHint:
        "A short summary of your questions will pre-fill the form.",
      inputLabel: "Write your question for the assistant",
      inputPlaceholder: "Ask about services, process, or projects…",
      send: "Send",
      composerHint: "Enter to send · Shift+Enter for new line",
      charCountAria: "Character count",
      fallbackUnavailable:
        "The assistant is temporarily unavailable right now. You can continue directly on the contact form.",
      fallbackRateLimited:
        "You’ve reached the temporary message limit. Please wait a moment or continue on the contact form.",
      fallbackDisabled:
        "The automated assistant is not currently enabled. You can reach out directly via the contact form.",
    },
    footer: {
      rights: "Muhammed Nasen",
      note: "Independent work — no invented testimonials.",
      backToTop: "Back to top",
    },
    notFound: {
      title: "Page not found",
      description:
        "The route you requested doesn’t exist or may have moved. Head back home or browse selected work.",
      home: "Home",
    },
  },
  tr: {
    dir: "ltr" as const,
    htmlLang: "tr",
    meta: {
      title:
        "Muhammed Nasen — Özel web sistemleri, WhatsApp otomasyonu ve yapay zeka araçları",
      description:
        "İstanbul’da bağımsız çalışan bir geliştirici olarak işletmeler ve ekipler için özel web sistemleri, WhatsApp otomasyonu ve pratik yapay zeka araçları geliştiriyorum.",
    },
    nav: {
      home: "Ana Sayfa",
      work: "Çalışmalar",
      services: "Hizmetler",
      about: "Hakkımda",
      contact: "İletişim",
      cta: "Projeni başlat",
      languageLabel: "Dil",
      languageSwitcher: "Dil seçimi",
      languageCurrent: "Geçerli dil",
      languages: {
        ar: "Arapça",
        en: "İngilizce",
        tr: "Türkçe",
      },
      switchTo: {
        ar: "Arapça diline geç",
        en: "İngilizce diline geç",
        tr: "Türkçe diline geç",
      },
      primaryNav: "Ana gezinme",
      mobileNav: "Mobil menü",
      footerNav: "Alt bilgi bağlantıları",
      themeLabel: "Tema",
      themeToLight: "Açık temaya geç",
      themeToDark: "Koyu temaya geç",
      themeLight: "Açık",
      themeDark: "Koyu",
      menu: "Menü",
      close: "Kapat",
    },
    brand: {
      name: "Muhammed Nasen",
      mark: "N",
      place: "İstanbul · Suriye",
      field: "Teknik çözümler · Otomasyon · Yapay zeka",
    },
    home: {
      eyebrow: "İstanbul · Suriye",
      status: "Yeni projeler için uygun",
      headline:
        "İşletmeler ve ekipler için özel web sistemleri, otomasyon ve yapay zeka araçları",
      headlinePrefix: "İşletmeler ve ekipler için ",
      headlineAccent: "özel web sistemleri, otomasyon ve yapay zeka araçları",
      headlineStaticBefore: "İşletmeler ve ekipler için",
      headlineRotating: [
        "özel web sistemleri",
        "WhatsApp otomasyonu",
        "yapay zeka araçları",
      ],
      headlineStaticAfter: "",
      techMarqueeLabel: "Projelerde kullanılan teknolojiler",
      showcaseAriaLabel:
        "Gerçek projelerden görsel ön izleme: Tabib klinik sistemi, wa-platform ağ geçidi ve Halid'in Dersleri",
      lead: "İstanbul’da bağımsız çalışan bir geliştirici olarak günlük manuel işleri güvenilir yazılımlara dönüştürüyorum — klinik ve yönetim panellerinden WhatsApp entegrasyonlarına ve pratik yapay zeka araçlarına kadar, doğrudan iletişim ve net kapsamla.",
      primary: "Projeni başlat",
      secondary: "Çalışmaları incele",
      servicesKicker: "Hizmetler",
      servicesTitle: "Sizin için neler geliştirebilirim",
      servicesLead:
        "Hazır kalıplar yerine ekibinizin gerçek iş akışına göre şekillenen dört net çalışma alanı.",
      servicesAllCta: "Hizmet detayları ve SSS",
      workKicker: "Seçili çalışmalar",
      workTitle: "Günlük kullanım için geliştirilen gerçek projeler",
      workLead:
        "Gerçek ortamlarda çalışmak üzere geliştirilen sistemler ve uygulamalar — klinik yönetiminden çevrimiçi mağazalara ve WhatsApp otomasyonuna kadar.",
      workAllCta: "Tüm çalışmaları gör",
      processKicker: "Çalışma süreci",
      processTitle: "İlk görüşmeden çalışan sisteme",
      processLead:
        "Kapsamda ve teslimatta sürpriz bırakmayan, net adımlara dayalı şeffaf bir süreç.",
      processSteps: [
        {
          num: "01",
          title: "İhtiyacı anlama",
          body: "Mevcut iş akışınızı, sizi yavaşlatan noktaları ve kurmak istediğiniz sistemi özetleyen kısa bir mesaj ya da görüşmeyle başlarız.",
        },
        {
          num: "02",
          title: "Net kapsamlı teklif",
          body: "Geliştirmeye başlamadan önce nelerin yapılacağını, kapsam dışı kalanları ve aşamaları içeren yazılı bir kapsam paylaşırım.",
        },
        {
          num: "03",
          title: "Düzenli demolarla geliştirme",
          body: "Projeyi aşamalar hâlinde ilerletir, çalışan ön izlemeler paylaşarak geri bildirimlerinizi erkenden sürece dâhil ederim.",
        },
        {
          num: "04",
          title: "Yayın ve takip",
          body: "Sistemi kendi sunucunuza veya barındırma hesabınıza kurup teslim ederim; ihtiyaç hâlinde yayın sonrası destek de planlanabilir.",
        },
      ],
      contactBandTitle:
        "Hayata geçirmek istediğiniz bir sistem veya iş akışı mı var?",
      contactBandBody:
        "İhtiyacınızı kısaca anlatın; projenin uygunluğunu ve nasıl başlayabileceğimizi doğrudan yanıtlayayım.",
      contactBandCta: "Projeni başlat",
    },
    work: {
      kicker: "Portföy",
      title: "Çalışmalar",
      lead: "Pratik ortamlarda çalışmak üzere geliştirilen gerçek projeler — her vaka çalışması sorunu, çözümü ve teknoloji yığınını abartısız şekilde aktarır.",
      metaDescription:
        "Muhammed Nasen'in seçili çalışmaları: Tabib klinik yönetim sistemi, çok dilli Vitrin e-ticaret mağazası, yerel WhatsApp Cloud ağ geçidi wa-platform ve Halid'in Dersleri.",
      filterLabel: "Projeleri kategoriye göre filtrele",
      filterAll: "Tümü",
      caseStudy: "Vaka çalışması",
      liveDemo: "Canlı demo",
      requestWalkthrough: "Tanıtım talep et",
      backToWork: "Çalışmalara dön",
      clientTypeLabel: "Proje türü",
      yearLabel: "Yıl",
      problemTitle: "Sorun",
      solutionTitle: "Çözüm",
      featuresTitle: "Temel özellikler",
      stackTitle: "Kullanılan teknolojiler",
      galleryTitle: "Ekran görüntüleri",
      desktopView: "Masaüstü görünümü",
      mobileView: "Mobil görünüm",
      nextProjectLabel: "Sonraki proje",
      contactCtaTitle: "Benzer bir sistem mi planlıyorsunuz?",
      contactCtaBody:
        "Çalıştırmak istediğiniz iş akışını kısaca anlatın; net bir kapsamla dönüş yapayım.",
      contactCtaButton: "Projenizi konuşalım",
      waCover: {
        badge: "Yerel ağ geçidi · Mimari özet",
        intake: "WhatsApp alımı",
        sessions: "Yalıtılmış oturumlar",
        agents: "Değiştirilebilir ajanlar",
        admin: "Yerel panel",
        policy: "Varsayılan red · Maskelenmiş sırlar",
        note: "Mimari görsel — canlı tanıtım talep üzerine",
      },
    },
    caseStudy: {
      tocLabel: "Bu sayfada",
      overview: "Genel bakış",
      scope: "Kapsam sınırları",
      inspect: "İncele",
      openImage: "Ekran görüntüsünü tam boy aç",
      lightboxLabel: "Proje ekran görüntüsü görüntüleyici",
      previousImage: "Önceki ekran görüntüsü",
      nextImage: "Sonraki ekran görüntüsü",
    },
    services: {
      kicker: "Neler sunuyorum",
      title: "Hizmetler",
      lead: "Ekibinizin gerçek iş akışına göre geliştirilen özel yazılımlar. Kalıp paketler ya da ucu açık vaatler değil — her proje net ve yazılı bir kapsamla başlar.",
      metaDescription:
        "Muhammed Nasen hizmetleri: özel web sistemleri ve yönetim panelleri, kurumsal web siteleri ve açılış sayfaları, WhatsApp ve iş otomasyonu, yapay zeka destekli iş akışı araçları.",
      forWhoLabel: "Kimler için",
      deliverablesLabel: "Neler teslim edilir",
      exampleLabel: "Portföyden örnek",
      viewCaseStudy: "Vaka çalışmasını incele",
      discussService: "Web sitenizi konuşalım",
      items: [
        {
          id: "web-systems",
          num: "01",
          title: "Özel web sistemleri ve yönetim panelleri",
          summary:
            "Klinikler, işletmeler ve ekipler için kayıtları, yetkileri ve raporları tek ekranda toplayan operasyonel sistemler.",
          forWho:
            "Günlük operasyonlarını dağınık tablolar veya kâğıt kayıtlarla yürüten ve kendi iş akışına uygun tek bir sistem arayan klinikler, sağlık merkezleri, işletmeler ve ekipler.",
          deliverables: [
            "İhtiyaca göre tam Arapça (RTL) ve çok dilli desteği olan duyarlı web arayüzü",
            "Çok rollü yetkilendirme ve veritabanı düzeyinde sıkı veri yalıtımı",
            "Düzenli kayıt yönetimi, günlük iş akışları ve dışa aktarılabilir raporlar",
            "Kendi sunucunuza veya barındırma hesabınıza kurulum ve düzenli teslim",
          ],
          exampleSlug: "tabib",
          exampleTitle: "Tabib — Klinik ve sağlık merkezi yönetim sistemi",
        },
        {
          id: "websites",
          num: "02",
          title: "Web siteleri ve açılış sayfaları",
          summary:
            "Çalışmalarınızı net biçimde anlatan ve müşterilerin size ulaşmasını kolaylaştıran hızlı, çok dilli web siteleri.",
          forWho:
            "Hizmetlerini ve çalışmalarını gereksiz karmaşıklık olmadan, güven veren ve modern bir web arayüzüyle sunmak isteyen işletmeler, ofisler ve bağımsız uzmanlar.",
          deliverables: [
            "Mobil ve masaüstü ekranlarda sorunsuz çalışan duyarlı tasarım",
            "Çok dilli yapı (Arapça, İngilizce, Türkçe) ile açık ve koyu tema desteği",
            "Anlaşılır içerik hiyerarşisi, hızlı yükleme ve temel arama motoru (SEO) ayarları",
            "Doğrudan iletişim kanalları ile kendi alan adınız ve sunucunuz üzerinde yayın",
          ],
          exampleSlug: null,
          exampleTitle: null,
        },
        {
          id: "whatsapp-automation",
          num: "03",
          title: "WhatsApp ve iş süreçleri otomasyonu",
          summary:
            "Tekrarlayan manuel işleri azaltan ve müşteri görüşmelerini düzene sokan WhatsApp Cloud ağ geçitleri ve entegrasyonlar.",
          forWho:
            "Her gün yoğun WhatsApp mesajları yöneten veya birden fazla araç arasında manuel veri taşıyan, bunun yerine kararlı ve düzenli bir akış kurmak isteyen ekipler ve işletmeler.",
          deliverables: [
            "Resmî WhatsApp Cloud API üzerinden mesaj alımı, yönlendirme ve tekilleştirme",
            "Kanal ve gönderene göre yalıtılmış oturumlarla temiz konuşma bağlamı",
            "WhatsApp’ı veritabanınıza veya mevcut iç sistemlerinize bağlayan özel entegrasyonlar",
            "Kendi bilgisayarınızda veya sunucunuzda çalışan, gizli anahtarları koruyan yerel yönetim paneli",
          ],
          exampleSlug: "wa-platform",
          exampleTitle: "wa-platform — Yerel WhatsApp Cloud ağ geçidi",
        },
        {
          id: "ai-tools",
          num: "04",
          title: "İş akışları için yapay zeka araçları ve ajanları",
          summary:
            "Ön değerlendirme, yanıt hazırlama ve sonraki adımları hızlandıran; yetki sınırları açıkça tanımlanmış yapay zeka ajanları.",
          forWho:
            "Veri kontrolünden ödün vermeden ve sınırsız yetkiler açmadan günlük iş akışlarında yapay zekadan pratik biçimde yararlanmak isteyen işletmeler ve ekipler.",
          deliverables: [
            "Ajanın rolünün ve okuyabileceği ya da çalıştırabileceği işlemlerin açıkça tanımlanması",
            "Varsayılan olarak reddeden yetki modeli ve yalıtılmış oturum bağlamı",
            "Mevcut kanallarınıza veya araçlarınıza bağlanan değiştirilebilir mimari",
            "Günlük kullanıma geçmeden önce gerçek senaryolarla uygulamalı doğrulama",
          ],
          exampleSlug: "wa-platform",
          exampleTitle:
            "wa-platform — Sıkı yetkili, değiştirilebilir yapay zeka ajanları",
        },
      ],
      faqKicker: "Sıkça sorulan sorular",
      faqTitle: "Başlamadan önce merak edilenler",
      faqLead:
        "Süreç, zamanlama, dil desteği, teslimat ve yayın sonrası takip hakkında net yanıtlar.",
      faq: [
        {
          q: "Bir proje nasıl başlar?",
          a: "İletişim sayfasından mevcut iş akışınızı ve kurmak istediğiniz sistemi kısaca yazın. Detayları inceleyip gerekirse açıklayıcı sorular sorarım; ardından geliştirmeye başlamadan önce net ve yazılı bir kapsam üzerinde anlaşırız.",
        },
        {
          q: "Bir projenin tamamlanması ne kadar sürer?",
          a: "Süre, projenin kapsamına ve detaylarına göre gereksinimler netleştikten sonra belirlenir. Önceden ezbere bir süre vermek yerine, başlamadan önce gerçekçi aşamalar ve düzenli demo takvimi üzerinde yazılı olarak anlaşırız.",
        },
        {
          q: "Hangi dillerde iletişim ve arayüz desteği sunuyorsunuz?",
          a: "Arapça, İngilizce ve Türkçe olarak doğrudan iletişim kuruyorum. Arayüzleri de kullanıcılarınıza göre tam Arapça (RTL), İngilizce, Türkçe veya çok dilli olarak geliştirebiliyorum.",
        },
        {
          q: "Barındırma ve proje teslimi nasıl yapılır?",
          a: "Sistem kendi barındırma hesabınıza veya sunucunuza kurulur — wa-platform gibi yerel araçlarda ise doğrudan kendi bilgisayarınızda çalıştırılır. Erişim bilgileri, kurulum ayarları ve özel projelerde kararlaştırılan şekilde kaynak kod düzenli biçimde teslim edilir.",
        },
        {
          q: "Yayın sonrasında destek sağlanıyor mu?",
          a: "Evet. Yayın sonrası düzenlemeler, hata giderme veya sonraki aşama eklemeleri ekibinizin ihtiyacına göre planlanabilir; kapsamı ve koşulları baştan açıkça belirlenir.",
        },
      ],
      ctaTitle: "Projenizin kapsamını birlikte netleştirelim mi?",
      ctaBody:
        "Şu an nasıl çalıştığınızı ve neyi otomatikleştirmek ya da kurmak istediğinizi kısaca paylaşın; net bir ilk adımla dönüş yapayım.",
      ctaButton: "Projeni başlat",
      ctaSecondary: "Seçili çalışmaları gör",
    },
    about: {
      kicker: "Muhammed Nasen",
      title: "Hakkımda",
      lead: "İstanbul’da bağımsız çalışan bir geliştiriciyim; gerçek günlük işlerde kullanılmak üzere özel web sistemleri, WhatsApp otomasyonu ve pratik yapay zeka araçları geliştiriyorum.",
      metaDescription:
        "Muhammed Nasen hakkında: İstanbul merkezli bağımsız geliştirici; Arapça, İngilizce ve Türkçe iletişimle özel web sistemleri, WhatsApp entegrasyonları ve yapay zeka araçları.",
      bioTitle: "Ben kimim",
      p1: "Ben Muhammed Nasen, İstanbul’da bağımsız çalışan Suriyeli bir yazılım geliştiricisiyim. Günlük iş akışlarına sorunsuz oturan özel web sistemleri, WhatsApp ve iş otomasyonu çözümleri ile pratik yapay zeka araçları geliştiriyorum.",
      p2: "Gerçek bir operasyonel sorunu çözen, sınırları net yazılımlar kurmaya odaklanıyorum — Tabib gibi çok rollü bir klinik yönetim sistemi, Halid’in Dersleri gibi iki dilli etkileşimli bir öğrenme uygulaması ya da wa-platform gibi yerel çalışan bir WhatsApp Cloud ağ geçidi.",
      p3: "Birlikte çalıştığımızda sistemi tasarlayan, geliştiren ve yayına alan kişiyle doğrudan iletişim kurarsınız — aracı katmanlar ya da abartılı vaatler olmadan; güvenlik, sadelik ve sürdürülebilirlik odağıyla.",
      profileTitle: "Kısaca",
      locationLabel: "Konum",
      locationValue: "İstanbul · Suriye",
      languagesLabel: "İletişim dilleri",
      languagesValue: "Arapça · İngilizce · Türkçe",
      modeLabel: "Çalışma biçimi",
      modeValue: "Bağımsız ve doğrudan çalışma",
      linksTitle: "Doğrudan bağlantılar",
      emailLabel: "E-posta",
      facebookLabel: "Facebook",
      howKicker: "Çalışma yaklaşımı",
      howTitle: "Nasıl çalışıyorum",
      howLead:
        "Her projeyi şeffaf, öngörülebilir ve gerçekten faydalı tutan dört temel ilke.",
      principles: [
        {
          num: "01",
          title: "Koddan önce netlik",
          body: "Önce mevcut iş akışınızı ve kısıtlarınızı anlar, gereksiz özellikler eklemeden asıl sorunu çözen yapıyı öneririm.",
        },
        {
          num: "02",
          title: "Yazılı ve net kapsam",
          body: "Geliştirmeye geçmeden önce teslim edilecekleri, sınırları ve aşamaları yazılı olarak netleştiririz; beklentiler ilk günden aynı hizada olur.",
        },
        {
          num: "03",
          title: "Düzenli çalışan demolar",
          body: "Süreç boyunca çalışır durumdaki sürümleri düzenli olarak paylaşırım; böylece geri bildirim ve düzeltmeler en sona kalmaz.",
        },
        {
          num: "04",
          title: "Arapça, İngilizce ve Türkçe iletişim",
          body: "Sizin ve ekibinizin rahat ettiği dilde doğrudan iletişim kurar, ihtiyaç hâlinde RTL ve çok dilli arayüzler geliştiririm.",
        },
      ],
      techKicker: "Teknolojiler",
      techTitle: "Kullandığım teknolojiler",
      techLead:
        "Portföyde yer alan projelerde aktif olarak kullanılan araçlar ve teknolojiler.",
      techGroups: [
        {
          id: "interfaces",
          title: "Arayüzler ve web uygulamaları",
        },
        {
          id: "backend",
          title: "Arka uç, veri ve entegrasyonlar",
        },
      ],
      techWorkLink: "Bu teknolojileri gerçek projelerde incele",
      ctaTitle: "Konuşmak istediğiniz bir proje mi var?",
      ctaBody:
        "İhtiyaç duyduğunuz sistem veya iş akışını kısaca anlatın; net bir ilk adımla size dönüş yapayım.",
      ctaButton: "İletişime geç",
    },
    contact: {
      title: "İletişim",
      metaDescription:
        "Web sistemi, web sitesi, WhatsApp otomasyonu veya yapay zeka aracı için Muhammed Nasen ile iletişime geçin.",
      kicker: "Doğrudan iletişim",
      status: "Yeni projeler için uygun",
      headline: "Projeniz hakkında konuşmaya başlayalım",
      lead: "Mevcut iş akışınızı veya kurmak istediğiniz yapıyı anlatın — web sistemi, web sitesi, WhatsApp otomasyonu ya da yapay zeka aracı.",
      responsePromise:
        "Her mesajı kendim okuyor, makul bir süre içinde net bir kapsam veya sonraki adımla dönüş yapıyorum.",
      channelsTitle: "Doğrudan kanallar",
      emailLabel: "Doğrudan e-posta",
      emailNote:
        "Ayrıntılı proje özetleri veya gereksinim paylaşımı için en uygun kanal.",
      emailAction: "E-posta uygulamasını aç",
      copy: "Adresi kopyala",
      copied: "Adres kopyalandı",
      whatsappLabel: "WhatsApp",
      whatsappTitle: "Doğrudan WhatsApp sohbeti",
      whatsappNote:
        "Hızlı sorular veya kısa bir wa-platform tanıtımı planlamak için.",
      whatsappCta: "WhatsApp üzerinden yazın",
      whatsappAriaLabel:
        "Muhammed Nasen ile yeni sekmede WhatsApp sohbeti başlat",
      whatsappGreeting:
        "Merhaba Muhammed, bir teknik proje hakkında görüşmek istiyorum.",
      guideTitle: "Daha net dönüş yapabilmem için",
      guideItems: [
        "Mevcut düzeniniz ve çözmek istediğiniz sorun hakkında kısa bir özet.",
        "Sistem çalışmaya başladığında beklediğiniz pratik sonuç.",
        "Varsa bağlanması gereken mevcut araçlar veya tercih edilen zamanlama.",
      ],
      formKicker: "İletişim formu",
      formTitle: "Proje ayrıntılarını gönderin",
      formSubtitle:
        "Mesajınız doğrudan gelen kutuma ulaşır; aşağıda belirttiğiniz e-posta adresinden dönüş yaparım.",
      name: "Adınız",
      namePh: "Adınız soyadınız",
      email: "E-posta adresiniz",
      emailPh: "you@example.com",
      projectType: "Proje türü",
      projectTypeOptional: "İsteğe bağlı",
      projectTypePh: "Proje türü seçin",
      projectTypes: {
        webSystem: "Web sistemi",
        website: "Web sitesi",
        whatsappAutomation: "WhatsApp otomasyonu",
        aiTool: "Yapay zeka aracı",
        other: "Diğer",
      },
      subject: "Konu",
      subjectOptional: "İsteğe bağlı",
      subjectPh: "Örn. Web sistemi veya wa-platform",
      message: "Proje ayrıntıları veya mesaj",
      messagePh: "Mevcut sistemi ve çalıştırmak istediğiniz süreci anlatın.",
      messageHint: "10 ile 5.000 karakter arası.",
      submit: "Mesajı gönder",
      submitting: "Gönderiliyor…",
      sentTitle: "Mesajınız gönderildi",
      sentBody:
        "Ulaştığınız için teşekkürler. Mesajınız elime ulaştı, yakında dönüş yapacağım.",
      opened:
        "E-posta uygulamanız açılmalıdır. Hiçbir şey açılmazsa yukarıdaki adrese doğrudan yazabilirsiniz.",
      fallbackTitle: "Doğrudan web gönderimi henüz etkin değil",
      fallbackBody:
        "Mesajınızla hazır bir taslağı e-posta uygulamanızda açtım. Otomatik açılmadıysa aşağıdaki düğmeyi kullanabilir veya doğrudan e-posta gönderebilirsiniz.",
      fallbackCta: "Taslağı e-posta uygulamasında aç",
      errorName: "Lütfen adınızı girin (en az 2 karakter).",
      errorEmail: "Lütfen geçerli bir e-posta adresi girin.",
      errorMessage: "Lütfen en az 10 karakterlik bir mesaj yazın.",
      errorMessageLong: "Mesaj çok uzun (en fazla 5.000 karakter).",
      errorRateLimit:
        "Kısa süre içinde çok fazla mesaj gönderildi. Lütfen biraz bekleyip tekrar deneyin veya doğrudan e-posta gönderin.",
      errorGeneric:
        "Mesajınız şu an gönderilemedi. Tekrar deneyebilir veya e-posta uygulamanız üzerinden doğrudan gönderebilirsiniz.",
      github: "GitHub",
    },
    assistant: {
      launcherLabel: "Asistana sor",
      launcherAriaOpen: "Muhammed’in otomatik asistanını aç",
      launcherAriaClose: "Muhammed’in otomatik asistanını kapat",
      name: "Muhammed’in asistanı",
      badge: "Otomatik asistan",
      dialogLabel: "Muhammed’in otomatik asistan sohbeti",
      newChat: "Yeni sohbet",
      close: "Kapat",
      welcomeTitle: "Hoş geldiniz, nasıl yardımcı olabilirim?",
      welcomeBody:
        "Yalnızca bu sitenin içeriğine dayanarak yanıt veriyorum: hizmetler, çalışma süreci, SSS ve portföy projeleri.",
      quickPromptsLabel: "Hızlı başlangıç soruları",
      quickPrompts: [
        "Neler geliştiriyorsunuz?",
        "Bir projeye nasıl başlarız?",
        "Çalışmalarını göster",
      ],
      messagesLabel: "Sohbet geçmişi",
      youLabel: "Siz",
      thinking: "Yanıt hazırlanıyor…",
      relatedProjects: "İlgili projeler",
      viewProject: "Projeyi incele",
      continueContact: "İletişim formundan devam et",
      continueContactHint:
        "Sorularınızın kısa özeti iletişim formuna otomatik aktarılır.",
      inputLabel: "Asistana sorunuzu yazın",
      inputPlaceholder: "Hizmetler, süreç veya projeler hakkında sorun…",
      send: "Gönder",
      composerHint: "Göndermek için Enter · Yeni satır için Shift+Enter",
      charCountAria: "Karakter sayısı",
      fallbackUnavailable:
        "Asistan şu an geçici olarak kullanılamıyor. İletişim formu üzerinden doğrudan devam edebilirsiniz.",
      fallbackRateLimited:
        "Geçici mesaj sınırına ulaştınız. Kısa bir süre bekleyebilir veya iletişim formundan devam edebilirsiniz.",
      fallbackDisabled:
        "Otomatik asistan şu an etkin değil. İletişim formu üzerinden doğrudan ulaşabilirsiniz.",
    },
    footer: {
      rights: "Muhammed Nasen",
      note: "Bağımsız çalışma — uydurma müşteri yorumları yok.",
      backToTop: "Yukarı dön",
    },
    notFound: {
      title: "Sayfa bulunamadı",
      description:
        "Aradığınız bağlantı mevcut değil veya taşınmış olabilir. Ana sayfaya dönebilir ya da çalışmaları inceleyebilirsiniz.",
      home: "Ana Sayfa",
    },
  },
} as const;

export type Dictionary = (typeof dictionary)[Locale];

export function t(locale: Locale): Dictionary {
  return dictionary[locale];
}
