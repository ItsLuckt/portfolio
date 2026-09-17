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
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mb-12 max-w-3xl"><span className="ice-kicker mb-5"><TerminalSquare className="h-3.5 w-3.5" />04 / Stack</span><h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">{t("techstack.title")}</h1><p className="mt-6 text-lg leading-8 text-muted-foreground">{t("techstack.desc")}</p></header>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {groups.map((group, index) => (
            <motion.article key={group.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="rounded-3xl border border-primary/15 bg-slate-950/30 p-6 backdrop-blur-xl transition-colors hover:border-primary/35 hover:bg-primary/[0.05]">
              <div className="flex items-center justify-between"><h2 className="text-xl font-bold">{group.title}</h2><span className="font-mono text-xs text-primary">0{index + 1}</span></div>
              <div className="mt-7 space-y-2">{group.skills.map(([name, Icon]) => <div key={name} className="flex items-center justify-between rounded-2xl border border-transparent px-3 py-3 transition-colors hover:border-primary/15 hover:bg-primary/[0.06]"><span className="text-sm font-bold">{name}</span><Icon className="h-5 w-5 text-primary" /></div>)}</div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}