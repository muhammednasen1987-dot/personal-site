import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, localePath, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const copy = t(raw);
  const p = copy.products;

  return (
    <article className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20">
      <p className="section-kicker">{p.kicker}</p>
      <h1 className="heading-page mt-2 text-foreground">{p.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{p.lead}</p>

      <header className="surface-card relative mt-10 overflow-hidden p-6 sm:p-9">
        <div
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
          aria-hidden="true"
        />
        <span className="meta-tag">{p.stack}</span>
        <h2 className="mt-4 font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {p.name}
        </h2>
        <p className="mt-2 text-lg font-semibold text-accent-text sm:text-xl">
          {p.tagline}
        </p>
        <p className="mt-4 max-w-3xl text-muted-foreground">{p.intro}</p>
        <p className="mt-5 max-w-3xl rounded-e-[10px] border-s-2 border-primary bg-surface-2/70 py-3 ps-4 pe-4 text-[0.95rem] font-medium text-foreground">
          {p.honest}
        </p>
        <Link
          href={localePath(raw, "/contact")}
          className={cn(buttonVariants({ variant: "default" }), "mt-7")}
        >
          <span>{p.cta}</span>
          <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </header>

      <h3 className="heading-section mt-16 text-foreground">{p.specsTitle}</h3>
      <ol className="mt-7 grid gap-5 md:grid-cols-2">
        {p.specs.map((spec) => (
          <li
            key={spec.num}
            className="surface-card flex flex-col items-start gap-3 p-6"
          >
            <span className="step-badge">{spec.num}</span>
            <h4 className="font-heading text-lg font-semibold leading-snug text-foreground">
              {spec.title}
            </h4>
            <p className="text-[0.92rem] leading-relaxed text-muted-foreground">
              {spec.body}
            </p>
          </li>
        ))}
      </ol>

      <section className="mt-12 rounded-xl border border-border bg-surface-2/60 p-6 sm:p-8">
        <h3 className="font-heading text-xl font-bold text-foreground">
          {p.outTitle}
        </h3>
        <ul className="mt-4 grid gap-3 text-[0.94rem] text-muted-foreground sm:grid-cols-2">
          {p.outItems.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                className="mt-2 size-2 shrink-0 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
