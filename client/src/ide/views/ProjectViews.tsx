import { useTranslation } from "react-i18next";
import { ExternalLink as ExternalIcon, FolderGit2, Play } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects, type Project } from "@/data/projects";
import { useWorkbench } from "../store";
import { hasLink, projectText } from "../content";
import { NotFoundView } from "./ProfileViews";
import { ActionButton, Doc, Frontmatter, H1, H2, LI, P, Tag, UL } from "./md";

const isRoblox = (project: Project) => project.category.toLowerCase().includes("roblox");

function ProjectLinks({ project }: { project: Project }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-wrap gap-2">
      {hasLink(project.links.demo) ? (
        <ActionButton primary href={project.links.demo} icon={isRoblox(project) ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <ExternalIcon className="h-3.5 w-3.5" aria-hidden="true" />}>
          {t("project_detail.view_project")}
        </ActionButton>
      ) : null}
      {hasLink(project.links.github) ? (
        <ActionButton href={project.links.github} icon={<SiGithub className="h-3.5 w-3.5" aria-hidden="true" />}>
          {t("project_detail.view_code")}
        </ActionButton>
      ) : null}
    </div>
  );
}

export function ProjectsIndexView() {
  const { t } = useTranslation();
  const { openFile } = useWorkbench();
  return (
    <Doc>
      <Frontmatter entries={[["section", <span className="text-[color:var(--syn-string)]">{t("projects.badge")}</span>], ["count", <span className="text-[color:var(--syn-number)]">{projects.length}</span>]]} />
      <H1>{t("projects.title")}</H1>
      <P lead>{t("projects.desc")}</P>
      <div className="mt-6 grid gap-4">
        {projects.map((project) => {
          const text = projectText(t, project);
          return (
            <article key={project.slug} className="project-card">
              <button type="button" onClick={() => openFile(`project:${project.slug}`)} className="project-card-media" aria-label={t("ide.projects_view.open", { name: text.title })}>
                {project.images?.length ? (
                  <img src={project.images[0]} alt="" loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <FolderGit2 className="h-10 w-10 text-[color:var(--vsc-fg-muted)] opacity-40" aria-hidden="true" />
                )}
              </button>
              <div className="flex min-w-0 flex-col p-4 sm:p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[color:var(--vsc-fg-muted)]">{text.category}</p>
                <h2 className="mt-1.5 text-lg font-semibold">
                  <button type="button" onClick={() => openFile(`project:${project.slug}`)} className="md-link text-left">
                    {text.title}
                  </button>
                  <span className="ml-2 font-mono text-xs font-normal text-[color:var(--vsc-fg-muted)]">{project.slug}.md</span>
                </h2>
                <p className="mt-2 text-[14px] leading-6 text-[color:var(--vsc-fg)]">{text.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                <div className="mt-4"><ProjectLinks project={project} /></div>
              </div>
            </article>
          );
        })}
      </div>
    </Doc>
  );
}

export function ProjectView({ slug }: { slug?: string }) {
  const { t } = useTranslation();
  const { openFile } = useWorkbench();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFoundView />;
  const text = projectText(t, project);

  const entries: [string, React.ReactNode][] = [
    ["title", <span className="text-[color:var(--syn-string)]">"{text.title}"</span>],
    ["category", <span className="text-[color:var(--syn-string)]">"{text.category}"</span>],
    ["tags", <span>[{project.tags.map((tag, index) => <span key={tag}><span className="text-[color:var(--syn-string)]">"{tag}"</span>{index < project.tags.length - 1 ? ", " : ""}</span>)}]</span>],
  ];
  if (hasLink(project.links.demo)) entries.push(["demo", <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="md-link break-all">{project.links.demo}</a>]);
  if (hasLink(project.links.github)) entries.push(["github", <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="md-link break-all">{project.links.github}</a>]);

  return (
    <Doc>
      <Frontmatter entries={entries} />
      <H1>{text.title}</H1>
      <P lead>{text.description}</P>
      <div className="mt-5"><ProjectLinks project={project} /></div>

      {project.images?.length ? (
        <>
          <H2>{t("ide.project.screenshots")}</H2>
          <div className="grid gap-3">
            {project.images.map((src, index) => (
              <figure key={src} className="overflow-hidden rounded-md border border-[color:var(--vsc-border)]">
                <img src={src} alt={`${text.title} — ${index + 1}`} loading="lazy" className="max-h-[420px] w-full object-cover" />
              </figure>
            ))}
          </div>
        </>
      ) : null}

      <H2>{t("ide.project.overview")}</H2>
      <P>{text.longDescription}</P>

      <H2>{t("project_detail.features")}</H2>
      <UL>
        {text.features.map((feature, index) => (
          <LI key={`${index}-${feature}`} marker={`${index + 1}.`}>{feature}</LI>
        ))}
      </UL>

      <H2>{t("ide.project.technologies")}</H2>
      <div className="flex flex-wrap gap-1.5">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>

      <div className="mt-10 border-t border-[color:var(--vsc-border)] pt-4">
        <button type="button" onClick={() => openFile("projects")} className="md-link text-[13px]">← {t("project_detail.back")}</button>
      </div>
    </Doc>
  );
}
