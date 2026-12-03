import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { WorkGrid } from "@/components/work-grid";
import { isLocale, localeAlternates, localePath, t } from "@/lib/i18n";
import { getAllProjectTags, getProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = t(locale);
  return {
    title: copy.work.title,
    description: copy.work.metaDescription,
    alternates: localeAlternates(locale, "/work"),
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  const copy = t(raw);
  const allProjects = getProjects();
  const tags = getAllProjectTags();

  return (
    <article className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20">
      <header className="max-w-2xl">
        <p className="section-kicker">{copy.work.kicker}</p>
        <h1 className="heading-page mt-2 text-foreground">{copy.work.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{copy.work.lead}</p>
      </header>

      <WorkGrid
        projects={allProjects}
        tags={tags}
        locale={raw}
        copy={copy}
      />

      <section className="mt-16">
        <div className="cta-panel flex flex-col gap-6 p-7 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="max-w-xl">
            <h2 className="heading-cta text-foreground">
              {copy.work.contactCtaTitle}
            </h2>
            <p className="mt-2.5 text-[0.96rem] text-muted-foreground">
              {copy.work.contactCtaBody}
            </p>
          </div>
          <Link
            href={localePath(raw, "/contact")}
            className={cn(
              buttonVariants({ variant: "default" }),
              "w-full shrink-0 md:w-auto"
            )}
          >
            <span>{copy.work.contactCtaButton}</span>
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
