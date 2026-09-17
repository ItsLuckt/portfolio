import { motion } from "framer-motion";
import { ArrowUpRight, Blocks, Code2, Gamepad2, Server } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Services() {
  const { t } = useTranslation();
  const services = [
    { number: "01", title: t("services.items.0.title"), description: t("services.items.0.desc"), tech: t("services.items.0.tech"), icon: Code2 },
    { number: "02", title: t("services.items.1.title"), description: t("services.items.1.desc"), tech: t("services.items.1.tech"), icon: Server },
    { number: "03", title: t("services.items.2.title"), description: t("services.items.2.desc"), tech: t("services.items.2.tech"), icon: Gamepad2 },
    { number: "04", title: t("services.items.3.title"), description: t("services.items.3.desc"), tech: t("services.items.3.tech"), icon: Blocks },
  ];

  return (
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mb-12 max-w-3xl"><span className="ice-kicker mb-5">02 / Expertise</span><h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">{t("services.title")}</h1><p className="mt-6 text-lg leading-8 text-muted-foreground">{t("services.desc")}</p></header>
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.article key={service.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }} className="group relative overflow-hidden rounded-3xl border border-primary/15 bg-slate-950/30 p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/[0.06] sm:p-8">
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-400/10 blur-3xl transition-all group-hover:bg-cyan-300/20" />
              <div className="relative"><div className="flex items-start justify-between"><span className="font-mono text-xs font-bold tracking-[0.25em] text-primary/70">{service.number}</span><div className="rounded-2xl border border-primary/20 bg-primary/10 p-3 text-primary"><service.icon className="h-6 w-6" /></div></div><h2 className="mt-12 text-2xl font-bold tracking-tight">{service.title}</h2><p className="mt-4 min-h-20 leading-7 text-muted-foreground">{service.description}</p><div className="mt-7 flex items-center justify-between border-t border-primary/15 pt-5"><span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-200/65">{service.tech}</span><ArrowUpRight className="h-5 w-5 text-primary/60 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" /></div></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}