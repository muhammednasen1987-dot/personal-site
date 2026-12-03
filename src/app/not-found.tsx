import Link from "next/link";
import { dictionary, localePath } from "@/lib/i18n";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center px-4 py-20">
      <p className="kicker">404</p>
      <h1 className="display mt-3 text-4xl">{dictionary.ar.notFound.title}</h1>
      <p className="mt-3 text-paper-dim" dir="ltr">
        {dictionary.en.notFound.title} · {dictionary.tr.notFound.title}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link href={localePath("ar", "/")} className="cta cta-primary">
          {dictionary.ar.notFound.home}
        </Link>
        <Link href={localePath("en", "/")} className="cta cta-ghost" lang="en">
          {dictionary.en.notFound.home}
        </Link>
        <Link href={localePath("tr", "/")} className="cta cta-ghost" lang="tr">
          {dictionary.tr.notFound.home}
        </Link>
      </div>
    </div>
  );
}
