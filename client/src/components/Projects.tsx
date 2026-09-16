import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/data/projects";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";

function ProjectCard({ project, index, t }: { project: Project; index: number; t: (key: string, options?: Record<string, unknown>) => string }) {
  const title = t(`projects_data.${project.slug}.title`, { defaultValue: project.title });
  const description = t(`projects_data.${project.slug}.description`, { defaultValue: project.description });
  const category = t(`projects_data.${project.slug}.category`, { defaultValue: project.category });

  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group grid border-b border-foreground/15 py-8 md:grid-cols-[0.12fr_0.75fr_1fr_0.2fr] md:items-start md:gap-8">
      <span className="font-mono text-xs font-bold text-primary">{String(index + 1).padStart(2, "0")}</span>
      <div className="relative mt-4 aspect-[16/9] overflow-hidden bg-secondary md:mt-0">
        {project.images?.length ? <img src={project.images[0]} alt={title} loading="lazy" className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" /> : <div className="flex h-full items-center justify-center"><FolderGit2 className="h-16 w-16 text-primary/30" /></div>}
        <span className="absolute bottom-3 left-3 bg-background px-2 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-wider">{category}</span>
      </div>
      <div className="mt-6 md:mt-0">
        <Link href={`/project/${project.slug}`} className="inline-flex items-center gap-3">
          <h2 className="text-3xl font-black uppercase leading-none tracking-[-0.05em] transition-colors group-hover:text-primary sm:text-5xl">{title}</h2>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </Link>
        <p className="mt-5 max-w-xl leading-7 text-muted-foreground">{description}</p>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">{project.tags.map((tag) => <span key={tag} className="font-mono text-[0.65rem] font-bold uppercase text-foreground/50">#{tag.replace(/\s+/g, "-")}</span>)}</div>
      </div>
      <div className="mt-6 flex gap-2 md:mt-0 md:justify-end">
        {project.links.demo !== "#" && <a href={project.links.demo} target="_blank" rel="noopener noreferrer"><Button size="sm" className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90"><ExternalLink className="mr-2 h-3.5 w-3.5" />{t("projects.btn_visit")}</Button></a>}
        {project.links.github && project.links.github !== "#" && <a href={project.links.github} target="_blank" rel="noopener noreferrer"><Button size="sm" variant="outline" className="rounded-none border-foreground/25 hover:border-primary hover:bg-transparent hover:text-primary"><SiGithub className="mr-2 h-3.5 w-3.5" />{t("projects.btn_code")}</Button></a>}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16">
      <motion.header initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-8 border-b border-foreground/15 pb-12 md:grid-cols-[0.4fr_1fr] md:items-end">
        <span className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">01 / Réalisations</span>
        <div><h1 className="text-4xl font-black uppercase leading-[0.9] tracking-[-0.06em] sm:text-7xl">{t("projects.title")}</h1><p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">{t("projects.desc")}</p></div>
      </motion.header>
      <div className="mt-4">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} t={t} />)}</div>
    </section>
  );
}