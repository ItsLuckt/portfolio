import { useEffect } from "react";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ExternalLink, Play, CheckCircle2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects } from "@/data/projects";
import NotFound from "@/pages/not-found";
import { useTranslation } from "react-i18next";

export default function ProjectDetail() {
  const [match, params] = useRoute("/project/:slug");
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);

  if (!match || !params) return <NotFound />;
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) return <NotFound />;

  const title = t(`projects_data.${project.slug}.title`, { defaultValue: project.title });
  const category = t(`projects_data.${project.slug}.category`, { defaultValue: project.category });
  const longDescription = t(`projects_data.${project.slug}.longDescription`, { defaultValue: project.longDescription });
  const features = t(`projects_data.${project.slug}.features`, { returnObjects: true, defaultValue: project.features }) as string[];

  return (
    <main className="min-h-screen px-5 pb-20 pt-8 text-foreground sm:px-8 sm:pt-12">
      <div className="mx-auto max-w-5xl">
        <Link href="/projects" className="mb-8 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />{t("project_detail.back")}
        </Link>

        <motion.article initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          {project.images?.length ? (
            <div className="mb-9 aspect-[16/8] overflow-hidden rounded-xl border border-border bg-secondary/50">
              <img src={project.images[0]} alt={title} className="h-full w-full object-cover" />
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="site-kicker">{category}</span>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {project.tags.map((tag) => <span key={tag} className="font-mono text-[0.68rem] text-muted-foreground">{tag}</span>)}
            </div>
          </div>
          <h1 className="mt-5 text-5xl leading-[.96] sm:text-7xl">{title}</h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-muted-foreground sm:text-xl">{longDescription}</p>

          <div className="mt-12 grid gap-10 border-t border-border pt-8 md:grid-cols-[1fr_260px]">
            <section>
              <h2 className="flex items-center gap-3 text-3xl">{t("project_detail.features")}<CheckCircle2 className="h-5 w-5 text-primary" /></h2>
              <ul className="mt-6 divide-y divide-border/75">
                {features?.map((feature, index) => (
                  <li key={`${index}-${feature}`} className="flex gap-4 py-4 text-sm leading-7 text-muted-foreground sm:text-base">
                    <span className="mt-1 font-mono text-xs text-primary">0{index + 1}</span>{feature}
                  </li>
                ))}
              </ul>
            </section>

            <aside className="h-fit border-t border-border pt-5 md:sticky md:top-8">
              <h2 className="text-xl">{t("project_detail.links")}</h2>
              <div className="mt-5 space-y-2">
                {project.links.demo && project.links.demo !== "#" && (
                  <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85">
                    {project.category.includes("Roblox") ? <Play className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                    {t("project_detail.view_project")}<ArrowUpRight className="ml-auto h-4 w-4" />
                  </a>
                )}
                {project.links.github && project.links.github !== "#" && (
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                    <SiGithub className="h-4 w-4" />{t("project_detail.view_code")}<ArrowUpRight className="ml-auto h-4 w-4" />
                  </a>
                )}
              </div>
            </aside>
          </div>
        </motion.article>
      </div>
    </main>
  );
}
