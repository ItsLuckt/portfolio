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
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16">
      <header className="grid gap-8 border-b border-foreground/15 pb-12 md:grid-cols-[0.4fr_1fr] md:items-end">
        <span className="text-xs font-black uppercase tracking-[0.25em] text-primary">03 / Parcours</span>
        <div><h1 className="text-4xl font-black uppercase leading-[0.9] tracking-[-0.06em] sm:text-7xl">{t("experience.title")}</h1><p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">{t("experience.desc")}</p></div>
      </header>
      <div className="mt-12">
        {items.map((item, index) => (
          <motion.article key={item.year} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="grid gap-5 border-b border-foreground/15 py-8 md:grid-cols-[0.18fr_0.5fr_1fr] md:gap-8">
            <div className="flex items-start gap-3"><span className="font-mono text-sm font-bold text-primary">{item.year}</span></div>
            <div><div className="mb-3 flex items-center gap-3"><item.icon className="h-5 w-5 text-primary" /><span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{item.company}</span></div><h2 className="text-2xl font-black uppercase leading-none tracking-tight">{item.role}</h2></div>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}