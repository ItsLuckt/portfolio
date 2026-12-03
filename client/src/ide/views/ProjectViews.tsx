import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink as ExternalIcon, Play } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects, type Project } from "@/data/projects";
import { useWorkbench } from "../store";
import { hasLink, projectText } from "../content";
import { NotFoundView } from "./ProfileViews";
import { Doc, H1, H2, Kicker, P } from "./md";

const isRoblox = (project: Project) => project.category.toLowerCase().includes("roblox");

function CodePlaceholder({ project }: { project: Project }) {
  const { t } = useTranslation();
  const variable = project.slug.split("-")[0];
  return (
    <pre className="card-code" aria-hidden="true">
      <span className="syn-comment">-- {project.slug}</span>{"\n"}
      <span className="syn-keyword">local</span> {variable} = {"{"}{"\n"}
      {project.status ? (
        <>{"  "}status = <span className="syn-string">"{t("ide.cards.in_development")}"</span>,{"\n"}</>
      ) : null}
      {"  "}stack = <span className="syn-type">"{project.tags.slice(0, 3).join(" · ")}"</span>{"\n"}
      {"}"}
    </pre>
  );
}

function StatusBadge({ project }: { project: Project }) {
  const { t } = useTranslation();
  if (project.status !== "in-development") return null;
  return <span className="status-badge"><i aria-hidden="true" />{t("ide.cards.in_development")}</span>;
}

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useTranslation();
  const { openFile } = useWorkbench();
  const text = projectText(t, project);
  const open = () => openFile(`project:${project.slug}`);
  return (
    <article className="project-card">
      <button type="button" onClick={open} className="project-card-media" aria-label={t("ide.projects_view.open", { name: text.title })}>
        {project.images?.length ? <img src={project.images[0]} alt="" loading="lazy" /> : <CodePlaceholder project={project} />}
        <span className="project-card-badge">{text.category}</span>
      </button>
      <div className="project-card-body">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="project-card-kicker">{text.category}</p>
          <StatusBadge project={project} />
        </div>
        <h3 className="project-card-title">
          <button type="button" onClick={open}>{text.title}</button>
        </h3>
        <p className="project-card-desc">{text.description}</p>
        <ul className="project-card-tags" aria-label={t("ide.project.technologies")}>
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-card-links">
          <button type="button" onClick={open}>{t("ide.cards.details")}<ArrowUpRight className="h-3 w-3" aria-hidden="true" /></button>
          {hasLink(project.links.demo) ? (
            <a href={project.links.demo} target="_blank" rel="noopener noreferrer">{t("ide.cards.visit")}<ExternalIcon className="h-3 w-3" aria-hidden="true" /></a>
          ) : null}
          {hasLink(project.links.github) ? (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer"><SiGithub className="h-3 w-3" aria-hidden="true" />GitHub</a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectGrid() {
  return (
    <div className="project-grid">
      {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
    </div>
  );
}

export function ProjectsIndexView() {
  const { t } = useTranslation();
  return (
    <Doc>
      <Kicker>{t("projects.badge")}</Kicker>
      <H1>{t("projects.title")}</H1>
      <P lead>{t("projects.desc")}</P>
      <ProjectGrid />
    </Doc>
  );
}

export function ProjectView({ slug }: { slug?: string }) {
  const { t } = useTranslation();
  const { openFile } = useWorkbench();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFoundView />;
  const text = projectText(t, project);

  return (
    <Doc>
      <button type="button" onClick={() => openFile("projects")} className="back-link">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        {t("project_detail.back")}
      </button>

      {project.images?.length ? (
        <figure className="project-hero">
          <img src={project.images[0]} alt={text.title} />
        </figure>
      ) : null}

      <ul className="project-tags-inline" aria-label={t("ide.project.technologies")}>
        {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <Kicker>{text.category}</Kicker>
        <span className="-mt-[18px]"><StatusBadge project={project} /></span>
      </div>
      <H1>{text.title}</H1>
      <P lead>{text.longDescription}</P>

      <div className={`project-detail-grid ${text.features.length ? "" : "is-single"}`}>
        {text.features.length ? (
        <section>
          <H2 icon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}>{t("project_detail.features")}</H2>
          <ol className="feature-list">
            {text.features.map((feature, index) => (
              <li key={`${index}-${feature}`}>
                <span className="feature-index">{String(index + 1).padStart(2, "0")}</span>
                <span>{feature}</span>
              </li>
            ))}
          </ol>
        </section>
        ) : null}
        {hasLink(project.links.demo) || hasLink(project.links.github) ? (
        <aside className="project-links-box">
          <h2>{t("project_detail.links")}</h2>
          {hasLink(project.links.demo) ? (
            <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="vsc-button w-full justify-between">
              <span className="inline-flex items-center gap-2">{isRoblox(project) ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <ExternalIcon className="h-3.5 w-3.5" aria-hidden="true" />}{t("project_detail.view_project")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
          {hasLink(project.links.github) ? (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="vsc-button vsc-button-secondary w-full justify-between">
              <span className="inline-flex items-center gap-2"><SiGithub className="h-3.5 w-3.5" aria-hidden="true" />{t("project_detail.view_code")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </aside>
        ) : null}
      </div>
    </Doc>
  );
}
