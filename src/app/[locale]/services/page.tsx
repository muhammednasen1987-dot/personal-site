import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bot,
  MessageSquare,
  Workflow,
  Wrench,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, localePath, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const serviceIcons = [Workflow, Bot, MessageSquare, Wrench] as const;

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const copy = t(raw);
  const s = copy.services;

  return (
    <article className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20">
      <p className="section-kicker">{copy.home.servicesKicker}</p>
      <h1 className="heading-page mt-2 text-foreground">{s.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{s.lead}</p>

      <ol className="mt-10 grid gap-5 md:grid-cols-2">
        {s.items.map((item, index) => {
          const Icon = serviceIcons[index % serviceIcons.length];
          return (
            <li
              key={item.num}
              className="surface-card surface-card-interactive flex flex-col gap-3.5 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="service-icon" aria-hidden="true">
                  <Icon className="size-[18px]" />
                </span>
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  {item.num}
                </span>
              </div>
              <h2 className="font-heading text-xl font-semibold leading-snug text-foreground">
                {item.title}
              </h2>
              <p className="text-[0.94rem] leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </li>
          );
        })}
      </ol>

      <section className="mt-14">
        <h2 className="heading-section text-foreground">{s.howTitle}</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_21rem] lg:items-stretch">
          <ol className="space-y-3.5">
            {s.how.map((step, index) => (
              <li
                key={step}
                className="surface-card flex items-start gap-4 p-5 text-[0.96rem] text-muted-foreground"
              >
                <span className="step-badge shrink-0">0{index + 1}</span>
                <span className="pt-0.5 text-foreground">{step}</span>
              </li>
            ))}
          </ol>

          <aside className="cta-panel flex flex-col justify-between gap-6 p-6 sm:p-7">
            <p className="text-[0.98rem] font-medium leading-relaxed text-foreground">
              {s.lead}
            </p>
            <Link
              href={localePath(raw, "/contact")}
              className={cn(buttonVariants({ variant: "default" }), "w-full")}
            >
              <span>{s.cta}</span>
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>
    </article>
  );
}
