import type { Locale } from "@/lib/i18n";

export type Localized<T = string> = Record<Locale, T>;

export type ProjectTagId =
  | "web-app"
  | "healthcare"
  | "education"
  | "automation"
  | "ai-agents";

export type ProjectTag = {
  id: ProjectTagId;
  label: Localized<string>;
};

export type ProjectFeature = {
  title: Localized<string>;
  body: Localized<string>;
};

export type ProjectScopeLimits = {
  title: Localized<string>;
  items: Localized<readonly string[]>;
};

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  device: "desktop" | "mobile";
  alt: Localized<string>;
  caption?: Localized<string>;
};

export type ProjectImages = {
  /** Real screenshot cover, or null when using a branded illustration component. */
  cover: ProjectImage | null;
  /** Branded illustration key when no real screenshot exists. */
  brandedCover?: "wa-platform";
  /** Static image path under public/ used for OpenGraph social previews. */
  ogImage: string;
  /** Localized accessible description of the cover visual. */
  coverAlt: Localized<string>;
  /** Desktop and mobile gallery screenshots shown on the case study page. */
  gallery: readonly ProjectImage[];
};

export type Project = {
  slug: string;
  title: Localized<string>;
  summary: Localized<string>;
  tags: readonly ProjectTag[];
  clientType: Localized<string>;
  year?: string;
  problem: Localized<string>;
  solution: Localized<string>;
  features: readonly ProjectFeature[];
  scopeLimits?: ProjectScopeLimits;
  techStack: readonly string[];
  liveUrl?: string;
  liveLabel: Localized<string>;
  demoNote?: Localized<string>;
  browserLabel: string;
  images: ProjectImages;
  featured: boolean;
  order: number;
};

const TAGS: Record<ProjectTagId, ProjectTag> = {
  "web-app": {
    id: "web-app",
    label: {
      ar: "تطبيق ويب",
      en: "Web app",
      tr: "Web uygulaması",
    },
  },
  healthcare: {
    id: "healthcare",
    label: {
      ar: "أنظمة طبية",
      en: "Healthcare",
      tr: "Sağlık",
    },
  },
  education: {
    id: "education",
    label: {
      ar: "تعليم تفاعلي",
      en: "Education",
      tr: "Eğitim",
    },
  },
  automation: {
    id: "automation",
    label: {
      ar: "أتمتة وواتساب",
      en: "WhatsApp automation",
      tr: "WhatsApp otomasyonu",
    },
  },
  "ai-agents": {
    id: "ai-agents",
    label: {
      ar: "ذكاء اصطناعي",
      en: "AI agents",
      tr: "Yapay zeka ajanları",
    },
  },
};

export const projects: readonly Project[] = [
  {
    slug: "tabib",
    order: 1,
    featured: true,
    title: {
      ar: "طبيب",
      en: "Tabib",
      tr: "Tabib",
    },
    summary: {
      ar: "نظام عربي لإدارة العيادات والمراكز الطبية بصلاحيات متعددة الأدوار.",
      en: "An Arabic clinic and medical facility management system with multi-role workflows.",
      tr: "Çok rollü iş akışlarına sahip Arapça klinik ve sağlık merkezi yönetim sistemi.",
    },
    tags: [TAGS.healthcare, TAGS["web-app"]],
    clientType: {
      ar: "نظام إدارة عيادات ومراكز طبية",
      en: "Clinic & medical facility platform",
      tr: "Klinik ve sağlık merkezi platformu",
    },
    problem: {
      ar: "تعتمد كثير من العيادات والمراكز الطبية على سجلات ورقية أو جداول متفرقة بين الاستقبال والطبيب والمخبر والصيدلية، ما يؤدي إلى تكرار إدخال البيانات وصعوبة متابعة الملف الطبي للمريض أو ضبط صلاحيات كل دور.",
      en: "Many clinics and medical centers still rely on paper charts or disconnected spreadsheets across reception, doctors, labs, and pharmacies—causing duplicate data entry, fragmented patient histories, and weak role boundaries.",
      tr: "Birçok klinik ve sağlık merkezi; resepsiyon, doktor, laboratuvar ve eczane arasında hâlâ kâğıt kayıtlar veya kopuk tablolar kullanıyor. Bu da veri tekrarına, dağınık hasta geçmişine ve zayıf yetki sınırlarına yol açıyor.",
    },
    solution: {
      ar: "منصة واحدة بواجهة عربية تجمع مسار المريض والمنشأة الطبية من لحظة الحجز والاستقبال حتى المعاينة الطبية والوصفات والتحاليل والأشعة والتقارير المالية، مع فصل صارم للصلاحيات بين الأدوار على مستوى قاعدة البيانات.",
      en: "A unified Arabic-first platform connecting reception and waiting queues with doctor consultations, lab and radiology orders, pharmacy dispensing, inventory, and billing—backed by strict database-level role isolation.",
      tr: "Resepsiyon ve bekleme sıralarını doktor muayeneleri, laboratuvar ve radyoloji istemleri, eczane, stok ve faturalandırma ile tek bir Arapça arayüzde birleştiren; veritabanı düzeyinde rol yalıtımına sahip bütünleşik bir platform.",
    },
    features: [
      {
        title: {
          ar: "الاستقبال والمواعيد وقوائم الانتظار",
          en: "Reception, bookings & waiting queues",
          tr: "Resepsiyon, randevu ve sıra yönetimi",
        },
        body: {
          ar: "تنظيم حجوزات المرضى، إدارة طوابير الانتظار اليومية، وتوجيه الحالات بين العيادات والأقسام بسلاسة.",
          en: "Manage appointments, daily waiting queues, and patient routing across clinic departments.",
          tr: "Hasta randevularını, günlük bekleme sıralarını ve poliklinik yönlendirmelerini tek ekrandan yönetme.",
        },
      },
      {
        title: {
          ar: "ملف المريض والمعاينات السريرية",
          en: "Patient dossier & clinical encounters",
          tr: "Hasta dosyası ve klinik muayene şablonları",
        },
        body: {
          ar: "ملف طبي موحّد لكل مريض مع قوالب معاينة مخصّصة لعدة اختصاصات طبية وسجل واضح للزيارات والوصفات.",
          en: "A unified medical record per patient with structured specialty consultation templates and visit histories.",
          tr: "Her hasta için bütünleşik tıbbi kayıt, farklı uzmanlık alanlarına yönelik yapılandırılmış muayene şablonları ve ziyaret geçmişi.",
        },
      },
      {
        title: {
          ar: "المخبر والأشعة والصيدلية",
          en: "Lab, radiology & pharmacy workflows",
          tr: "Laboratuvar, radyoloji ve eczane akışları",
        },
        body: {
          ar: "ربط مباشر لطلبات التحاليل والصور الشعاعية وصرف الأدوية داخل المنشأة ضمن مسار عمل واحد.",
          en: "Connected workflows for lab orders and results, imaging requests, and prescription dispensing inside the facility.",
          tr: "Tetkik istemleri ve sonuçları, görüntüleme talepleri ve reçete süreçleri için tesis içi bağlantılı iş akışı.",
        },
      },
      {
        title: {
          ar: "إدارة المنشأة والمالية والمخزون",
          en: "Facility operations, finance & inventory",
          tr: "Tesis yönetimi, finans ve stok",
        },
        body: {
          ar: "إدارة الأقسام والكادر الطبي واللوازم والمخزون، إلى جانب الفواتير والتقارير المالية وتصدير ملفات PDF وExcel.",
          en: "Staff assignments, department setup, supplies and inventory tracking, billing, and PDF/Excel report exports.",
          tr: "Personel ve bölüm yönetimi, malzeme ve stok takibi, faturalandırma ile PDF ve Excel rapor dışa aktarımı.",
        },
      },
      {
        title: {
          ar: "بوابة للمريض وسجل الوصول",
          en: "Patient portal & access log",
          tr: "Hasta portalı ve erişim günlüğü",
        },
        body: {
          ar: "وصول منظّم للمريض إلى ملفه الطبي ومواعيده، مع سجل يوثّق عمليات الاطلاع على الملف لحماية الخصوصية.",
          en: "Structured patient access to visits and records, paired with a dossier access log to support medical privacy.",
          tr: "Hastaların kendi kayıtlarına düzenli erişimi ve tıbbi gizliliği destekleyen dosya erişim günlüğü.",
        },
      },
      {
        title: {
          ar: "صلاحيات دقيقة وعزل بيانات",
          en: "Database-enforced role security",
          tr: "Veritabanı düzeyinde rol güvenliği",
        },
        body: {
          ar: "فصل كامل للأدوار داخل كل منشأة مع سياسات أمان على مستوى الصفوف في قاعدة البيانات (PostgreSQL RLS).",
          en: "Strict role separation across facility staff and patients backed by PostgreSQL Row-Level Security (RLS).",
          tr: "PostgreSQL Satır Düzeyinde Güvenlik (RLS) ile desteklenen sıkı rol ayrımı ve veri yalıtımı.",
        },
      },
    ],
    techStack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Row-Level Security"],
    liveUrl: "https://playful-lavender-octopus-00.hostingersite.com/",
    liveLabel: {
      ar: "جرّب النسخة التجريبية",
      en: "Try live demo",
      tr: "Canlı demoyu aç",
    },
    demoNote: {
      ar: "نسخة تجريبية عامة ببيانات وهمية وحسابات دخول جاهزة على شاشة تسجيل الدخول، تُعاد تهيئة بياناتها تلقائياً كل يوم.",
      en: "Public demo with sample (fake) data and shared demo accounts available directly on the login screen. Demo data resets automatically every day.",
      tr: "Örnek (sahte) veriler ve giriş ekranında hazır paylaşımlı demo hesapları içeren herkese açık demo sürümü. Demo verileri her gün otomatik olarak sıfırlanır.",
    },
    browserLabel: "tabib · demo",
    images: {
      cover: {
        src: "/work/tabib/dashboard.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        alt: {
          ar: "لوحة عمل الطبيب في نظام طبيب وتعرض المريض الحالي في الغرفة وقائمة مواعيد اليوم والنتائج الجاهزة للمراجعة",
          en: "Doctor workspace dashboard in Tabib showing the active patient in room, today's queue and appointments, and lab/imaging results ready for review",
          tr: "Tabib doktor çalışma paneli: odadaki aktif hasta, günün randevu ve sıra listesi ile incelemeye hazır tetkik sonuçları",
        },
        caption: {
          ar: "لوحة عمل الطبيب: متابعة المريض الحالي في الغرفة، قائمة اليوم والانتظار، والمهام والنتائج المخبرية والشعاعية الجاهزة للمراجعة.",
          en: "Doctor workspace dashboard: active in-room patient, today's queue and appointments, and clinical tasks and results ready for review.",
          tr: "Doktor çalışma paneli: odadaki aktif hasta, günün sıra ve randevu listesi ile incelemeye hazır tetkik sonuçları.",
        },
      },
      ogImage: "/work/tabib/dashboard.webp",
      coverAlt: {
        ar: "لوحة عمل الطبيب في نظام طبيب لإدارة العيادات والمراكز الطبية",
        en: "Doctor workspace dashboard of the Tabib clinic management platform",
        tr: "Tabib klinik yönetim platformunun doktor çalışma paneli",
      },
      gallery: [
        {
          src: "/work/tabib/dashboard.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "لوحة عمل الطبيب في نظام طبيب مع المريض الحالي وقائمة اليوم والمهام والنتائج الحرجة",
            en: "Tabib doctor workspace dashboard displaying the active patient, today's appointments and queue, tasks, and critical lab/radiology alerts",
            tr: "Aktif hasta, günün randevu ve bekleme sırası, görevler ile kritik tetkik uyarılarını gösteren Tabib doktor çalışma paneli",
          },
          caption: {
            ar: "لوحة عمل الطبيب — المريض الحالي في الغرفة، قائمة مواعيد وانتظار اليوم، ونتائج التحاليل والأشعة الجاهزة للمراجعة.",
            en: "Doctor dashboard — active in-room patient, today's queue and appointments, and lab/imaging results ready for review.",
            tr: "Doktor paneli — odadaki aktif hasta, günün sıra ve randevu listesi ile incelemeye hazır laboratuvar ve görüntüleme sonuçları.",
          },
        },
        {
          src: "/work/tabib/patient-record.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "ملف المريض الطبي في نظام طبيب ويعرض التشخيصات والخط الزمني للزيارات والعلامات الحيوية والتنبيهات",
            en: "Patient medical record in Tabib showing recorded diagnoses, chronological visit timeline, vital signs, clinical notes, and medications tabs",
            tr: "Kayıtlı tanılar, kronolojik ziyaret akışı, yaşamsal bulgular ve klinik notları gösteren Tabib hasta tıbbi dosyası",
          },
          caption: {
            ar: "ملف المريض الموحّد — التشخيصات المسجّلة، الخط الزمني للزيارات والعلامات الحيوية، وتبويبات الأدوية واللقاحات والوصول الطارئ.",
            en: "Unified patient medical record — recorded diagnoses, chronological visit timeline with vitals, medications and vaccinations tabs, and emergency access.",
            tr: "Bütünleşik hasta dosyası — kayıtlı tanılar, yaşamsal bulgularla kronolojik ziyaret akışı, ilaç ve aşı sekmeleri ile acil erişim.",
          },
        },
        {
          src: "/work/tabib/reception.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "لوحة عمل الاستقبال في نظام طبيب وتعرض حجوزات اليوم وحالة الغرف والعيادات وأعداد المنتظرين",
            en: "Reception workspace in Tabib showing clinic room occupancy and waiting queue counts across departments alongside today's appointments",
            tr: "Bölümlere göre poliklinik oda doluluğu ve bekleme sayılarıyla günün randevularını gösteren Tabib resepsiyon ekranı",
          },
          caption: {
            ar: "الاستقبال والمواعيد — حالة الغرف والعيادات وأعداد المنتظرين حسب الأقسام إلى جانب جدول حجوزات اليوم وحجز الأدوار.",
            en: "Reception & appointments — live clinic room status and waiting counts across departments alongside today's bookings.",
            tr: "Resepsiyon ve randevular — bölümler genelinde canlı poliklinik oda durumu, bekleme sıraları ve günün randevu listesi.",
          },
        },
        {
          src: "/work/tabib/finance.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "شاشة الإدارة المالية والصندوق في نظام طبيب مع ملخص الوردية وأدراج العملات وفواتير المرضى والتحصيل",
            en: "Finance and cashbox screen in Tabib showing shift balances, multi-currency cash drawers, and the patient billing and collection table",
            tr: "Vardiya özeti, çoklu para birimli kasa çekmeceleri ve hasta fatura tahsilat tablosunu gösteren Tabib finans ve kasa ekranı",
          },
          caption: {
            ar: "الإدارة المالية والصندوق — ملخص وردية الصندوق وأدراج العملات المتعددة، وجدول فواتير المرضى والتحصيل والخزينة.",
            en: "Finance & cashbox — shift summary, multi-currency drawers, and patient invoicing, collections, and treasury tabs.",
            tr: "Finans ve kasa yönetimi — açık vardiya özeti, çoklu para birimli kasa çekmeceleri ve hasta fatura tahsilat tablosu.",
          },
        },
        {
          src: "/work/tabib/mobile-encounter.webp",
          width: 780,
          height: 1688,
          device: "mobile",
          alt: {
            ar: "شاشة المعاينة السريرية لقسم أمراض القلب في نظام طبيب على الهاتف المحمول مع سبب الزيارة والعلامات الحيوية",
            en: "Mobile clinical encounter screen for cardiology in Tabib showing patient header, triage priority, chief complaint, and vital signs",
            tr: "Hasta başlığı, triyaj önceliği, başvuru şikâyeti ve yaşamsal bulgularla mobilde Tabib kardiyoloji klinik muayene ekranı",
          },
          caption: {
            ar: "المعاينة السريرية على الهاتف المحمول — الفرز الأولي، سبب الزيارة، والعلامات الحيوية المحسوبة تلقائياً بتصميم متجاوب.",
            en: "Clinical encounter on mobile — responsive triage priority, chief complaint, and automatically calculated vital sign indicators.",
            tr: "Mobilde klinik muayene — duyarlı arayüzde triyaj önceliği, başvuru şikâyeti ve otomatik hesaplanan yaşamsal bulgular.",
          },
        },
      ],
    },
  },
  {
    slug: "khaled-lessons",
    order: 2,
    featured: true,
    title: {
      ar: "دروس خالد",
      en: "Khaled's Lessons",
      tr: "Halid'in Dersleri",
    },
    summary: {
      ar: "لعبة ويب تفاعلية لتعليم الأطفال قراءة اللغة التركية والحساب عبر سلّم مقاطع ونجوم تقدّم.",
      en: "An interactive web app for children learning Turkish reading and counting through syllable ladders and star progress.",
      tr: "Çocuklar için hece merdivenleri ve yıldız takibiyle Türkçe okuma ve sayma öğreten etkileşimli web uygulaması.",
    },
    tags: [TAGS.education, TAGS["web-app"]],
    clientType: {
      ar: "تطبيق تعليمي تفاعلي للأطفال",
      en: "Interactive children's learning app",
      tr: "Çocuklar için etkileşimli öğrenme uygulaması",
    },
    problem: {
      ar: "يحتاج الأطفال في بداية تعلّم القراءة بالتركية إلى تدريب بصري وصوتي متدرّج يربط الحروف بالمقاطع ثم بالكلمات دون تعقيد أو تشتيت، مع واجهة يفهمها الأهل والطفل بسهولة.",
      en: "Young learners starting to read in Turkish need calm, step-by-step visual and audio practice that bridges letters, syllables, and whole words—with an interface both children and parents can follow easily.",
      tr: "Türkçe okumaya yeni başlayan çocuklar, harflerden hecelere ve kelimelere adım adım ilerleyen, dikkat dağıtmayan görsel ve sesli bir pratik ortamına ihtiyaç duyar.",
    },
    solution: {
      ar: "تطبيق ويب خفيف يقدّم «سلّم القراءة» المتدرّج من المقطع إلى الكلمة مع نطق صوتي مدمج ونجوم تقدّم لكل خطوة، إلى جانب نصوص قراءة مترجمة للعربية ودروس عدّ تفاعلية تعمل مباشرة على الهاتف والكمبيوتر.",
      en: "A lightweight browser app built around a progressive reading ladder from syllables to words with built-in pronunciation audio and per-step star rewards, alongside bilingual reading texts and interactive counting lessons.",
      tr: "Heceden kelimeye ilerleyen okuma merdiveni, yerleşik sesli telaffuz ve her adım için yıldız takibi sunan; ayrıca Arapça çevirili kısa okuma metinleri ve etkileşimli sayma dersleri içeren hafif bir tarayıcı uygulaması.",
    },
    features: [
      {
        title: {
          ar: "سلّم القراءة المتدرّج",
          en: "Progressive reading ladder",
          tr: "Aşamalı okuma merdiveni",
        },
        body: {
          ar: "12 سلّماً تفاعلياً لحرف الميم M تتدرّج من المقطع إلى الكلمة (مثل ma ثم man ثم mana) مع إبراز الحروف خطوة بخطوة.",
          en: "Twelve interactive ladders for the letter M building step by step from syllables to words (such as ma → man → mana) with tile-by-tile letter reveal.",
          tr: "M harfi için heceden kelimeye adım adım ilerleyen (ör. ma → man → mana) ve harfleri tek tek gösteren 12 etkileşimli merdiven.",
        },
      },
      {
        title: {
          ar: "نطق صوتي مدمج وتكرار فوري",
          en: "Built-in audio & instant replay",
          tr: "Yerleşik seslendirme ve tekrar",
        },
        body: {
          ar: "تشغيل نطق كل مقطع وكلمة مباشرة داخل المتصفح مع زر إعادة الاستماع وزر «أنا قرأتها!» لتسجيل الإنجاز.",
          en: "Embedded pronunciation audio for every syllable and word directly in the browser, paired with a replay control and an 'I read it!' completion button.",
          tr: "Her hece ve kelime için tarayıcıda doğrudan çalışan gömülü telaffuz sesi, tekrar dinleme düğmesi ve 'Okudum!' onay adımı.",
        },
      },
      {
        title: {
          ar: "نجوم تقدّم وتحفيز بصري",
          en: "Star progress per step",
          tr: "Adım adım yıldız ilerlemesi",
        },
        body: {
          ar: "تتبّع فوري للنجوم لكل درجة وكل سلّم (47 نجمة في درس حرف الميم) لتشجيع الطفل على إكمال التدريب.",
          en: "Immediate star rewards for every completed rung and ladder (47 stars across the letter M lesson) to keep practice motivating.",
          tr: "Tamamlanan her basamak ve merdiven için anlık yıldız ödülleri (M harfi dersinde toplam 47 yıldız) ile motivasyonu canlı tutma.",
        },
      },
      {
        title: {
          ar: "نصوص قراءة ودروس حساب",
          en: "Reading texts & counting lessons",
          tr: "Okuma metinleri ve sayma dersleri",
        },
        body: {
          ar: "نصوص تركية قصيرة مع ترجمة عربية ونطق للمقاطع عند النقر على أي كلمة، بالإضافة إلى دروس العدّ حتى 100 والعدّ القفزي (2، 5، 10).",
          en: "Short Turkish reading passages with Arabic translations and tap-to-hear word syllables, plus counting to 100 and skip-counting by 2s, 5s, and 10s.",
          tr: "Arapça çevirili ve kelimelere dokununca hece seslendirmeli kısa Türkçe metinler; ayrıca 100'e kadar sayma ve ikişer, beşer, onar ritmik sayma dersleri.",
        },
      },
      {
        title: {
          ar: "واجهة عربية وتركية ومظهر فاتح وداكن",
          en: "Arabic/Turkish UI & light/dark modes",
          tr: "Arapça/Türkçe arayüz ve açık/koyu tema",
        },
        body: {
          ar: "تبديل فوري للغة الواجهة بين العربية والتركية مع وضع فاتح وداكن وتصميم متجاوب يناسب الهاتف وسطح المكتب.",
          en: "One-tap switching between Arabic and Turkish interface languages, light and dark themes, and a mobile-friendly layout with no login required.",
          tr: "Arapça ve Türkçe arayüz dilleri arasında tek dokunuşla geçiş, açık ve koyu tema desteği ve telefon ile masaüstüne uyumlu tasarım.",
        },
      },
    ],
    techStack: ["HTML", "CSS", "JavaScript", "HTML5 Audio", "localStorage"],
    liveUrl: "https://distinct-forestgreen-mouse-02.hostingersite.com/",
    liveLabel: {
      ar: "افتح التطبيق المباشر",
      en: "Open live app",
      tr: "Canlı uygulamayı aç",
    },
    demoNote: {
      ar: "تطبيق ويب عام يعمل مباشرة في المتصفح دون الحاجة لإنشاء حساب، مع تبديل فوري بين العربية والتركية.",
      en: "Public web app that runs directly in the browser with no account required, with instant Arabic and Turkish interface switching.",
      tr: "Hesap oluşturmadan doğrudan tarayıcıda çalışan herkese açık web uygulaması; Arapça ve Türkçe arayüz arasında anında geçiş sunar.",
    },
    browserLabel: "khaled-lessons · live",
    images: {
      cover: {
        src: "/work/khaled-lessons/desktop.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        alt: {
          ar: "شاشة سلّم القراءة لحرف الميم في تطبيق دروس خالد مع عرض بطاقات الحروف والنجوم",
          en: "Letter M reading ladder screen in Khaled's Lessons showing letter tiles, star progress, and step buttons",
          tr: "Halid'in Dersleri uygulamasında harf kartları, yıldız ilerlemesi ve basamak düğmeleriyle M harfi okuma merdiveni",
        },
      },
      ogImage: "/work/khaled-lessons/desktop.webp",
      coverAlt: {
        ar: "سلّم القراءة لحرف الميم في تطبيق دروس خالد",
        en: "Letter M reading ladder in Khaled's Lessons",
        tr: "Halid'in Dersleri uygulamasında M harfi okuma merdiveni",
      },
      gallery: [
        {
          src: "/work/khaled-lessons/home.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "الشاشة الرئيسية لتطبيق دروس خالد مع تبويبي القراءة والرياضيات وقائمة الدروس",
            en: "Main screen of Khaled's Lessons with Reading and Math tabs and the lesson list",
            tr: "Okuma ve Matematik sekmeleri ile ders listesini gösteren Halid'in Dersleri ana ekranı",
          },
          caption: {
            ar: "الشاشة الرئيسية لاختيار القسم (قراءة أو رياضيات) والدروس المتاحة.",
            en: "Main launcher to choose between Reading and Math lessons.",
            tr: "Okuma ve Matematik bölümleri ile ders seçimini sunan ana ekran.",
          },
        },
        {
          src: "/work/khaled-lessons/desktop.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "حالة تفاعلية داخل سلّم القراءة بعد اختيار درجة وإكمال خطوة بنجمة",
            en: "Interactive state inside the Letter M reading ladder after completing step 1 and selecting step 2",
            tr: "İlk basamak yıldızla tamamlandıktan ve ikinci basamak seçildikten sonra okuma merdiveni görünümü",
          },
          caption: {
            ar: "حالة تفاعلية داخل سلّم حرف الميم: إكمال الدرجة الأولى بنجمة وعرض مقاطع الكلمة مع أزرار التكرار والتأكيد.",
            en: "Active reading ladder state: first rung earned a star, active word broken into letter tiles with replay and completion controls.",
            tr: "Aktif okuma merdiveni durumu: ilk basamak yıldızla tamamlandı, aktif kelime harf kartlarıyla ve tekrar/onay düğmeleriyle gösteriliyor.",
          },
        },
        {
          src: "/work/khaled-lessons/mobile.webp",
          width: 780,
          height: 1688,
          device: "mobile",
          alt: {
            ar: "عرض سلّم القراءة في تطبيق دروس خالد على شاشة الهاتف المحمول",
            en: "Letter M reading ladder in Khaled's Lessons on a mobile screen",
            tr: "Mobil ekranda Halid'in Dersleri M harfi okuma merdiveni",
          },
          caption: {
            ar: "تجربة لمس واضحة ومريحة للأطفال على شاشة الهاتف.",
            en: "Touch-friendly mobile layout designed for comfortable practice on phones.",
            tr: "Telefonlarda rahat kullanım için dokunmaya uygun mobil arayüz.",
          },
        },
      ],
    },
  },
  {
    slug: "wa-platform",
    order: 3,
    featured: true,
    title: {
      ar: "wa-platform",
      en: "wa-platform",
      tr: "wa-platform",
    },
    summary: {
      ar: "بوابة واتساب كلاود محلية — أتمتة، جلسات معزولة، ووكلاء ذكاء اصطناعي قابلة للاستبدال.",
      en: "A local WhatsApp Cloud gateway with session isolation, deny-by-default permissions, and pluggable AI agents.",
      tr: "Oturum yalıtımı, varsayılan olarak reddeden yetkiler ve değiştirilebilir yapay zeka ajanları sunan yerel WhatsApp Cloud ağ geçidi.",
    },
    tags: [TAGS.automation, TAGS["ai-agents"]],
    clientType: {
      ar: "منتج مستقل — يُبنى ويُنشر عند الطلب",
      en: "Independent product — deployed per walkthrough",
      tr: "Bağımsız ürün — kurumla birlikte kurulur",
    },
    problem: {
      ar: "ربط محادثات واتساب كلاود بأتمتة أو وكيل ذكاء اصطناعي يفرض غالباً الاعتماد على منصات سحابية مغلقة، أو تعريض لوحة الإدارة والأسرار للإنترنت، مع خطر اختلاط سياق المحادثات أو منح الوكيل صلاحيات أوسع مما يلزم.",
      en: "Connecting WhatsApp Cloud conversations to automation or an AI agent often pushes teams into opaque cloud tools, exposes admin panels or secrets, bleeds context across chats, or grants agents overly broad permissions.",
      tr: "WhatsApp Cloud görüşmelerini otomasyon veya yapay zeka ajanlarına bağlamak çoğu zaman kapalı bulut servislerine bağımlılık yaratır, yönetim panelini veya gizli anahtarları dışarıya açar ve oturum bağlamının ya da ajan yetkilerinin kontrolünü zorlaştırır.",
    },
    solution: {
      ar: "منصة عامة مكتوبة ببايثون وFastAPI تُشغَّل على جهازك أو خادمك؛ تربط واتساب كلاود بوكيل قابل للاستبدال مع جلسات معزولة وصلاحيات بالمنع الافتراضي ولوحة إدارة محلية لا تُنشر مع النفق.",
      en: "A general platform written in Python and FastAPI that runs on your machine or server: connecting WhatsApp Cloud intake to a swappable agent with isolated sessions, deny-by-default permissions, and a local admin dashboard kept off the tunnel.",
      tr: "Python ve FastAPI ile yazılmış, kendi bilgisayarınızda veya sunucunuzda çalışan genel bir platform: WhatsApp Cloud'u değiştirilebilir bir ajana bağlar; yalıtılmış oturumlar, varsayılan olarak reddeden yetkiler ve tünel üzerinden dışarıya açılmayan yerel bir yönetim paneli sunar.",
    },
    features: [
      {
        title: {
          ar: "استقبال واتساب كلاود",
          en: "WhatsApp Cloud intake",
          tr: "WhatsApp Cloud alımı",
        },
        body: {
          ar: "نقطة استقبال محلية لعقد ميتا، مع نجاح دائم نحو المنصة ومنع تكرار معرّف الرسالة.",
          en: "A local webhook for Meta’s contract, always-ack to the platform, and on-disk deduplication of message IDs.",
          tr: "Meta sözleşmesi için yerel bir webhook, platforma her zaman onay yanıtı ve mesaj kimliklerinin disk üzerinde tekilleştirilmesi.",
        },
      },
      {
        title: {
          ar: "لوحة إدارة محلية",
          en: "Local admin dashboard",
          tr: "Yerel yönetim paneli",
        },
        body: {
          ar: "الحالة، الوكلاء، التعليمات، الجلسات، الصلاحيات، واتساب، الأحداث، والإعدادات. اللوحة لا تُنشر مع النفق.",
          en: "Status, agents, instructions, sessions, permissions, WhatsApp, events, and settings. The dashboard is not exposed through the tunnel.",
          tr: "Durum, ajanlar, yönergeler, oturumlar, yetkiler, WhatsApp, olaylar ve ayarlar. Panel tünel üzerinden dışarıya açılmaz.",
        },
      },
      {
        title: {
          ar: "عزل الحسابات والجلسات",
          en: "Account and session isolation",
          tr: "Hesap ve oturum yalıtımı",
        },
        body: {
          ar: "جلسة لكل قناة ومرسل ووكيل. تعليمات بداية ومتابعة، وخمول يُغلق الجلسة بلا خلط للسياق.",
          en: "A session per channel, sender, and agent. Start and follow-up instructions; idle time closes the session so context does not bleed.",
          tr: "Her kanal, gönderen ve ajan için ayrı oturum. Başlangıç ve takip yönergeleri; bekleme süresi dolduğunda oturum kapanır ve bağlam birbirine karışmaz.",
        },
      },
      {
        title: {
          ar: "وكلاء قابلة للاستبدال",
          en: "Pluggable agents",
          tr: "Değiştirilebilir ajanlar",
        },
        body: {
          ar: "سجل وكلاء ومحوّل زمن تشغيل. يُضاف محوّل محلي أو واجهة برمجية دون فتح صلاحيات واسعة.",
          en: "An agent registry and a runtime adapter. Add a local CLI agent or an API adapter without opening wide permissions.",
          tr: "Bir ajan kaydı ve çalışma zamanı bağdaştırıcısı. Geniş yetkiler açmadan yerel bir CLI ajanı ya da API bağdaştırıcısı eklenebilir.",
        },
      },
      {
        title: {
          ar: "صلاحيات بالمنع الافتراضي",
          en: "Deny-by-default permissions",
          tr: "Varsayılan olarak reddeden yetkiler",
        },
        body: {
          ar: "لا يُمنح شيء ما لم يُصرَّح به: وكيل × مورد × عملية. النجمة تحتاج تأكيداً صريحاً.",
          en: "Nothing is granted unless named: agent × resource × action. Wildcard grants need an explicit confirm.",
          tr: "Açıkça tanımlanmadıkça hiçbir yetki verilmez: ajan × kaynak × işlem. Joker yetkiler açık onay gerektirir.",
        },
      },
      {
        title: {
          ar: "تشغيل محلي وأسرار مقنّعة",
          en: "Local run, masked secrets",
          tr: "Yerel çalışma, gizli anahtar koruması",
        },
        body: {
          ar: "البيانات على القرص، الأسرار من ملف البيئة، والسجل لا يعرض القيم. النفق يعرّض الاستقبال فقط.",
          en: "Data on disk, secrets from the env file, logs that hide values. The tunnel publishes intake only.",
          tr: "Veriler diskte tutulur, gizli anahtarlar ortam dosyasından okunur, günlükler değerleri maskeler. Tünel yalnızca mesaj alım noktasını yayınlar.",
        },
      },
    ],
    scopeLimits: {
      title: {
        ar: "ما ليست عليه هذه النسخة",
        en: "What this version is not",
        tr: "Bu sürümün kapsamadıkları",
      },
      items: {
        ar: [
          "قاعدة بيانات سحابية إلزامية",
          "تسجيل ذاتي أو تسعير عام",
          "منطق قطاعي جاهز (مواعيد، مدفوعات، متجر)",
          "لوحة إدارة مكشوفة على الإنترنت",
        ],
        en: [
          "A required cloud database",
          "Self-serve signup or public pricing",
          "Sector logic out of the box (appointments, payments, a shop)",
          "An admin console exposed on the internet",
        ],
        tr: [
          "Zorunlu bir bulut veritabanı",
          "Self-servis kayıt veya herkese açık fiyatlandırma",
          "Hazır sektör mantığı (randevu, ödeme, mağaza)",
          "İnternete açık bir yönetim konsolu",
        ],
      },
    },
    techStack: ["Python", "FastAPI", "WhatsApp Cloud API", "Local Admin"],
    liveLabel: {
      ar: "تواصل للعرض",
      en: "Request a walkthrough",
      tr: "Tanıtım talep et",
    },
    demoNote: {
      ar: "ليست خدمة سحابية عامة ولا صفحة تسجيل. تُبنى وتُنشر على جهازك أو خادمك بعد العرض والتفاهم على النطاق.",
      en: "Not a public SaaS and not a self-serve signup. For a walkthrough or a deploy on your machine or server: get in touch.",
      tr: "Herkese açık bir SaaS ya da self-servis kayıt sayfası değildir. Tanıtım veya kurulum için iletişime geçin.",
    },
    browserLabel: "wa-platform · local",
    images: {
      cover: null,
      brandedCover: "wa-platform",
      ogImage: "/work/wa-platform/og.webp",
      coverAlt: {
        ar: "مخطط توضيحي لبنية بوابة واتساب المحلية wa-platform مع الجلسات المعزولة والوكلاء ولوحة الإدارة المحلية",
        en: "Branded architectural illustration of wa-platform showing WhatsApp intake, isolated sessions, pluggable AI agents, and local admin",
        tr: "WhatsApp alımı, yalıtılmış oturumlar, değiştirilebilir yapay zeka ajanları ve yerel yönetim panelini gösteren wa-platform mimari çizimi",
      },
      gallery: [],
    },
  },
];

export function getProjects(): readonly Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): readonly Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const ordered = getProjects();
  const index = ordered.findIndex((project) => project.slug === slug);
  return ordered[(index + 1) % ordered.length];
}

export function getAllProjectTags(): readonly ProjectTag[] {
  const seen = new Map<ProjectTagId, ProjectTag>();
  for (const project of getProjects()) {
    for (const tag of project.tags) {
      if (!seen.has(tag.id)) {
        seen.set(tag.id, tag);
      }
    }
  }
  return Array.from(seen.values());
}
