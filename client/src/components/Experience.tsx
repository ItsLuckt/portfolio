import { motion } from "framer-motion";
import { Briefcase, Code2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Experience() {
  const { t } = useTranslation();
  const items = [
    { year: t("experience.items.0.year"), role: t("experience.items.0.role"), company: t("experience.items.0.company"), description: t("experience.items.0.desc"), icon: Briefcase },
    { year: t("experience.items.1.year"), role: t("experience.items.1.role"), company: t("experience.items.1.company"), description: t("experience.items.1.desc"), icon: Code2 },
    { year: t("experience.items.2.year"), role: t("experience.items.2.role"), company: t("experience.items.2.company"), description: t("experience.items.2.desc"), icon: Code2 },
  ];

  return (
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mb-12 max-w-3xl"><span className="site-kicker mb-5">{t("experience.badge")}</span><h1 className="mt-5 text-5xl leading-[.98] sm:text-7xl">{t("experience.title")}</h1><p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{t("experience.desc")}</p></header>
        <div className="relative space-y-3">
          <div className="absolute bottom-5 left-8 top-5 hidden w-px bg-border md:block" />
          {items.map((item, index) => (
            <motion.article key={item.year} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.045, duration: 0.35 }} className="surface-panel relative grid gap-5 p-5 sm:p-7 md:grid-cols-[150px_.8fr_1.2fr] md:items-start md:gap-8">
              <div className="relative z-10 flex items-center gap-3">
                <span className="font-mono text-xs font-medium text-primary">{item.year}</span>
                <span className="hidden h-2.5 w-2.5 rounded-full border border-primary bg-background md:block" />
              </div>
              <div>
                <div className="mb-3 flex items-center gap-2 text-muted-foreground"><item.icon className="h-4 w-4 text-primary" aria-hidden="true" /><span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em]">{item.company}</span></div>
                <h2 className="text-2xl leading-tight sm:text-3xl">{item.role}</h2>
              </div>
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}