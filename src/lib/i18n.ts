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
      title: "محمد نعسان — حلول تقنية، أتمتة، وذكاء اصطناعي",
      description:
        "أعمل بشكل مستقل على بناء أنظمة عملية: بوابات واتساب، أتمتة سير العمل، ووكلاء ذكاء اصطناعي قابلة للنشر.",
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
      headline: "حلول تقنية، أتمتة، وذكاء اصطناعي",
      headlinePrefix: "حلول تقنية، ",
      headlineAccent: "أتمتة، وذكاء اصطناعي",
      lead: "أعمل بشكل مستقل على بناء أنظمة تعمل حيث يعمل العمل: بوابة واتساب محلية، أتمتة للعمليات، ووكلاء يُركَّبون على سير قائم — بلا ضجيج تسويقي.",
      primary: "تواصل للعرض",
      secondary: "تعرّف على wa-platform",
      featuredKicker: "المنتج",
      featuredTitle: "wa-platform",
      featuredSubtitle: "بوابة واتساب كلاود محلية",
      featuredBody:
        "منصة استقبال وإدارة لمحادثات واتساب كلاود: لوحة محلية، عزل للحسابات، جلسات، ووكلاء ذكاء اصطناعي قابلة للاستبدال. تُبنى وتُنشر عندك — ليست تسجيلاً عاماً.",
      featuredCta: "تفاصيل المنصة",
      workKicker: "أعمال مختارة",
      workTitle: "مشاريع حقيقية تعمل على أرض الواقع",
      workLead:
        "أنظمة وتطبيقات بُنيت لاستخدام فعلي — من إدارة العيادات إلى التعليم التفاعلي وأتمتة واتساب.",
      workAllCta: "عرض كل الأعمال",
      servicesKicker: "ماذا أقدّم",
      servicesTitle: "عمل محدد، لا كتالوج وهمي",
      contactBandTitle: "إن كان لديك مسار تريد تشغيله",
      contactBandBody:
        "صف المشكلة كما هي. أردّ على البريد وأحدد إن كان العرض مناسباً.",
      contactBandCta: "syria4future@gmail.com",
    },
    work: {
      kicker: "معرض الأعمال",
      title: "أعمالي",
      lead: "مشاريع حقيقية بُنيت لتعمل في بيئات فعلية — كل دراسة حالة توضّح المشكلة، الحل، والتقنيات المستخدمة دون مبالغة.",
      metaDescription:
        "معرض أعمال محمد نعسان: نظام إدارة العيادات «طبيب»، وتطبيق «دروس خالد» التعليمي، وبوابة واتساب المحلية wa-platform.",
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
    services: {
      title: "الخدمات",
      lead: "عروض عمل، لا وحدات بيع جاهزة. كل مشروع يُحدَّد بعد فهم المسار القائم.",
      items: [
        {
          num: "01",
          title: "أتمتة مخصّصة",
          body: "ربط أنظمة متفرقة، تقليل التكرار اليدوي، ومسارات يمكن تشغيلها يومياً دون الاعتماد على جداول هشّة.",
        },
        {
          num: "02",
          title: "وكلاء ذكاء اصطناعي لسير العمل",
          body: "وكيل يقرأ السياق ويجهّز الخطوة التالية أو يرد ضمن حدود. صلاحيات واضحة، لا صندوق أسود مفتوح على ملفاتك.",
        },
        {
          num: "03",
          title: "أنظمة واتساب والصندوق الوارد",
          body: "استقبال، جلسات، توجيه، ولوحة محلية — كما في wa-platform — تُضبط على أرقامك وحساباتك.",
        },
        {
          num: "04",
          title: "حلول تقنية عامة",
          body: "بناء وتشغيل الأداة التي تحتاجها: واجهة، خدمة، أو جسر بين أنظمة. بلا منصة جاهزة بمزايا مخترعة.",
        },
      ],
      howTitle: "كيف يبدأ العمل",
      how: [
        "رسالة قصيرة تصف النظام الحالي والمطلوب.",
        "إن كان مناسباً: عرض نطاق واضح، لا وعد فضفاض.",
        "البناء والنشر عندك، مع تسليم يمكن تشغيله.",
      ],
      cta: "اكتب لي",
    },
    about: {
      title: "عنّي",
      lead: "سيرة قصيرة. لا أكثر مما هو ثابت.",
      p1: "محمد نعسان. أعمل بشكل مستقل على بناء أدوات أتمتة وذكاء اصطناعي وأنظمة تقنية عملية.",
      p2: "أعمل من سياق إسطنبول وسوريا. أهتم بأن يعمل النظام محلياً، بحدود واضحة، دون ادعاء منصة عامة لا وجود لها.",
      p3: "المنتج الملموس الذي أبنيه وأعرضه اليوم هو wa-platform: بوابة واتساب كلاود محلية مع لوحة إدارة ووكلاء قابلة للاستبدال.",
      linksTitle: "روابط ثابتة",
      emailLabel: "البريد",
      githubLabel: "غيت هب",
      facebookLabel: "حلول تقنية",
    },
    contact: {
      title: "تواصل",
      lead: "البريد هو القناة. النموذج يفتح رسالة في برنامج البريد لديك — لا خادم وهمي خلف الصفحة.",
      emailLabel: "البريد المباشر",
      copy: "نسخ العنوان",
      copied: "نُسخ العنوان",
      formTitle: "اكتب رسالة",
      name: "الاسم",
      namePh: "اسمك",
      email: "بريدك",
      emailPh: "you@example.com",
      subject: "الموضوع",
      subjectPh: "عرض · wa-platform / أتمتة / أخرى",
      message: "الرسالة",
      messagePh: "صف النظام الحالي وما تريد تشغيله.",
      submit: "فتح الرسالة في البريد",
      opened: "فُتح برنامج البريد. إن لم يظهر شيء، راسل العنوان أعلاه مباشرة.",
      errorName: "الاسم مطلوب.",
      errorEmail: "بريد صالح مطلوب.",
      errorMessage: "الرسالة مطلوبة.",
      github: "غيت هب",
    },
    footer: {
      rights: "محمد نعسان",
      note: "عمل مستقل — لا شهادات عملاء مخترعة.",
    },
    notFound: {
      title: "الصفحة غير موجودة",
      home: "الرئيسية",
    },
  },
  en: {
    dir: "ltr" as const,
    htmlLang: "en",
    meta: {
      title: "Muhammed Nasen — technical solutions, automation, and AI",
      description:
        "I work independently, building practical systems: WhatsApp gateways, workflow automation, and deployable AI agents.",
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
      headline: "Technical solutions, automation, and AI",
      headlinePrefix: "Technical solutions, ",
      headlineAccent: "automation, and AI",
      lead: "I work independently, building systems that run where the work happens: a local WhatsApp gateway, process automation, and agents that attach to an existing workflow — without the usual launch noise.",
      primary: "Request a walkthrough",
      secondary: "See wa-platform",
      featuredKicker: "Product",
      featuredTitle: "wa-platform",
      featuredSubtitle: "Local WhatsApp Cloud gateway",
      featuredBody:
        "A receive-and-manage platform for WhatsApp Cloud: local admin, account isolation, sessions, and pluggable AI agents. Built and deployed with you — not a public signup.",
      featuredCta: "Platform details",
      workKicker: "Selected work",
      workTitle: "Real projects built for daily use",
      workLead:
        "Systems and apps built to run in real settings — from clinic operations to interactive learning and WhatsApp automation.",
      workAllCta: "View all work",
      servicesKicker: "Offerings",
      servicesTitle: "Specific work, not a fake catalog",
      contactBandTitle: "If you have a path you need running",
      contactBandBody:
        "Describe the problem as it is. I reply by email and say whether a walkthrough makes sense.",
      contactBandCta: "syria4future@gmail.com",
    },
    work: {
      kicker: "Portfolio",
      title: "Work",
      lead: "Real projects built to run in practical settings — each case study outlines the problem, the solution, and the stack without hype.",
      metaDescription:
        "Selected work by Muhammed Nasen: Tabib clinic management system, Khaled's Lessons interactive reading app, and wa-platform local WhatsApp Cloud gateway.",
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
    services: {
      title: "Services",
      lead: "Offerings, not SKUs. Scope is set after the existing path is clear.",
      items: [
        {
          num: "01",
          title: "Custom automation",
          body: "Connect scattered systems, cut repeated manual work, and leave a path that can run every day without a fragile spreadsheet.",
        },
        {
          num: "02",
          title: "AI agents for business workflows",
          body: "An agent that reads context and prepares the next step or a reply — inside named limits. Not an open box on your files.",
        },
        {
          num: "03",
          title: "WhatsApp and inbox systems",
          body: "Intake, sessions, routing, and a local console — as in wa-platform — fitted to your numbers and accounts.",
        },
        {
          num: "04",
          title: "General technical solutions",
          body: "Build and run the tool you actually need: an interface, a service, or a bridge. No invented platform features.",
        },
      ],
      howTitle: "How work starts",
      how: [
        "A short note describing the current system and the need.",
        "If it fits: a clear scope, not a vague promise.",
        "Build and deploy with you, delivered in a runnable state.",
      ],
      cta: "Write to me",
    },
    about: {
      title: "About",
      lead: "A short note. Nothing beyond what is fixed.",
      p1: "Muhammed Nasen. I work independently, building automation tools, AI agents, and practical technical systems.",
      p2: "I work from an Istanbul / Syria context. I care that a system can run locally, with clear limits, without claiming a public platform that does not exist.",
      p3: "The concrete product I build and can walk through today is wa-platform: a local WhatsApp Cloud gateway with an admin dashboard and pluggable agents.",
      linksTitle: "Fixed links",
      emailLabel: "Email",
      githubLabel: "GitHub",
      facebookLabel: "Facebook",
    },
    contact: {
      title: "Contact",
      lead: "Email is the channel. The form opens a message in your mail app — there is no fake backend behind this page.",
      emailLabel: "Direct email",
      copy: "Copy address",
      copied: "Address copied",
      formTitle: "Write a message",
      name: "Name",
      namePh: "Your name",
      email: "Your email",
      emailPh: "you@example.com",
      subject: "Subject",
      subjectPh: "Walkthrough · wa-platform / automation / other",
      message: "Message",
      messagePh: "Describe the current system and what you want running.",
      submit: "Open in your mail app",
      opened: "Your mail app should open. If nothing appears, write to the address above.",
      errorName: "Name is required.",
      errorEmail: "A valid email is required.",
      errorMessage: "A message is required.",
      github: "GitHub",
    },
    footer: {
      rights: "Muhammed Nasen",
      note: "Independent work — no invented testimonials.",
    },
    notFound: {
      title: "Page not found",
      home: "Home",
    },
  },
  tr: {
    dir: "ltr" as const,
    htmlLang: "tr",
    meta: {
      title: "Muhammed Nasen — teknik çözümler, otomasyon ve yapay zeka",
      description:
        "Bağımsız çalışarak pratik sistemler geliştiriyorum: WhatsApp ağ geçitleri, iş akışı otomasyonu ve yayına alınabilir yapay zeka ajanları.",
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
      headline: "Teknik çözümler, otomasyon ve yapay zeka",
      headlinePrefix: "Teknik çözümler, ",
      headlineAccent: "otomasyon ve yapay zeka",
      lead: "Bağımsız çalışarak işin yürüdüğü yerde çalışan sistemler geliştiriyorum: yerel bir WhatsApp ağ geçidi, süreç otomasyonu ve mevcut iş akışına eklenen ajanlar — alışılmış tanıtım gürültüsü olmadan.",
      primary: "Tanıtım talep et",
      secondary: "wa-platform'u incele",
      featuredKicker: "Ürün",
      featuredTitle: "wa-platform",
      featuredSubtitle: "Yerel WhatsApp Cloud ağ geçidi",
      featuredBody:
        "WhatsApp Cloud görüşmelerini almak ve yönetmek için bir platform: yerel yönetim paneli, hesap yalıtımı, oturumlar ve değiştirilebilir yapay zeka ajanları. Sizinle birlikte kurulur ve yayına alınır — herkese açık bir kayıt sistemi değildir.",
      featuredCta: "Platform detayları",
      workKicker: "Seçili çalışmalar",
      workTitle: "Günlük kullanım için geliştirilen gerçek projeler",
      workLead:
        "Gerçek ortamlarda çalışmak üzere geliştirilen sistemler ve uygulamalar — klinik yönetiminden etkileşimli eğitime ve WhatsApp otomasyonuna kadar.",
      workAllCta: "Tüm çalışmaları gör",
      servicesKicker: "Neler sunuyorum",
      servicesTitle: "Somut işler, yapay bir katalog değil",
      contactBandTitle: "Çalıştırmak istediğiniz bir süreç varsa",
      contactBandBody:
        "Sorunu olduğu gibi anlatın. E-postayla dönüş yapar, bir tanıtımın uygun olup olmadığını belirtirim.",
      contactBandCta: "syria4future@gmail.com",
    },
    work: {
      kicker: "Portföy",
      title: "Çalışmalar",
      lead: "Pratik ortamlarda çalışmak üzere geliştirilen gerçek projeler — her vaka çalışması sorunu, çözümü ve teknoloji yığınını abartısız şekilde aktarır.",
      metaDescription:
        "Muhammed Nasen'in seçili çalışmaları: Tabib klinik yönetim sistemi, Halid'in Dersleri etkileşimli okuma uygulaması ve yerel WhatsApp Cloud ağ geçidi wa-platform.",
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
    services: {
      title: "Hizmetler",
      lead: "Hazır paketler değil, çalışma kapsamları. Her iş, mevcut süreç netleştikten sonra belirlenir.",
      items: [
        {
          num: "01",
          title: "Özel otomasyon",
          body: "Dağınık sistemleri birbirine bağlar, tekrarlayan manuel işi azaltır ve kırılgan tablolara dayanmadan her gün çalışabilecek bir akış kurar.",
        },
        {
          num: "02",
          title: "İş akışları için yapay zeka ajanları",
          body: "Bağlamı okuyup bir sonraki adımı ya da yanıtı hazırlayan, sınırları tanımlı bir ajan. Dosyalarınıza sınırsız erişen bir kara kutu değil.",
        },
        {
          num: "03",
          title: "WhatsApp ve gelen kutusu sistemleri",
          body: "wa-platform'da olduğu gibi alım, oturumlar, yönlendirme ve yerel panel — kendi numaralarınıza ve hesaplarınıza göre uyarlanır.",
        },
        {
          num: "04",
          title: "Genel teknik çözümler",
          body: "Gerçekten ihtiyaç duyduğunuz aracı kurup çalıştırmak: bir arayüz, bir servis ya da sistemler arası bir köprü. Uydurma platform özellikleri olmadan.",
        },
      ],
      howTitle: "Çalışma nasıl başlar",
      how: [
        "Mevcut sistemi ve ihtiyacı özetleyen kısa bir mesaj.",
        "Uygunsa ucu açık vaatler yerine net bir kapsam.",
        "Sizinle birlikte geliştirme ve kurulum; çalışır durumda teslim.",
      ],
      cta: "Bana yazın",
    },
    about: {
      title: "Hakkımda",
      lead: "Kısa bir not. Sabit olanın ötesinde bir şey yok.",
      p1: "Muhammed Nasen. Bağımsız çalışarak otomasyon araçları, yapay zeka ajanları ve pratik teknik sistemler geliştiriyorum.",
      p2: "İstanbul ve Suriye bağlamında çalışıyorum. Bir sistemin yerel olarak, net sınırlarla çalışabilmesini ve var olmayan herkese açık bir platform iddiası taşımamasını önemsiyorum.",
      p3: "Bugün geliştirdiğim ve tanıtımını yapabildiğim somut ürün wa-platform: yerel yönetim paneli ve değiştirilebilir ajanlara sahip bir WhatsApp Cloud ağ geçidi.",
      linksTitle: "Sabit bağlantılar",
      emailLabel: "E-posta",
      githubLabel: "GitHub",
      facebookLabel: "Facebook",
    },
    contact: {
      title: "İletişim",
      lead: "İletişim kanalı e-postadır. Form, e-posta uygulamanızda bir taslak açar — bu sayfanın arkasında sahte bir sunucu yoktur.",
      emailLabel: "Doğrudan e-posta",
      copy: "Adresi kopyala",
      copied: "Adres kopyalandı",
      formTitle: "Mesaj yazın",
      name: "Adınız",
      namePh: "Adınız soyadınız",
      email: "E-posta adresiniz",
      emailPh: "you@example.com",
      subject: "Konu",
      subjectPh: "Tanıtım · wa-platform / otomasyon / diğer",
      message: "Mesaj",
      messagePh: "Mevcut sistemi ve çalıştırmak istediğiniz süreci anlatın.",
      submit: "E-posta uygulamasında aç",
      opened: "E-posta uygulamanız açılmalıdır. Hiçbir şey açılmazsa yukarıdaki adrese doğrudan yazabilirsiniz.",
      errorName: "Ad alanı zorunludur.",
      errorEmail: "Geçerli bir e-posta adresi gereklidir.",
      errorMessage: "Mesaj alanı zorunludur.",
      github: "GitHub",
    },
    footer: {
      rights: "Muhammed Nasen",
      note: "Bağımsız çalışma — uydurma müşteri yorumları yok.",
    },
    notFound: {
      title: "Sayfa bulunamadı",
      home: "Ana Sayfa",
    },
  },
} as const;

export type Dictionary = (typeof dictionary)[Locale];

export function t(locale: Locale): Dictionary {
  return dictionary[locale];
}
