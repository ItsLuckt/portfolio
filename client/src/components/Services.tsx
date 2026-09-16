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
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16">
      <header className="grid gap-8 border-b border-foreground/15 pb-12 md:grid-cols-[0.4fr_1fr] md:items-end">
        <span className="text-xs font-black uppercase tracking-[0.25em] text-primary">02 / Expertise</span>
        <div><h1 className="max-w-4xl text-4xl font-black uppercase leading-[0.9] tracking-[-0.06em] sm:text-7xl">{t("services.title")}</h1><p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">{t("services.desc")}</p></div>
      </header>
      <div className="mt-12 divide-y divide-foreground/15 border-y border-foreground/15">
        {services.map((service, index) => (
          <motion.article key={service.number} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="group grid gap-6 py-8 transition-colors hover:bg-primary hover:text-primary-foreground md:grid-cols-[0.18fr_0.55fr_1fr_0.2fr] md:items-center md:gap-8">
            <span className="font-mono text-sm font-bold text-primary group-hover:text-primary-foreground/70">{service.number}</span>
            <div className="flex items-center gap-4"><service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground" /><h2 className="text-2xl font-black uppercase tracking-tight">{service.title}</h2></div>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground group-hover:text-primary-foreground/75">{service.description}</p>
            <div className="flex items-center justify-between gap-4 md:block md:text-right"><span className="text-xs font-bold uppercase tracking-wider text-foreground/50 group-hover:text-primary-foreground/60">{service.tech}</span><ArrowUpRight className="ml-auto h-5 w-5 text-primary group-hover:text-primary-foreground" /></div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}