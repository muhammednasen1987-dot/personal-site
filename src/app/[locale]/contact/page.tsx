import { notFound } from "next/navigation";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { isLocale, t } from "@/lib/i18n";
import { site } from "@/lib/site";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const copy = t(raw);
  const c = copy.contact;

  return (
    <article className="mx-auto grid max-w-[1160px] gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
      <header>
        <div className="mb-5">
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{copy.home.status}</span>
          </span>
        </div>
        <h1 className="heading-page text-foreground">{c.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{c.lead}</p>

        <div className="surface-card mt-8 p-6">
          <p className="section-kicker">{c.emailLabel}</p>
          <div className="mt-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex max-w-full items-center gap-2 break-all font-mono text-lg font-medium text-accent-text underline-offset-4 hover:underline sm:text-xl"
              dir="ltr"
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              <span>{site.email}</span>
            </a>
          </div>
          <div className="mt-5">
            <CopyEmail copyLabel={c.copy} copiedLabel={c.copied} />
          </div>
        </div>
      </header>

      <section className="surface-card p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold tracking-[var(--heading-tracking)] text-foreground">
          {c.formTitle}
        </h2>
        <div className="mt-6">
          <ContactForm copy={c} />
        </div>
      </section>
    </article>
  );
}
