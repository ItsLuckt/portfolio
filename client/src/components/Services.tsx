import { motion } from "framer-motion";
import { Blocks, Code2, Gamepad2, Server } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Services() {
  const { t } = useTranslation();
  const services = [
    { number: "01", title: t("services.items.2.title"), description: t("services.items.2.desc"), tech: t("services.items.2.tech"), icon: Gamepad2 },
    { number: "02", title: t("services.items.0.title"), description: t("services.items.0.desc"), tech: t("services.items.0.tech"), icon: Code2 },
    { number: "03", title: t("services.items.1.title"), description: t("services.items.1.desc"), tech: t("services.items.1.tech"), icon: Server },
    { number: "04", title: t("services.items.3.title"), description: t("services.items.3.desc"), tech: t("services.items.3.tech"), icon: Blocks },
  ];

  return (
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mb-12 max-w-3xl"><span className="site-kicker mb-5">{t("services.badge")}</span><h1 className="mt-5 text-5xl leading-[.98] sm:text-7xl">{t("services.title")}</h1><p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{t("services.desc")}</p></header>
        <div className="grid gap-3 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.article key={service.number} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.045, duration: 0.35 }} className={`surface-panel group p-6 transition-colors hover:border-primary/45 sm:p-8 ${index === 0 ? "md:row-span-2 md:flex md:flex-col md:justify-between" : ""}`}>
              <div className="flex items-start justify-between">
                <span className="font-mono text-[0.68rem] tracking-[0.16em] text-muted-foreground">{service.number}</span>
                <service.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div className={index === 0 ? "mt-16" : "mt-10"}>
                <h2 className="text-3xl leading-tight sm:text-4xl">{service.title}</h2>
                <p className="mt-4 max-w-xl leading-7 text-muted-foreground">{service.description}</p>
              </div>
              <div className="mt-7 border-t border-border/80 pt-4 text-xs font-medium text-muted-foreground">{service.tech}</div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}