import { motion } from "framer-motion";
import {
  SiPython, SiMysql, SiDart, SiReact, SiTypescript, SiJavascript,
  SiHtml5, SiLua, SiRoblox, SiNodedotjs, SiGit,
} from "react-icons/si";
import { useTranslation } from "react-i18next";
import { Languages, TerminalSquare } from "lucide-react";

export default function TechStack() {
  const { t } = useTranslation();
  const categories = [
    { title: t("techstack.categories.0.title"), skills: [
      { name: "Python", icon: SiPython, color: "#67e8f9", desc: t("techstack.categories.0.skills.0.desc") },
      { name: "Node.js", icon: SiNodedotjs, color: "#7dd3fc", desc: t("techstack.categories.0.skills.1.desc") },
      { name: "MySQL", icon: SiMysql, color: "#38bdf8", desc: t("techstack.categories.0.skills.2.desc") },
    ] },
    { title: t("techstack.categories.1.title"), skills: [
      { name: "React", icon: SiReact, color: "#67e8f9", desc: t("techstack.categories.1.skills.0.desc") },
      { name: "TypeScript", icon: SiTypescript, color: "#7dd3fc", desc: t("techstack.categories.1.skills.1.desc") },
      { name: "JavaScript", icon: SiJavascript, color: "#bae6fd", desc: t("techstack.categories.1.skills.2.desc") },
      { name: "HTML5/CSS3", icon: SiHtml5, color: "#38bdf8", desc: t("techstack.categories.1.skills.3.desc") },
    ] },
    { title: t("techstack.categories.2.title"), skills: [
      { name: "Luau", icon: SiRoblox, color: "#67e8f9", desc: t("techstack.categories.2.skills.0.desc") },
      { name: "Lua", icon: SiLua, color: "#7dd3fc", desc: t("techstack.categories.2.skills.1.desc") },
      { name: "Dart", icon: SiDart, color: "#38bdf8", desc: t("techstack.categories.2.skills.2.desc") },
    ] },
    { title: t("techstack.categories.3.title"), skills: [
      { name: "Git", icon: SiGit, color: "#67e8f9", desc: t("techstack.categories.3.skills.0.desc") },
    ] },
    { title: t("techstack.categories.4.title"), skills: [
      { name: t("techstack.categories.4.skills.0.name"), icon: Languages, color: "#67e8f9", desc: t("techstack.categories.4.skills.0.desc") },
      { name: t("techstack.categories.4.skills.1.name"), icon: Languages, color: "#7dd3fc", desc: t("techstack.categories.4.skills.1.desc") },
      { name: t("techstack.categories.4.skills.2.name"), icon: Languages, color: "#38bdf8", desc: t("techstack.categories.4.skills.2.desc") },
    ] },
  ];

  return (
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 max-w-3xl">
          <span className="ice-kicker mb-5"><TerminalSquare className="h-3.5 w-3.5" />{t("techstack.badge")}</span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">{t("techstack.title")}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{t("techstack.desc")}</p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <motion.article key={category.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="rounded-3xl border border-primary/15 bg-slate-950/25 p-6 backdrop-blur-xl transition-all hover:border-primary/40 hover:bg-primary/[0.05]">
              <h2 className="mb-6 text-xl font-bold tracking-tight">{category.title}</h2>
              <div className="space-y-2">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex gap-3 rounded-2xl border border-transparent p-3 transition-colors hover:border-primary/15 hover:bg-primary/[0.06]">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10">
                      <skill.icon className="h-5 w-5" style={{ color: skill.color }} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-foreground">{skill.name}</h3>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">{skill.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}