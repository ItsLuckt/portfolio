import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight, FolderGit2, Layers } from "lucide-react";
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
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-3xl border border-primary/15 bg-slate-950/25 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/40"
    >
      <div className="grid md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-64 overflow-hidden border-b border-primary/10 md:border-b-0 md:border-r">
          {project.images?.length ? (
            <img src={project.images[0]} alt={title} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-primary/5"><FolderGit2 className="h-20 w-20 text-primary/20" /></div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
          <div className="absolute bottom-5 left-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-cyan-100/70">{String(index + 1).padStart(2, "0")} / 03</div>
        </div>

        <div className="flex flex-col p-7 sm:p-9">
          <span className="ice-kicker w-fit">{category}</span>
          <Link href={`/project/${project.slug}`} className="mt-5 block">
            <h2 className="flex items-center gap-2 text-2xl font-black tracking-tight transition-colors group-hover:text-primary sm:text-3xl">
              {title}
              <ArrowUpRight className="h-5 w-5 text-primary/45 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
            </h2>
          </Link>
          <p className="mt-4 flex-1 leading-7 text-muted-foreground">{description}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {project.tags.map((tag) => <span key={tag} className="rounded-full border border-primary/15 bg-primary/5 px-2.5 py-1 font-mono text-[0.65rem] font-bold text-cyan-100/65">{tag}</span>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3 border-t border-primary/15 pt-5">
            {project.links.demo !== "#" && (
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                <Button className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"><ExternalLink className="mr-2 h-4 w-4" />{t("projects.btn_visit")}</Button>
              </a>
            )}
            {project.links.github && project.links.github !== "#" && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="rounded-xl border-primary/20 bg-transparent hover:border-primary/50 hover:bg-primary/10"><SiGithub className="mr-2 h-4 w-4" />{t("projects.btn_code")}</Button>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  return (
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 max-w-3xl">
          <span className="ice-kicker mb-5"><Layers className="h-3.5 w-3.5" />{t("projects.badge")}</span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">{t("projects.title")}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{t("projects.desc")}</p>
        </motion.div>
        <div className="space-y-5">
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} t={t} />)}
        </div>
      </div>
    </section>
  );
}