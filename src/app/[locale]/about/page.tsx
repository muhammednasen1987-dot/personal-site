import { notFound } from "next/navigation";
import { ArrowUpRight, Mail } from "lucide-react";
import { isLocale, t } from "@/lib/i18n";
import { site } from "@/lib/site";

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
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="section-kicker">{copy.brand.place}</p>
      <h1 className="heading-page mt-2 text-foreground">{a.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{a.lead}</p>

      <div className="mt-10 space-y-5 text-[1.05rem] leading-relaxed text-foreground">
        <p>{a.p1}</p>
        <p>{a.p2}</p>
        <p>{a.p3}</p>
      </div>

      <section className="surface-card mt-12 p-6 sm:p-8">
        <h2 className="section-kicker">{a.linksTitle}</h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="rounded-[10px] border border-border bg-surface-2/60 p-4">
            <dt className="text-xs font-semibold text-muted-foreground">
              {a.emailLabel}
            </dt>
            <dd className="mt-1.5">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-1.5 break-all font-mono text-sm font-medium text-accent-text underline-offset-4 hover:underline"
                dir="ltr"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span>{site.email}</span>
              </a>
            </dd>
          </div>

          <div className="rounded-[10px] border border-border bg-surface-2/60 p-4">
            <dt className="text-xs font-semibold text-muted-foreground">
              {a.facebookLabel}
            </dt>
            <dd className="mt-1.5">
              <a
                href={site.facebook}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
                rel="noreferrer"
                target="_blank"
              >
                <span>{site.facebookName}</span>
                <ArrowUpRight
                  className="size-4 shrink-0 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </dd>
          </div>
        </dl>
      </section>
    </article>
  );
}
