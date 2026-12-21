import type { Locale } from "@/lib/i18n";

export type Localized<T = string> = Record<Locale, T>;

export type ProjectTagId =
  | "web-app"
  | "ecommerce"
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
  ecommerce: {
    id: "ecommerce",
    label: {
      ar: "تجارة إلكترونية",
      en: "E-commerce",
      tr: "E-ticaret",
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
    slug: "qr-menu",
    order: 5,
    featured: true,
    title: { ar: "قائمة طعام ذكية ونقطة بيع QR", en: "QR menu and point of sale", tr: "QR menü ve satış noktası" },
    summary: {
      ar: "نموذج تفاعلي لقوائم ثلاثة مطاعم، مع لوحة إدارة ونقطة بيع تعملان داخل المتصفح.",
      en: "An interactive three-restaurant menu demo with a browser-based dashboard and point of sale.",
      tr: "Tarayıcıda çalışan yönetim paneli ve satış noktasıyla üç restoran için etkileşimli menü demosu.",
    },
    tags: [TAGS["web-app"], TAGS.ecommerce],
    clientType: { ar: "مشروع استعراضي للمطاعم", en: "Restaurant portfolio demo", tr: "Restoran portföy demosu" },
    problem: {
      ar: "تحتاج القوائم الرقمية إلى عرض واضح للزبون وأدوات عملية لإدارة الأصناف والطلبات والطاولات في مكان واحد.",
      en: "A digital menu needs a clear customer view and practical tools for managing items, orders, and tables together.",
      tr: "Dijital menü, müşteriye açık bir görünüm ve ürün, sipariş ile masaları birlikte yönetme araçları gerektirir.",
    },
    solution: {
      ar: "تجربة ثابتة بثلاث لغات لثلاثة مطاعم تجريبية و60 صنفًا، تضم قائمة الزبون ولوحة المطعم ونقطة البيع. تُحفظ بيانات التجربة في المتصفح دون خادم.",
      en: "A static, three-language experience for three demo restaurants and 60 items, covering the customer menu, restaurant dashboard, and POS. Demo data stays in the browser; there is no backend.",
      tr: "Üç demo restoran ve 60 ürün için üç dilli statik deneyim; müşteri menüsü, restoran paneli ve satış noktası içerir. Demo verileri tarayıcıda saklanır; sunucu tarafı yoktur.",
    },
    features: [
      { title: { ar: "قائمة الزبون", en: "Customer menu", tr: "Müşteri menüsü" }, body: { ar: "بحث وأقسام وعروض وسلة واستدعاء النادل وتقييم الخدمة.", en: "Search, categories, offers, cart, waiter call, and service ratings.", tr: "Arama, kategoriler, kampanyalar, sepet, garson çağırma ve hizmet değerlendirmesi." } },
      { title: { ar: "إدارة المطعم", en: "Restaurant dashboard", tr: "Restoran yönetim paneli" }, body: { ar: "إدارة الأصناف والأقسام والطلبات والطاولات والموظفين والمظهر والوسائط ورموز QR.", en: "Manage items, categories, orders, tables, staff, themes, media, and QR codes.", tr: "Ürünleri, kategorileri, siparişleri, masaları, personeli, temaları, medyayı ve QR kodlarını yönetme." } },
      { title: { ar: "نقطة البيع", en: "Point of sale", tr: "Satış noktası" }, body: { ar: "طلبات داخل المطعم أو خارجية أو للتوصيل، مع خصومات وحساب الباقي وفاتورة قابلة للطباعة.", en: "Dine-in, takeaway, and delivery orders, discounts, cash change, and a printable receipt.", tr: "Masada, paket ve teslimat siparişleri; indirim, para üstü hesabı ve yazdırılabilir fiş." } },
      { title: { ar: "عرض مرن", en: "Flexible presentation", tr: "Esnek görünüm" }, body: { ar: "عربية وتركية وإنجليزية، مظهر فاتح وداكن، وإمكانية تثبيت التطبيق كتطبيق ويب تقدمي.", en: "Arabic, Turkish, and English interfaces, light and dark themes, and installable PWA support.", tr: "Arapça, Türkçe ve İngilizce arayüzler, açık ve koyu tema ve yüklenebilir PWA desteği." } },
    ],
    techStack: ["HTML", "CSS", "JavaScript", "PWA"],
    liveUrl: "https://sites.muhammednasen.com/qr-menu/",
    liveLabel: { ar: "افتح النسخة التجريبية", en: "Open live demo", tr: "Canlı demoyu aç" },
    demoNote: {
      ar: "مشروع استعراضي ثابت بلا خادم؛ بيانات المطاعم والطلبات تجريبية ومحفوظة في المتصفح، والصور مُولّدة بالذكاء الاصطناعي.",
      en: "Static portfolio demo with no backend. Restaurant and order data are fictional and stored in the browser; images are AI-generated.",
      tr: "Sunucusuz statik portföy demosu. Restoran ve sipariş verileri kurgusaldır, tarayıcıda saklanır; görseller yapay zekayla üretilmiştir.",
    },
    browserLabel: "QR Smart Menu · demo",
    images: {
      cover: { src: "/work/qr-menu/home.webp", width: 1440, height: 900, device: "desktop", alt: { ar: "الصفحة الرئيسية الداكنة لقائمة QR الذكية", en: "Dark home screen of the QR restaurant menu", tr: "QR restoran menüsünün koyu ana sayfası" } },
      ogImage: "/work/qr-menu/home.webp",
      coverAlt: { ar: "الصفحة الرئيسية لقائمة طعام QR التجريبية", en: "QR restaurant menu demo home screen", tr: "QR restoran menüsü demosunun ana sayfası" },
      gallery: [
        ["home", "desktop", "الصفحة الرئيسية", "Home", "Ana sayfa"],
        ["mobile-home", "mobile", "الصفحة الرئيسية على الهاتف", "Mobile home", "Mobil ana sayfa"],
        ["mobile-menu", "mobile", "قائمة مطعم دار الزيتون", "Restaurant menu", "Restoran menüsü"],
        ["mobile-item", "mobile", "تفاصيل صنف من القائمة", "Menu item detail", "Menü ürünü ayrıntısı"],
        ["mobile-pos", "mobile", "نقطة البيع على الهاتف", "Mobile point of sale", "Mobil satış noktası"],
        ["pos", "desktop", "نقطة البيع", "Point of sale", "Satış noktası"],
        ["dashboard", "desktop", "لوحة إدارة المطعم", "Restaurant dashboard", "Restoran yönetim paneli"],
      ].map(([name, device, ar, en, tr]) => ({ src: `/work/qr-menu/${name}.webp`, width: device === "mobile" ? 780 : 1440, height: device === "mobile" ? 1688 : 900, device: device as "mobile" | "desktop", alt: { ar, en, tr }, caption: { ar, en, tr } })),
    },
  },
  {
    slug: "dar-syria",
    order: 6,
    featured: true,
    title: { ar: "دار سوريا للعقارات", en: "DAR Syria Real Estate", tr: "DAR Suriye Emlak" },
    summary: { ar: "منصة عقارية استعراضية للبحث في عقارات سورية للبيع والإيجار ومقارنتها.", en: "A portfolio real-estate platform for exploring and comparing fictional Syrian sale and rental listings.", tr: "Suriye'deki kurgusal satılık ve kiralık ilanları inceleme ve karşılaştırma amaçlı emlak demosu." },
    tags: [TAGS["web-app"]],
    clientType: { ar: "مشروع عقاري استعراضي", en: "Real-estate portfolio demo", tr: "Emlak portföy demosu" },
    problem: { ar: "يحتاج الباحث عن عقار إلى تصفية العروض ومقارنة الخيارات واستكشاف المدن من واجهة واضحة على الهاتف والحاسوب.", en: "Property seekers need to filter listings, compare options, and explore locations in a clear desktop and mobile interface.", tr: "Emlak arayanlar, masaüstü ve mobilde ilanları filtrelemeye, seçenekleri karşılaştırmaya ve konumları keşfetmeye ihtiyaç duyar." },
    solution: { ar: "تجربة ثابتة تضم 35 عقارًا تجريبيًا للبيع والإيجار، مع بحث وتصفية وترتيب ومعرض صور ومفضلة ومقارنة واستكشاف المحافظات. لا تتصل بخادم.", en: "A static demo with 35 fictional sale and rental listings, search, filters, sorting, galleries, favorites, comparison, and a governorate explorer. It has no backend.", tr: "35 kurgusal satılık ve kiralık ilan içeren statik demo; arama, filtreleme, sıralama, galeri, favoriler, karşılaştırma ve il keşfi sunar. Sunucu tarafı yoktur." },
    features: [
      { title: { ar: "بحث وتصفية", en: "Search and filters", tr: "Arama ve filtreler" }, body: { ar: "شريط جانبي لتصفية العقارات مع ترتيب النتائج حسب الحاجة.", en: "Filter sidebar and sorting controls for the listing results.", tr: "İlan sonuçları için filtre kenar çubuğu ve sıralama kontrolleri." } },
      { title: { ar: "تفاصيل ومقارنة", en: "Details and comparison", tr: "Ayrıntı ve karşılaştırma" }, body: { ar: "معرض صور لكل عقار ومفضلة ومقارنة حتى ثلاثة عقارات.", en: "Property galleries, favorites, and comparison of up to three listings.", tr: "İlan galerileri, favoriler ve üç ilana kadar karşılaştırma." } },
      { title: { ar: "استكشاف المحافظات", en: "Governorate explorer", tr: "İl keşfi" }, body: { ar: "تصفح العروض بحسب المحافظة ضمن واجهة عربية وإنجليزية وتركية تدعم الاتجاهين.", en: "Browse by governorate in Arabic, English, and Turkish with RTL and LTR layouts.", tr: "Sağdan sola ve soldan sağa düzenli Arapça, İngilizce ve Türkçe arayüzde illere göre göz atma." } },
      { title: { ar: "لوحة تجريبية", en: "Demo admin panel", tr: "Demo yönetim paneli" }, body: { ar: "تعديل عنوان العقار وسعره أو إخفاء الإعلان في تجربة محلية تدعم المظهرين الفاتح والداكن.", en: "Edit a listing's title or price, or hide it in a local demo with light and dark themes.", tr: "Açık ve koyu temalı yerel demoda ilanın başlığını veya fiyatını değiştirme ya da ilanı gizleme." } },
    ],
    techStack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://sites.muhammednasen.com/property-listings/",
    liveLabel: { ar: "افتح النسخة التجريبية", en: "Open live demo", tr: "Canlı demoyu aç" },
    demoNote: { ar: "مشروع استعراضي ثابت بلا خادم. العقارات والبيانات وهمية والصور مُولّدة بالذكاء الاصطناعي؛ ليست عروضًا حقيقية.", en: "Static portfolio demo with no backend. Listings and data are fictional, and images are AI-generated; these are not real offers.", tr: "Sunucusuz statik portföy demosu. İlanlar ve veriler kurgusaldır, görseller yapay zekayla üretilmiştir; gerçek teklifler değildir." },
    browserLabel: "DAR Syria · demo",
    images: {
      cover: { src: "/work/dar-syria/home.webp", width: 1440, height: 900, device: "desktop", alt: { ar: "الصفحة الرئيسية الداكنة لدار سوريا للعقارات", en: "Dark home screen of DAR Syria real estate", tr: "DAR Suriye Emlak koyu ana sayfası" } },
      ogImage: "/work/dar-syria/home.webp",
      coverAlt: { ar: "واجهة دار سوريا للعقارات التجريبية", en: "DAR Syria real-estate demo interface", tr: "DAR Suriye Emlak demo arayüzü" },
      gallery: [
        ["home", "desktop", "الصفحة الرئيسية", "Home", "Ana sayfa"],
        ["listings", "desktop", "عقارات للبيع مع التصفية", "Sale listings and filters", "Satılık ilanlar ve filtreler"],
        ["detail", "desktop", "تفاصيل العقار", "Property detail", "İlan ayrıntısı"],
        ["mobile-home", "mobile", "الصفحة الرئيسية على الهاتف", "Mobile home", "Mobil ana sayfa"],
        ["mobile-listings", "mobile", "العقارات على الهاتف", "Mobile listings", "Mobil ilanlar"],
        ["mobile-detail", "mobile", "تفاصيل العقار على الهاتف", "Mobile property detail", "Mobil ilan ayrıntısı"],
      ].map(([name, device, ar, en, tr]) => ({ src: `/work/dar-syria/${name}.webp`, width: device === "mobile" ? 780 : 1440, height: device === "mobile" ? 1688 : 900, device: device as "mobile" | "desktop", alt: { ar, en, tr }, caption: { ar, en, tr } })),
    },
  },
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
    liveUrl: "https://tabib.muhammednasen.com/",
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
    slug: "vitrin",
    order: 2,
    featured: true,
    title: {
      ar: "فيترين",
      en: "Vitrin",
      tr: "Vitrin",
    },
    summary: {
      ar: "متجر إلكتروني تجريبي بثلاث لغات (عربي RTL، إنجليزي، تركي) مع بحث فوري، معرض ألوان مرتبط بالصور، ومساعد متجر يجيب على استفسارات الزوار.",
      en: "A trilingual (Arabic RTL, English, Turkish) online storefront demo with instant search, photo-linked color galleries, and an integrated store assistant for visitor questions.",
      tr: "Arapça (RTL), İngilizce ve Türkçe destekli; anlık arama, fotoğrafla eşleşen renk galerisi ve ziyaretçi sorularını yanıtlayan mağaza asistanına sahip çok dilli e-ticaret mağaza demosu.",
    },
    tags: [TAGS.ecommerce, TAGS["web-app"]],
    clientType: {
      ar: "متجر إلكتروني تجريبي متعدد اللغات",
      en: "Multilingual e-commerce storefront demo",
      tr: "Çok dilli e-ticaret mağaza demosu",
    },
    year: "2026",
    problem: {
      ar: "كثير من المتاجر المبنية على قوالب جاهزة تُربك المشتري بصور ثقيلة التحميل، وواجهة عربية مكسورة الاتجاه، وبحث لا يفهم اختلاف اللغات، وخيارات ألوان منفصلة عن صور المنتج، مع سلة وإتمام طلب مزدحم ومشتّت.",
      en: "Many template-built online stores frustrate shoppers with heavy unoptimized images, awkward Arabic RTL layouts, search that breaks across languages, color swatches disconnected from product photos, and cluttered checkout flows.",
      tr: "Hazır şablonlarla kurulan pek çok mağaza; yavaş yüklenen ağır görseller, yönü bozuk Arapça RTL arayüzler, diller arasında yetersiz kalan arama, ürün fotoğrafıyla eşleşmeyen renk seçenekleri ve dikkat dağıtan ödeme adımlarıyla alıcıyı yorar.",
    },
    solution: {
      ar: "واجهة متجر سريعة مبنية بـ Flutter Web فوق Supabase على لوحة ألوان دافئة بمظهرين فاتح وداكن ودعم كامل للعربية (RTL) والإنجليزية والتركية؛ تجمع بين البحث الفوري ثلاثي اللغات، والتصفية حسب التوفر والتخفيضات والترتيب بالسعر، ومعرض صور يربط كل لون بصورته، وسلة منزلقة تقود إلى مسار طلب هادئ من ثلاث خطوات، إلى جانب مساعد متجر مدمج يجيب على أسئلة الزوار باللغة نفسها من الكتالوج والأسعار الحقيقية والسياسات المعتمدة.",
      en: "A fast Flutter Web storefront backed by Supabase in warm light and dark themes with native Arabic RTL, English, and Turkish support—pairing instant trilingual search, availability and discount filters, price sorting, photo-linked color galleries, a responsive cart drawer, a calm three-step checkout, and a built-in store assistant that answers visitor questions in their language using live catalog data and store policies.",
      tr: "Supabase destekli, açık ve koyu sıcak temalara sahip, Arapça (RTL), İngilizce ve Türkçe'yi tam destekleyen hızlı bir Flutter Web mağazası: üç dilli anlık arama, stok ve indirim filtreleri, fiyata göre sıralama, fotoğrafla eşleşen renk galerisi, kayan sepet çekmecesi ve sakin üç adımlı sipariş akışının yanında, canlı katalog verileri ve mağaza politikalarına dayanarak ziyaretçilerin sorularını kendi dillerinde yanıtlayan yerleşik bir mağaza asistanı sunar.",
    },
    features: [
      {
        title: {
          ar: "تصفّح سريع وفرز وتصفية واضحة",
          en: "Fast catalog browsing, filters & sorting",
          tr: "Hızlı katalog gezintisi, filtre ve sıralama",
        },
        body: {
          ar: "شريط أقسام منزلق، وتصفية فورية للمتوفر فقط والتخفيضات، وترتيب حسب الأحدث والمميزة والسعر صعوداً وهبوطاً، مع معاينة الصورة الثانية وزر الإضافة السريعة وتحميل صور WebP خفيفة (480px) لفتح الشبكة بسرعة.",
          en: "Sliding category tabs, instant in-stock and discount toggles, and sorting by newest, featured, or price—paired with hover secondary-photo previews, quick-add buttons, and lightweight 480px WebP thumbnails for fast grid loading.",
          tr: "Kayan kategori sekmeleri, stokta olanlar ve indirimdekiler filtreleri, en yeni, öne çıkan ve fiyata göre sıralama; kart üzerinde ikinci fotoğraf ön izlemesi, hızlı ekleme düğmesi ve hızlı yüklenen 480px WebP görselleri.",
        },
      },
      {
        title: {
          ar: "بحث فوري باللغات الثلاث",
          en: "Instant search in three languages",
          tr: "Üç dilde anlık arama",
        },
        body: {
          ar: "يبحث مباشرة في عناوين المنتجات وأوصافها بالعربية والإنجليزية والتركية إلى جانب القسم ورمز الموديل، ويعرض قائمة اقتراحات فورية بالصور والأسعار قبل الانتقال للمنتج أو تطبيق النتيجة على المتجر.",
          en: "Searches across Arabic, English, and Turkish product titles and descriptions as well as model codes and categories, showing live suggestions with thumbnails and prices directly below the search bar.",
          tr: "Arapça, İngilizce ve Türkçe ürün adları ile açıklamalarının yanı sıra model kodları ve kategorilerde arama yapar; arama çubuğunun altında küçük görseller ve fiyatlarla anlık öneriler gösterir.",
        },
      },
      {
        title: {
          ar: "صفحة منتج بألوان مرتبطة بالصور ومقاسات",
          en: "Product gallery with photo-linked colors & sizes",
          tr: "Fotoğrafla eşleşen renkler ve bedenlerle ürün sayfası",
        },
        body: {
          ar: "معرض صور بتكبير عند التمرير على سطح المكتب وسحب وتكبير بملء الشاشة على الجوال، مع خيارات المقاسات والعمر المتوفرة وأزرار ألوان مصغّرة تنقلك مباشرة إلى صورة اللون المختار وتعرض المواصفات الحقيقية.",
          en: "Hover-zoom gallery on desktop and swipeable lightbox on mobile, paired with size or age selectors where applicable, thumbnail color chips that jump directly to the matching product photo, and real specifications.",
          tr: "Masaüstünde üzerine gelince yakınlaştırma, mobilde kaydırmalı tam ekran galeri; ürüne göre beden veya yaş seçicileri, seçildiğinde doğrudan ilgili fotoğrafa geçen küçük görselli renk seçenekleri ve gerçek teknik detaylar.",
        },
      },
      {
        title: {
          ar: "ثلاث لغات واتجاه RTL ومظهر فاتح وداكن",
          en: "Trilingual UI, native RTL & light/dark themes",
          tr: "Üç dil, yerel RTL ve açık/koyu tema",
        },
        body: {
          ar: "تبديل فوري بين العربية (RTL) والتركية والإنجليزية مع خطوط مخصّصة لكل خط (Alexandria وIBM Plex Sans Arabic مقابل Space Grotesk وInter)، ومظهر رملي فاتح أو إسبرسو داكن بتباين مريح وعرض مرن للعملة.",
          en: "One-tap switching between Arabic (RTL), Turkish, and English with script-tailored typography (Alexandria & IBM Plex Sans Arabic alongside Space Grotesk & Inter), plus Warm Sand light and Warm Espresso dark themes.",
          tr: "Arapça (RTL), Türkçe ve İngilizce arasında anında geçiş, yazı sistemine uygun tipografi (Alexandria ve IBM Plex Sans Arabic ile Space Grotesk ve Inter) ve sıcak açık/koyu tema desteği.",
        },
      },
      {
        title: {
          ar: "سلة منزلقة وتجربة جوال ومسار طلب هادئ",
          en: "Slide-over cart, mobile sticky bar & calm checkout",
          tr: "Kayan sepet, mobil yapışkan çubuk ve sakin sipariş",
        },
        body: {
          ar: "إضافة سلسة تنبض على أيقونة السلة وتفتح درجاً جانبياً محفوظاً محلياً في المتصفح، وشريط شراء ثابت أسفل شاشة الجوال، ثم صفحة إتمام طلب هادئة من ثلاث خطوات تدعم الطلب عبر واتساب أو عند الاستلام أو التحويل البنكي.",
          en: "Adding an item pulses the header badge and opens a browser-persisted slide-over cart drawer, paired with a sticky mobile bottom buy bar and a calm three-step checkout supporting WhatsApp, cash on delivery, and bank transfer.",
          tr: "Sepete eklemede simge animasyonuyla açılan ve tarayıcıda saklanan yan sepet çekmecesi, mobilde alt kısımda sabit satın alma çubuğu ve WhatsApp, kapıda ödeme veya havale destekleyen sakin üç adımlı ödeme akışı.",
        },
      },
      {
        title: {
          ar: "مساعد المتجر للرد على الزوار والعملاء",
          en: "Built-in store assistant for shoppers",
          tr: "Ziyaretçiler ve müşteriler için mağaza asistanı",
        },
        body: {
          ar: "مساعد آلي مدمج في لوحة جانبية متوافقة مع RTL (يُخفى تلقائياً في السلة وإتمام الطلب) يجيب بلغة الزائر من الكتالوج المنشور والأسعار وحالة التوفر والسياسات المكتوبة فقط، ويقترح بطاقات منتجات قابلة للفتح أو الإضافة للسلة عند التأكيد، ويتابع حالة الطلب برقم الطلب والهاتف معاً مع تحويل مباشر إلى واتساب عند الحاجة وإدارة كاملة من لوحة التحكم.",
          en: "An embedded automated assistant in an RTL-aware side sheet (automatically hidden on cart and checkout) that replies in the visitor's language strictly from the live published catalog, real prices, availability, and owner-written policies—surfacing clickable product cards, opt-in add-to-cart suggestions, verified order-status lookup (order number + phone), WhatsApp handoff, and admin-only controls and logs.",
          tr: "Sepet ve ödeme ekranlarında otomatik gizlenen, RTL uyumlu yan panelde çalışan yerleşik asistan; yalnızca yayındaki katalog, gerçek fiyatlar, stok durumu ve mağaza politikalarına dayanarak ziyaretçinin dilinde yanıt verir. Tıklanabilir ürün kartları, onaylı sepete ekleme önerileri, sipariş numarası ve telefon doğrulamalı sipariş sorgulama, WhatsApp yönlendirmesi ve yönetici kontrolleri sunar.",
        },
      },
    ],
    techStack: [
      "Flutter",
      "Dart",
      "Supabase",
      "Edge Functions",
      "Riverpod",
      "PostgreSQL",
    ],
    liveUrl: "https://store.muhammednasen.com/shop",
    liveLabel: {
      ar: "جرّب المتجر التجريبي",
      en: "Explore live demo",
      tr: "Canlı demoyu aç",
    },
    demoNote: {
      ar: "متجر تجريبي عام لاستعراض قدرات بناء المتاجر الإلكترونية، يضم منتجات وصوراً حقيقية مع حفظ السلة محلياً في المتصفح ودون أي تقييمات مصطنعة.",
      en: "Public demo store built to showcase e-commerce storefront capabilities, featuring real products and photography, local browser cart state, and zero fabricated reviews.",
      tr: "E-ticaret mağazası geliştirme yeteneklerini sergileyen herkese açık demo sürümü; gerçek ürünler ve fotoğraflar, tarayıcıda yerel sepet kaydı ve sıfır uydurma değerlendirme içerir.",
    },
    browserLabel: "vitrin · demo",
    images: {
      cover: {
        src: "/work/vitrin/shop.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        alt: {
          ar: "شبكة المنتجات في متجر فيترين وتعرض شريط البحث والفلاتر ومعاينة الصورة الثانية وزر الإضافة السريعة",
          en: "Vitrin shop grid displaying the search and filter bar, hover secondary photo preview, quick-add button, and product cards",
          tr: "Arama ve filtre çubuğu, ikinci fotoğraf ön izlemesi, hızlı ekleme düğmesi ve ürün kartlarıyla Vitrin mağaza ızgarası",
        },
        caption: {
          ar: "شبكة المتجر — شريط البحث والفلاتر والترتيب بالسعر، وبطاقات منتجات بصور WebP خفيفة مع معاينة الصورة الثانية وزر الإضافة السريعة.",
          en: "Shop catalog grid — search, availability/discount filters, price sorting, hover secondary image swap, and quick-add controls.",
          tr: "Mağaza kataloğu — arama, stok/indirim filtreleri, fiyat sıralaması, ikinci fotoğraf ön izlemesi ve hızlı ekleme düğmesi.",
        },
      },
      ogImage: "/work/vitrin/shop.webp",
      coverAlt: {
        ar: "واجهة متجر فيترين الإلكتروني متعدد اللغات مع شبكة المنتجات والبحث والفلاتر",
        en: "Vitrin multilingual online storefront showing the product catalog grid, search, and filters",
        tr: "Ürün kataloğu, arama ve filtreleri gösteren çok dilli Vitrin e-ticaret mağazası",
      },
      gallery: [
        {
          src: "/work/vitrin/shop.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "شبكة المنتجات في متجر فيترين باللغة العربية مع أزرار التصفية وبطاقات الأسعار والإضافة السريعة",
            en: "Vitrin storefront catalog grid in Arabic RTL showing filter bar, pricing, and hover quick-add button",
            tr: "Filtre çubuğu, fiyatlandırma ve hızlı ekleme düğmesiyle Arapça RTL görünümde Vitrin katalog ızgarası",
          },
          caption: {
            ar: "تصفّح الكتالوج — بطاقات واضحة بأسعار متباينة وخلفية محايدة للصور، مع تبديل الصورة عند التمرير وزر إضافة سريعة.",
            en: "Catalog browsing — clean product cards on neutral image wells with hover image swap and quick-add to cart.",
            tr: "Katalog görünümü — nötr görsel arka planı, üzerine gelince değişen ikinci fotoğraf ve hızlı sepete ekleme düğmesi.",
          },
        },
        {
          src: "/work/vitrin/search.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "البحث الفوري في متجر فيترين مع قائمة اقتراحات بالصور المصغّرة والأسعار والأقسام",
            en: "Instant search in Vitrin showing live product suggestions with thumbnails, categories, and prices",
            tr: "Küçük görseller, kategoriler ve fiyatlarla canlı ürün önerileri sunan Vitrin anlık arama ekranı",
          },
          caption: {
            ar: "البحث الفوري ثلاثي اللغات — اقتراحات مباشرة مع الصورة المصغّرة والقسم والسعر فور الكتابة وتصفية فورية للشبكة.",
            en: "Instant trilingual search — live suggestions with thumbnails, category labels, and prices as you type.",
            tr: "Üç dilde anlık arama — yazarken küçük görseller, kategori etiketleri ve fiyatlarla canlı öneriler.",
          },
        },
        {
          src: "/work/vitrin/product.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "صفحة المنتج في متجر فيترين وتعرض معرض الصور وخيارات الألوان المصغّرة المرتبطة بكل صورة والمقاس والمواصفات",
            en: "Vitrin product detail page showing the zoomable gallery, photo-linked color chips, size selector, and specifications",
            tr: "Yakınlaştırmalı galeri, fotoğrafla eşleşen renk seçenekleri, beden seçici ve teknik detaylarıyla Vitrin ürün sayfası",
          },
          caption: {
            ar: "صفحة المنتج — اختيار اللون ينقل المعرض مباشرة لصورته المطابقة (4 / 5)، مع تكبير عند التمرير والمقاسات والمواصفات.",
            en: "Product detail page — selecting a color jumps directly to its matching photo (4 / 5), alongside hover zoom, sizes, and specs.",
            tr: "Ürün sayfası — renk seçildiğinde galeri doğrudan eşleşen fotoğrafa (4 / 5) geçer; yakınlaştırma, beden ve detaylar yer alır.",
          },
        },
        {
          src: "/work/vitrin/cart.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "درج السلة الجانبي المنزلق في متجر فيترين مع شارات المقاس واللون والتحكم بالكمية والمجموع الفرعي",
            en: "RTL slide-over cart drawer in Vitrin showing selected size and color chips, quantity controls, subtotal, and checkout action",
            tr: "Seçili beden ve renk etiketleri, adet kontrolü, ara toplam ve ödeme düğmesiyle Vitrin yan sepet çekmecesi",
          },
          caption: {
            ar: "درج السلة الجانبي — ينزلق من طرف الشاشة متوافقاً مع RTL ويعرض الخيارات المختارة وتعديل الكمية والمجموع وزر إتمام الطلب.",
            en: "Slide-over cart drawer — RTL-aware side drawer displaying chosen variants, quantity controls, subtotal, and checkout CTA.",
            tr: "Yan sepet çekmecesi — seçili varyantları, adet kontrolünü, ara toplamı ve ödeme düğmesini gösteren RTL uyumlu çekmece.",
          },
        },
        {
          src: "/work/vitrin/assistant.webp",
          width: 1440,
          height: 900,
          device: "desktop",
          alt: {
            ar: "لوحة مساعد المتجر الآلي «سارة» في متجر فيترين على سطح المكتب مع رسالة الترحيب وأزرار الأسئلة السريعة وحقل كتابة الاستفسار",
            en: "Vitrin store assistant side sheet ('Sara · automated assistant') in Arabic RTL showing the welcome card, quick-prompt chips, and message composer",
            tr: "Arapça RTL görünümde karşılama kartı, hızlı soru kısayolları ve mesaj alanıyla Vitrin mağaza asistanı yan paneli",
          },
          caption: {
            ar: "مساعد المتجر الآلي — لوحة جانبية متوافقة مع RTL تعرض تعريفاً واضحاً بالمساعد الآلي وأزرار بداية سريعة (ما الجديد، هدية لطفل، حالة طلبي) مع إمكانية بدء محادثة جديدة.",
            en: "Store assistant side sheet — RTL-aware panel with clear automated-assistant disclosure, quick-start prompts (what's new, kids' gift, order status), and a new-chat reset control.",
            tr: "Mağaza asistanı yan paneli — açık otomatik asistan bildirimi, hızlı başlangıç önerileri (yeniler, çocuk hediyesi, sipariş durumu) ve yeni sohbet seçeneği sunan RTL uyumlu panel.",
          },
        },
        {
          src: "/work/vitrin/mobile-product.webp",
          width: 780,
          height: 1688,
          device: "mobile",
          alt: {
            ar: "صفحة المنتج في متجر فيترين على الهاتف المحمول مع معرض السحب وشريط الشراء الثابت في الأسفل",
            en: "Vitrin product page on mobile displaying the swipeable image gallery, thumbnails, status pill, and sticky bottom buy bar",
            tr: "Kaydırmalı galeri, küçük görseller, stok etiketi ve alt sabit satın alma çubuğuyla mobilde Vitrin ürün sayfası",
          },
          caption: {
            ar: "صفحة المنتج على الجوال — معرض قابل للسحب والضغط للمعاينة، مع شريط شراء ثابت في الأسفل يعرض السعر والخيار المختار.",
            en: "Product page on mobile — swipeable gallery with tap-to-inspect and a sticky bottom buy bar showing live price and variant.",
            tr: "Mobilde ürün sayfası — kaydırılabilir galeri, yakınlaştırma ve altta fiyat ile seçili varyantı gösteren sabit satın alma çubuğu.",
          },
        },
        {
          src: "/work/vitrin/mobile-cart.webp",
          width: 780,
          height: 1688,
          device: "mobile",
          alt: {
            ar: "صفحة سلة المشتريات في متجر فيترين على الهاتف المحمول مع ملخص السلة والتحكم بالكمية وشارة العدد",
            en: "Vitrin shopping cart page on mobile showing line item controls, variant chips, header count badge, and calm order summary",
            tr: "Ürün adet kontrolleri, varyant etiketleri, üst sepet sayacı ve sakin sipariş özetiyle mobilde Vitrin sepet sayfası",
          },
          caption: {
            ar: "سلة المشتريات على الجوال — مراجعة هادئة وواضحة للقطع والمجموع مع أزرار تعديل الكمية والانتقال لإتمام الطلب.",
            en: "Shopping cart on mobile — calm review of line items, variant chips, quantity controls, and total summary before checkout.",
            tr: "Mobilde alışveriş sepeti — ödeme öncesi sakin ürün inceleme, varyant etiketleri, adet kontrolü ve toplam özeti.",
          },
        },
      ],
    },
  },
  {
    slug: "khaled-lessons",
    order: 4,
    featured: false,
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
