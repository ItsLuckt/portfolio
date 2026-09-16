import { motion } from "framer-motion";
import { Code2, Server, Gamepad2, Blocks, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Services() {
  const { t } = useTranslation();
  const services = [
    { title: t("services.items.0.title"), description: t("services.items.0.desc"), icon: Code2, tech: t("services.items.0.tech"), index: "01" },
    { title: t("services.items.1.title"), description: t("services.items.1.desc"), icon: Server, tech: t("services.items.1.tech"), index: "02" },
    { title: t("services.items.2.title"), description: t("services.items.2.desc"), icon: Gamepad2, tech: t("services.items.2.tech"), index: "03" },
    { title: t("services.items.3.title"), description: t("services.items.3.desc"), icon: Blocks, tech: t("services.items.3.tech"), index: "04" },
  ];

  return (
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 max-w-3xl">
          <span className="ice-kicker mb-5">{t("services.badge")}</span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">{t("services.title")}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{t("services.desc")}</p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-primary/15 bg-slate-950/25 p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/45 hover:bg-primary/[0.07] sm:p-9"
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl transition-all group-hover:bg-cyan-300/20" />
              <div className="relative flex h-full flex-col">
                <div className="mb-12 flex items-start justify-between">
                  <div className="rounded-2xl border border-primary/20 bg-primary/10 p-3.5 text-primary transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-xs font-bold tracking-[0.25em] text-primary/55">{service.index}</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{service.title}</h2>
                <p className="mt-4 flex-1 leading-7 text-muted-foreground">{service.description}</p>
                <div className="mt-8 flex items-center justify-between border-t border-primary/15 pt-5">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-200/65">{service.tech}</span>
                  <ArrowUpRight className="h-5 w-5 text-primary/50 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}