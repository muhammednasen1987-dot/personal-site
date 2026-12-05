import { dictionary, localePath, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { displayName, site } from "@/lib/site";

const knowledgeCache = new Map<Locale, string>();

const validProjectSlugsSet = new Set<string>(
  getProjects().map((project) => project.slug)
);

export const VALID_PROJECT_SLUGS: ReadonlySet<string> = validProjectSlugsSet;

export function getValidProjectSlugList(): readonly string[] {
  return getProjects().map((project) => project.slug);
}

function buildKnowledgeBlock(locale: Locale): string {
  const d = dictionary[locale];
  const ownerName =
    locale === "ar"
      ? `${displayName(locale)} (${site.nameEn})`
      : displayName(locale);

  const whatsappDigits = site.whatsapp.replace(/[^0-9]/g, "");

  const ownerLines = [
    "## Owner",
    `- Name: ${ownerName} | Site: ${site.origin} | Location: ${d.about.locationValue}`,
    `- Focus: ${d.brand.field} | Languages: ${d.about.languagesValue} | Style: ${d.about.modeValue}`,
    `- Bio: ${d.about.p1}`,
    `- Note: ${d.footer.note}`,
  ];

  const serviceLines = [
    "## Services",
    `- ${d.services.lead} ${d.home.workLead}`,
    ...d.services.items.map((item) => {
      const base = `${item.num}. ${item.title}: ${item.summary}`;
      return item.exampleSlug ? `- ${base} (example: ${item.exampleSlug})` : `- ${base}`;
    }),
  ];

  const processLines = [
    "## Process",
    ...d.home.processSteps.map(
      (step) => `- ${step.num}. ${step.title}: ${step.body}`
    ),
  ];

  const faqLines = [
    "## FAQ",
    ...d.services.faq.map((entry) => `- Q: ${entry.q} A: ${entry.a}`),
  ];

  const projectLines = [
    "## Projects",
    ...getProjects().map((project) => {
      const fields = [
        `slug=${project.slug}`,
        `title=${project.title[locale]}`,
        `type=${project.clientType[locale]}`,
      ];
      if (project.year) {
        fields.push(`year=${project.year}`);
      }
      fields.push(`summary=${project.summary[locale]}`);
      fields.push(
        `features=${project.features.map((f) => f.title[locale]).join("; ")}`
      );
      fields.push(`tech=${project.techStack.join(", ")}`);
      if (project.liveUrl) {
        fields.push(`liveUrl=${project.liveUrl}`);
      }
      if (project.demoNote) {
        fields.push(`note=${project.demoNote[locale]}`);
      }
      if (project.scopeLimits) {
        fields.push(
          `notIncluded=${project.scopeLimits.items[locale].join("; ")}`
        );
      }
      return `- ${fields.join(" | ")}`;
    }),
  ];

  const contactChannels = [
    `Page: ${localePath(locale, "/contact")}`,
    `Email: ${site.email}`,
    `Facebook: ${site.facebookName} (${site.facebook})`,
  ];
  if (whatsappDigits) {
    contactChannels.push(`WhatsApp: +${whatsappDigits}`);
  }

  const contactLines = [
    "## Contact",
    `- ${contactChannels.join(" | ")}`,
    `- ${d.contact.responsePromise}`,
    `- Project types: ${Object.values(d.contact.projectTypes).join(", ")}`,
  ];

  return [
    ...ownerLines,
    "",
    ...serviceLines,
    "",
    ...processLines,
    "",
    ...faqLines,
    "",
    ...projectLines,
    "",
    ...contactLines,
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
