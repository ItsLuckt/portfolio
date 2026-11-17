import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <main className="flex min-h-[75dvh] w-full items-center justify-center px-5 py-16 text-foreground">
      <section className="w-full max-w-xl border-y border-border py-10 sm:py-14">
        <Compass className="h-6 w-6 text-primary" aria-hidden="true" />
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">404 · {t("not_found.eyebrow")}</p>
        <h1 className="mt-4 text-5xl leading-[.98] sm:text-7xl">{t("not_found.title")}</h1>
        <p className="mt-5 max-w-md leading-7 text-muted-foreground">{t("not_found.description")}</p>
        <Link href="/" className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85">
          <ArrowLeft className="h-4 w-4" />{t("not_found.home")}
        </Link>
      </section>
    </main>
  );
}
