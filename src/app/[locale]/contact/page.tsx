import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import {
  Magnetic,
  Reveal,
  SpotlightCard,
  Stagger,
  StaggerItem,
} from "@/components/motion";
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
      {/* Atmospheric Contact Hero */}
      <section className="aurora-surface relative -mt-[66px] overflow-hidden border-b border-border/75 pt-[66px] sm:-mt-[74px] sm:pt-[74px]">
        <div className="aurora-layer" aria-hidden="true">
          <div className="aurora-orb aurora-orb-primary" />
          <div className="aurora-orb aurora-orb-secondary" />
        </div>
        <div className="grain-layer z-[1]" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="max-w-3xl">
            <div
              className="motion-enter mb-5 flex flex-wrap items-center gap-2.5"
              style={{ "--enter-delay": "0ms" } as CSSProperties}
            >
              <span className="status-pill">
                <span className="relative flex size-2 shrink-0 items-center justify-center" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-dot opacity-55 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-status-dot" />
                </span>
                <span>{c.status}</span>
              </span>
              <span className="meta-tag">{c.kicker}</span>
            </div>

            <h1
              className="motion-enter heading-page text-foreground"
              style={{ "--enter-delay": "70ms" } as CSSProperties}
            >
              {c.headline}
            </h1>

            <p
              className="motion-enter mt-4 max-w-2xl text-[clamp(1rem,1.35vw,1.14rem)] leading-relaxed text-pretty text-muted-foreground"
              style={{ "--enter-delay": "140ms" } as CSSProperties}
            >
              {c.lead}
            </p>

            <div
              className="motion-enter relative mt-6 inline-flex max-w-2xl items-start gap-3 overflow-hidden rounded-[10px] border border-primary-border/85 bg-primary-soft/75 py-3 pe-4 ps-5 text-sm font-medium text-foreground shadow-xs backdrop-blur-xs"
              style={{ "--enter-delay": "200ms" } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 start-0 w-[3px] bg-primary"
              />
              <Clock
                className="mt-0.5 size-4 shrink-0 text-accent-text"
                aria-hidden="true"
              />
              <p className="leading-relaxed">{c.responsePromise}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Channels + Form */}
      <div className="mx-auto grid max-w-[1160px] gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.84fr_1.16fr] lg:items-start lg:gap-10">
        <aside aria-labelledby="contact-channels-heading" className="space-y-5">
          <Reveal as="div" y={12} className="flex items-center gap-3">
            <h2
              id="contact-channels-heading"
              className="section-kicker shrink-0"
            >
              {c.channelsTitle}
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-border/80" />
          </Reveal>

          <Stagger as="div" stagger={0.075} className="space-y-5">
            {/* Direct Email Spotlight Card */}
            <StaggerItem y={16}>
              <SpotlightCard
                as="div"
                className="group/ch relative p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/65 to-transparent"
                />

                <div className="relative z-10">
                  <div className="flex items-start gap-3.5">
                    <span
                      className="service-icon transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/ch:scale-105 motion-reduce:transition-none motion-reduce:group-hover/ch:scale-100"
                      aria-hidden="true"
                    >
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

                  <div className="mt-4 rounded-[10px] border border-border-strong/70 bg-surface-2/70 px-3.5 py-2.5 transition-colors group-hover/ch:border-primary-border/80">
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex max-w-full items-center gap-2 break-all font-mono text-[0.94rem] font-medium text-accent-text underline-offset-4 hover:underline sm:text-[0.98rem]"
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
              </SpotlightCard>
            </StaggerItem>

            {/* Conditional WhatsApp Spotlight Card */}
            {waUrl ? (
              <StaggerItem y={16}>
                <SpotlightCard
                  as="div"
                  className="group/wa relative p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-status-dot/70 to-transparent"
                  />

                  <div className="relative z-10">
                    <div className="flex items-start gap-3.5">
                      <span
                        className="service-icon transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/wa:scale-105 motion-reduce:transition-none motion-reduce:group-hover/wa:scale-100"
                        aria-hidden="true"
                      >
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
                      <Magnetic
                        strength={0.18}
                        maxOffset={6}
                        className="w-full sm:w-auto"
                      >
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={c.whatsappAriaLabel}
                          className={cn(
                            buttonVariants({
                              variant: "default",
                              size: "default",
                            }),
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
                      </Magnetic>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ) : null}

            {/* Helpful Brief Guide Card */}
            <StaggerItem y={16} className="hidden lg:block">
              <SpotlightCard
                as="div"
                className="relative bg-surface-2/45 p-6"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-[0.98rem] font-semibold text-foreground">
                      {c.guideTitle}
                    </h3>
                    <span
                      dir="ltr"
                      className="font-mono text-xs font-medium text-muted-foreground"
                    >
                      01 — {String(c.guideItems.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                    {c.guideItems.map((item, idx) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          dir="ltr"
                          className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md border border-primary-border/80 bg-primary-soft font-mono text-[0.68rem] font-semibold text-accent-text"
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </SpotlightCard>
            </StaggerItem>
          </Stagger>
        </aside>

        {/* Contact Form Card */}
        <Reveal as="div" y={16} delay={0.06}>
          <section
            aria-labelledby="contact-form-heading"
            className="surface-card relative overflow-hidden p-6 transition-[border-color] duration-300 focus-within:border-primary-border/85 sm:p-8 lg:p-9"
          >
            {/* Top specular gradient hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
            />
            {/* Subtle corner ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -end-24 size-56 rounded-full bg-primary/[0.06] blur-3xl dark:bg-primary/[0.09]"
            />

            <div className="relative z-10">
              <p className="section-kicker">{c.formKicker}</p>
              <h2
                id="contact-form-heading"
                className="mt-2 font-heading text-2xl font-bold tracking-[var(--heading-tracking)] text-foreground sm:text-[1.62rem]"
              >
                {c.formTitle}
              </h2>
              <p className="mt-2 text-[0.94rem] leading-relaxed text-muted-foreground">
                {c.formSubtitle}
              </p>

              <div className="my-6 h-px bg-border/75" aria-hidden="true" />

              <ContactForm copy={c} locale={raw} />
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
