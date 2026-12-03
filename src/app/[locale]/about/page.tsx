import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, localePath, t } from "@/lib/i18n";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const TECH_STACK_BY_GROUP: Record<"interfaces" | "backend", readonly string[]> =
  {
    interfaces: ["Flutter", "Dart", "HTML", "CSS", "JavaScript"],
    backend: [
      "Python",
      "FastAPI",
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "WhatsApp Cloud API",
    ],
  };

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const copy = t(raw);
  const a = copy.about;

  return (
    <article className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20">
      <header className="max-w-2xl">
        <p className="section-kicker">{a.kicker}</p>
        <h1 className="heading-page mt-2 text-foreground">{a.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
          {a.lead}
        </p>
      </header>

      {/* Bio + At a glance */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <section className="surface-card p-6 sm:p-8">
          <h2 className="section-kicker">{a.bioTitle}</h2>
          <div className="mt-4 space-y-4 text-[1.02rem] leading-relaxed text-foreground">
            <p>{a.p1}</p>
            <p>{a.p2}</p>
            <p>{a.p3}</p>
          </div>
        </section>

        <aside className="surface-card p-6">
          <h2 className="section-kicker">{a.profileTitle}</h2>
          <dl className="mt-4 space-y-3.5">
            <div className="rounded-[10px] border border-border bg-surface-2/60 px-4 py-3">
              <dt className="text-xs font-semibold text-muted-foreground">
                {a.locationLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {a.locationValue}
              </dd>
            </div>
            <div className="rounded-[10px] border border-border bg-surface-2/60 px-4 py-3">
              <dt className="text-xs font-semibold text-muted-foreground">
                {a.languagesLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {a.languagesValue}
              </dd>
            </div>
            <div className="rounded-[10px] border border-border bg-surface-2/60 px-4 py-3">
              <dt className="text-xs font-semibold text-muted-foreground">
                {a.modeLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {a.modeValue}
              </dd>
            </div>
          </dl>

          <div className="mt-5 border-t border-border pt-5">
            <h3 className="text-xs font-semibold text-muted-foreground">
              {a.linksTitle}
            </h3>
            <div className="mt-3 space-y-2.5">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-sm font-medium text-accent-text underline-offset-4 hover:underline"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span className="break-all font-mono" dir="ltr">
                  {site.email}
                </span>
              </a>
              <a
                href={site.facebook}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>
                  {a.facebookLabel} ·{" "}
                  <bdi dir="rtl">{site.facebookName}</bdi>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </aside>
      </div>

      <div className="section-divider my-16" aria-hidden="true" />

      {/* How I work */}
      <section>
        <div className="max-w-2xl">
          <p className="section-kicker">{a.howKicker}</p>
          <h2 className="heading-section mt-2 text-foreground">{a.howTitle}</h2>
          <p className="mt-3 text-[0.98rem] text-muted-foreground">
            {a.howLead}
          </p>
        </div>

        <ol className="mt-8 grid gap-5 sm:grid-cols-2">
          {a.principles.map((item) => (
            <li
              key={item.num}
              className="surface-card flex flex-col gap-3 p-6"
            >
              <span className="step-badge self-start">{item.num}</span>
              <h3 className="font-heading text-lg font-semibold leading-snug text-foreground">
                {item.title}
              </h3>
              <p className="text-[0.93rem] leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <div className="section-divider my-16" aria-hidden="true" />

      {/* Technologies I use */}
      <section>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker">{a.techKicker}</p>
            <h2 className="heading-section mt-2 text-foreground">
              {a.techTitle}
            </h2>
            <p className="mt-3 text-[0.98rem] text-muted-foreground">
              {a.techLead}
            </p>
          </div>
          <Link
            href={localePath(raw, "/work")}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            <span>{a.techWorkLink}</span>
            <ArrowRight
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {a.techGroups.map((group) => (
            <div key={group.id} className="surface-card p-6">
              <h3 className="font-heading text-[1.04rem] font-semibold text-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap items-center gap-2.5">
                {TECH_STACK_BY_GROUP[group.id].map((tech) => (
                  <li
                    key={tech}
                    dir="ltr"
                    className="inline-flex items-center rounded-lg border border-primary-border bg-primary-soft px-3.5 py-1.5 font-mono text-sm font-medium text-accent-text"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA panel */}
      <section className="mt-16">
        <div className="cta-panel flex flex-col gap-6 p-7 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-8 md:p-11">
          <div className="max-w-xl">
            <h2 className="heading-cta text-foreground">{a.ctaTitle}</h2>
            <p className="mt-2.5 text-[0.97rem] text-muted-foreground">
              {a.ctaBody}
            </p>
          </div>
          <Link
            href={localePath(raw, "/contact")}
            className={cn(
              buttonVariants({ variant: "default" }),
              "w-full shrink-0 md:w-auto"
            )}
          >
            <span>{a.ctaButton}</span>
            <ArrowRight
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </article>
  );
}
