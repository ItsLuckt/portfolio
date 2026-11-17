import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Blocks, Code2, Gamepad2 } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Trans, useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-9 sm:px-8 sm:pb-24 sm:pt-14 lg:px-14 lg:pt-20">
      <div className="flex items-center justify-between border-b border-border/70 pb-5">
        <span className="site-kicker">{t("hero.badge")}</span>
        <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground sm:block">ItsLuckt · Portfolio</span>
      </div>

      <div className="grid gap-14 pt-14 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-start"
        >
          <p className="mb-5 text-sm font-medium text-muted-foreground">{t("hero.title_2")}</p>
          <h1 className="max-w-4xl text-[clamp(4.25rem,11vw,8.4rem)] leading-[.88] tracking-[-.045em] text-foreground">
            {t("hero.title_1")}
            <span className="mt-2 block font-heading italic text-primary">{t("hero.focus")}</span>
          </h1>
          <p className="mt-9 max-w-[38rem] text-base leading-8 text-muted-foreground sm:text-lg">
            <Trans i18nKey="hero.description" components={{ 1: <strong className="font-semibold text-foreground" />, 2: <strong className="font-semibold text-foreground" />, 3: <strong className="font-semibold text-foreground" /> }} />
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/projects">
              <Button className="h-12 rounded-lg px-5 font-semibold">
                {t("hero.btn_projects")}<ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact" className="inline-flex h-12 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
              {t("nav.contact")}<ArrowDownRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.55 }}
          className="relative self-end lg:mb-2"
          aria-label={t("hero.focus_aria")}
        >
          <div className="absolute -left-5 top-0 hidden h-full w-px bg-border sm:block" />
          <p className="site-kicker mb-7">{t("hero.focus_label")}</p>
          <div className="space-y-0">
            <div className="flex gap-5 border-t border-border/80 py-5">
              <Gamepad2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 className="text-[1.35rem] leading-tight">{t("hero.focus_roblox")}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{t("hero.focus_roblox_detail")}</p>
              </div>
            </div>
            <div className="flex gap-5 border-t border-border/80 py-5">
              <Blocks className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 className="text-[1.35rem] leading-tight">{t("hero.focus_gameplay")}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{t("hero.focus_gameplay_detail")}</p>
              </div>
            </div>
            <div className="flex gap-5 border-y border-border/80 py-5">
              <Code2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 className="text-[1.35rem] leading-tight">{t("hero.focus_support")}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{t("hero.focus_support_detail")}</p>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>

      <div className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:mt-28">
        <span>{t("hero.footer_note")}</span>
        <span className="font-mono uppercase tracking-[0.14em]">{t("contact.city")}</span>
      </div>
    </section>
  );
}
