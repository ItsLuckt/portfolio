import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Experience() {
  const { t } = useTranslation();
  const items = [
    { year: t("experience.items.0.year"), role: t("experience.items.0.role"), company: t("experience.items.0.company"), description: t("experience.items.0.desc"), icon: Briefcase },
    { year: t("experience.items.1.year"), role: t("experience.items.1.role"), company: t("experience.items.1.company"), description: t("experience.items.1.desc"), icon: Award },
    { year: t("experience.items.2.year"), role: t("experience.items.2.role"), company: t("experience.items.2.company"), description: t("experience.items.2.desc"), icon: GraduationCap },
  ];

  return (
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mb-12 max-w-3xl"><span className="ice-kicker mb-5">03 / Parcours</span><h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">{t("experience.title")}</h1><p className="mt-6 text-lg leading-8 text-muted-foreground">{t("experience.desc")}</p></header>
        <div className="relative space-y-4">
          <div className="absolute bottom-5 left-8 top-5 hidden w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent md:block" />
          {items.map((item, index) => (
            <motion.article key={item.year} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="relative grid gap-6 rounded-3xl border border-primary/15 bg-slate-950/30 p-6 backdrop-blur-xl md:grid-cols-[100px_0.7fr_1fr] md:items-center md:p-8">
              <div className="relative z-10 flex items-center gap-3"><span className="font-mono text-sm font-bold text-primary">{item.year}</span><span className="hidden h-3 w-3 rounded-full border-2 border-primary bg-background md:block" /></div>
              <div><div className="mb-3 flex items-center gap-3"><item.icon className="h-5 w-5 text-primary" /><span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{item.company}</span></div><h2 className="text-2xl font-bold tracking-tight">{item.role}</h2></div>
              <p className="leading-7 text-muted-foreground">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}