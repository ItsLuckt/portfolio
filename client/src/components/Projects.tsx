import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects, type Project } from "@/data/projects";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";

function ProjectCard({ project, index, t }: { project: Project; index: number; t: (key: string, options?: Record<string, unknown>) => string }) {
  const title = t(`projects_data.${project.slug}.title`, { defaultValue: project.title });
  const description = t(`projects_data.${project.slug}.description`, { defaultValue: project.description });
  const category = t(`projects_data.${project.slug}.category`, { defaultValue: project.category });
  return (
    <motion.article initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.045, duration: 0.35 }} className="surface-panel group overflow-hidden transition-colors hover:border-primary/45">
      <div className="grid md:grid-cols-[.9fr_1.1fr]">
        <div className="relative min-h-60 overflow-hidden border-b border-border/80 bg-secondary/50 md:min-h-72 md:border-b-0 md:border-r">
          {project.images?.length ? <img src={project.images[0]} alt={title} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.025]" /> : <div className="absolute inset-0 flex items-center justify-center"><FolderGit2 className="h-14 w-14 text-muted-foreground/30" /></div>}
          <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" />
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <span className="site-kicker w-fit">{category}</span>
          <Link href={`/project/${project.slug}`} className="mt-5 flex items-center gap-2 text-3xl leading-tight text-foreground transition-colors hover:text-primary sm:text-4xl">
            {title}<ArrowUpRight className="h-5 w-5 shrink-0 text-primary/75 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <p className="mt-4 flex-1 leading-7 text-muted-foreground">{description}</p>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">{project.tags.map((tag) => <span key={tag} className="font-mono text-[0.68rem] text-muted-foreground">{tag}</span>)}</div>
          <div className="mt-7 flex flex-wrap gap-4 border-t border-border/80 pt-5">
            {project.links.demo !== "#" && <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85"><ExternalLink className="h-4 w-4" />{t("projects.btn_visit")}</a>}
            {project.links.github && project.links.github !== "#" && <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-md px-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"><SiGithub className="h-4 w-4" />{t("projects.btn_code")}</a>}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  return <section className="relative py-8 md:py-14"><div className="mx-auto max-w-7xl px-5 sm:px-8"><motion.header initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 max-w-3xl"><span className="site-kicker mb-5">{t("projects.badge")}</span><h1 className="mt-5 text-5xl leading-[.98] sm:text-7xl">{t("projects.title")}</h1><p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{t("projects.desc")}</p></motion.header><div className="space-y-4">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} t={t} />)}</div></div></section>;
}