import { motion } from "framer-motion";
import { Languages, TerminalSquare } from "lucide-react";
import { SiDart, SiGit, SiHtml5, SiJavascript, SiLua, SiMysql, SiNodedotjs, SiPython, SiReact, SiRoblox, SiTypescript } from "react-icons/si";
import { useTranslation } from "react-i18next";

export default function TechStack() {
  const { t } = useTranslation();
  const groups = [
    { title: t("techstack.categories.2.title"), skills: [["Luau", SiRoblox], ["Lua", SiLua], ["Dart", SiDart]] },
    { title: t("techstack.categories.0.title"), skills: [["Python", SiPython], ["Node.js", SiNodedotjs], ["MySQL", SiMysql]] },
    { title: t("techstack.categories.1.title"), skills: [["React", SiReact], ["TypeScript", SiTypescript], ["JavaScript", SiJavascript], ["HTML / CSS", SiHtml5]] },
    { title: t("techstack.categories.3.title"), skills: [["Git", SiGit]] },
    { title: t("techstack.categories.4.title"), skills: [[t("techstack.categories.4.skills.0.name"), Languages], [t("techstack.categories.4.skills.1.name"), Languages], [t("techstack.categories.4.skills.2.name"), Languages]] },
  ] as const;

  return (
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mb-12 max-w-3xl"><span className="site-kicker mb-5"><TerminalSquare className="h-3.5 w-3.5" />{t("techstack.badge")}</span><h1 className="mt-5 text-5xl leading-[.98] sm:text-7xl">{t("techstack.title")}</h1><p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{t("techstack.desc")}</p></header>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {groups.map((group, index) => (
            <motion.article key={group.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04, duration: 0.35 }} className={`surface-panel p-6 sm:p-7 ${index === 0 ? "xl:row-span-2" : ""}`}>
              <div className="flex items-center justify-between border-b border-border/80 pb-4"><h2 className="text-2xl leading-tight">{group.title}</h2><span className="font-mono text-[0.65rem] text-muted-foreground">0{index + 1}</span></div>
              <div className="mt-3 divide-y divide-border/70">{group.skills.map(([name, Icon]) => <div key={name} className="flex items-center justify-between gap-4 py-3.5"><span className={`text-sm font-medium ${name === "Luau" ? "text-foreground" : "text-muted-foreground"}`}>{name}</span><Icon className={`h-[18px] w-[18px] ${name === "Luau" ? "text-primary" : "text-muted-foreground"}`} aria-hidden="true" /></div>)}</div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}