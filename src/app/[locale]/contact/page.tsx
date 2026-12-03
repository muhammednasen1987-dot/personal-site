import { notFound } from "next/navigation";
import { ArrowUpRight, Clock, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, t } from "@/lib/i18n";
import { site, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const copy = t(raw);
  const c = copy.contact;
  const waUrl = whatsappHref(c.whatsappGreeting);

  return (
    <div>
      <section className="hero-surface relative overflow-hidden">
        <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-3xl">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{c.status}</span>
              </span>
              <span className="meta-tag">{c.kicker}</span>
            </div>

            <h1 className="heading-page text-foreground">{c.headline}</h1>
            <p className="mt-4 max-w-2xl text-[clamp(1rem,1.35vw,1.12rem)] text-muted-foreground">
              {c.lead}
            </p>

            <div className="mt-6 inline-flex max-w-2xl items-start gap-2.5 rounded-[10px] border border-primary-border bg-primary-soft/75 px-4 py-3 text-sm font-medium text-foreground">
              <Clock
                className="mt-0.5 size-4 shrink-0 text-accent-text"
                aria-hidden="true"
              />
              <p className="leading-relaxed">{c.responsePromise}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      <div className="mx-auto grid max-w-[1160px] gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-10">
        <aside aria-labelledby="contact-channels-heading" className="space-y-5">
          <h2 id="contact-channels-heading" className="section-kicker">
            {c.channelsTitle}
          </h2>

          <div className="surface-card p-6">
            <div className="flex items-start gap-3.5">
              <span className="service-icon" aria-hidden="true">
                <Mail className="size-[18px]" />
              </span>
              <div className="min-w-0">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {c.emailLabel}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {c.emailNote}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[10px] border border-border bg-surface-2/60 px-3.5 py-2.5">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex max-w-full items-center gap-2 break-all font-mono text-[0.95rem] font-medium text-accent-text underline-offset-4 hover:underline sm:text-base"
                dir="ltr"
              >
                <span>{site.email}</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <CopyEmail copyLabel={c.copy} copiedLabel={c.copied} />
              <a
                href={`mailto:${site.email}`}
                className={buttonVariants({ variant: "ghost", size: "sm" })}
              >
                <span>{c.emailAction}</span>
                <ArrowUpRight
                  className="size-3.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {waUrl ? (
            <div className="surface-card surface-card-interactive p-6">
              <div className="flex items-start gap-3.5">
                <span className="service-icon" aria-hidden="true">
                  <MessageCircle className="size-[18px]" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {c.whatsappTitle}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {c.whatsappNote}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={c.whatsappAriaLabel}
                  className={cn(
                    buttonVariants({ variant: "default", size: "default" }),
                    "w-full sm:w-auto"
                  )}
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  <span>{c.whatsappCta}</span>
                  <ArrowUpRight
                    className="size-4 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          ) : null}

          <div className="hidden rounded-[12px] border border-border bg-surface-2/55 p-6 lg:block">
            <h3 className="font-heading text-[0.98rem] font-semibold text-foreground">
              {c.guideTitle}
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
              {c.guideItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section
          aria-labelledby="contact-form-heading"
          className="surface-card p-6 sm:p-8"
        >
          <p className="section-kicker">{c.formKicker}</p>
          <h2
            id="contact-form-heading"
            className="mt-2 font-heading text-2xl font-bold tracking-[var(--heading-tracking)] text-foreground"
          >
            {c.formTitle}
          </h2>
          <p className="mt-2 text-[0.94rem] text-muted-foreground">
            {c.formSubtitle}
          </p>
          <div className="mt-6">
            <ContactForm copy={c} locale={raw} />
          </div>
        </section>
      </div>
    </div>
  );
}
