import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Briefcase, GraduationCap, Award, ArrowUpRight } from "lucide-react";

export default function Experience() {
  const { t } = useTranslation();
  const experiences = [
    { year: t("experience.items.0.year"), role: t("experience.items.0.role"), company: t("experience.items.0.company"), description: t("experience.items.0.desc"), icon: Briefcase },
    { year: t("experience.items.1.year"), role: t("experience.items.1.role"), company: t("experience.items.1.company"), description: t("experience.items.1.desc"), icon: Award },
    { year: t("experience.items.2.year"), role: t("experience.items.2.role"), company: t("experience.items.2.company"), description: t("experience.items.2.desc"), icon: GraduationCap },
  ];

  return (
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 max-w-3xl">
          <span className="ice-kicker mb-5">{t("experience.badge")}</span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">{t("experience.title")}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{t("experience.desc")}</p>
        </motion.div>

        <div className="relative max-w-5xl">
          <div className="absolute bottom-0 left-[25px] top-0 hidden w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent md:block" />
          <div className="space-y-5">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.year}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative md:pl-16"
              >
                <div className="absolute left-[13px] top-8 hidden h-6 w-6 items-center justify-center rounded-full border border-primary/50 bg-background text-primary shadow-[0_0_20px_rgba(34,211,238,0.25)] md:flex">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div className="rounded-3xl border border-primary/15 bg-slate-950/25 p-6 backdrop-blur-xl transition-all duration-500 hover:border-primary/40 hover:bg-primary/[0.06] sm:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex gap-4">
                      <div className="rounded-2xl border border-primary/20 bg-primary/10 p-3 text-primary md:hidden">
                        <experience.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary">{experience.year}</p>
                        <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">{experience.role}</h2>
                        <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-cyan-200/60">{experience.company}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="hidden h-5 w-5 text-primary/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary sm:block" />
                  </div>
                  <p className="mt-6 max-w-3xl leading-7 text-muted-foreground">{experience.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}