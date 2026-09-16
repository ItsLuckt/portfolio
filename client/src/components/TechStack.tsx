import { motion } from "framer-motion";
import { Languages, TerminalSquare } from "lucide-react";
import { SiDart, SiGit, SiHtml5, SiJavascript, SiLua, SiMysql, SiNodedotjs, SiPython, SiReact, SiRoblox, SiTypescript } from "react-icons/si";
import { useTranslation } from "react-i18next";

export default function TechStack() {
  const { t } = useTranslation();
  const groups = [
    { title: t("techstack.categories.0.title"), skills: [["Python", SiPython], ["Node.js", SiNodedotjs], ["MySQL", SiMysql]] },
    { title: t("techstack.categories.1.title"), skills: [["React", SiReact], ["TypeScript", SiTypescript], ["JavaScript", SiJavascript], ["HTML / CSS", SiHtml5]] },
    { title: t("techstack.categories.2.title"), skills: [["Luau", SiRoblox], ["Lua", SiLua], ["Dart", SiDart]] },
    { title: t("techstack.categories.3.title"), skills: [["Git", SiGit]] },
    { title: t("techstack.categories.4.title"), skills: [[t("techstack.categories.4.skills.0.name"), Languages], [t("techstack.categories.4.skills.1.name"), Languages], [t("techstack.categories.4.skills.2.name"), Languages]] },
  ] as const;

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16">
      <header className="grid gap-8 border-b border-foreground/15 pb-12 md:grid-cols-[0.4fr_1fr] md:items-end">
        <span className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary"><TerminalSquare className="h-4 w-4" />04 / Stack</span>
        <div><h1 className="text-4xl font-black uppercase leading-[0.9] tracking-[-0.06em] sm:text-7xl">{t("techstack.title")}</h1><p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">{t("techstack.desc")}</p></div>
      </header>
      <div className="mt-12 grid border-l border-t border-foreground/15 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group, index) => (
          <motion.div key={group.title} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="border-b border-r border-foreground/15 p-6">
            <span className="font-mono text-xs text-primary">0{index + 1}</span>
            <h2 className="mt-6 text-xl font-black uppercase">{group.title}</h2>
            <div className="mt-8 space-y-3">{group.skills.map(([name, Icon]) => <div key={name} className="flex items-center justify-between border-b border-foreground/10 pb-3 text-sm font-bold"><span>{name}</span><Icon className="h-5 w-5 text-primary" /></div>)}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}