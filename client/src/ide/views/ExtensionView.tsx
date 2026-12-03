import { useTranslation } from "react-i18next";
import { CheckCircle2 } from "lucide-react";
import { extensionId } from "../fs";
import { projectsUsingSkill, skillByExtensionId } from "../catalog";
import { getCategories, projectText } from "../content";
import { useWorkbench } from "../store";
import { NotFoundView } from "./ProfileViews";
import { Doc, H2, P, Tag } from "./md";

export function ExtensionView({ name }: { name?: string }) {
  const { t } = useTranslation();
  const { openFile } = useWorkbench();
  const skill = name ? skillByExtensionId(extensionId(name)) : undefined;
  if (!skill) return <NotFoundView />;
  const category = getCategories(t)[skill.category];
  const description = category?.skills[skill.index]?.desc ?? "";
  const usedIn = projectsUsingSkill(skill);
  const Icon = skill.icon;

  return (
    <Doc>
      <header className="flex flex-col gap-5 border-b border-[color:var(--vsc-border)] pb-6 sm:flex-row sm:items-start">
        <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-md bg-[color:var(--vsc-sidebar)]">
          <Icon className="h-14 w-14" style={{ color: skill.color }} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h1 className="text-[26px] font-semibold leading-tight text-[color:var(--vsc-fg-strong)]">{skill.name}</h1>
          <p className="mt-1 text-[13px] text-[color:var(--vsc-link)]">ItsLuckt · {category?.title}</p>
          <p className="mt-3 text-[14px] leading-6">{description}</p>
          <p className="mt-4 inline-flex items-center gap-1.5 text-[12px] text-[color:var(--vsc-fg-muted)]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[color:var(--status-ok)]" aria-hidden="true" />
            {t("ide.extensions.enabled")}
          </p>
        </div>
      </header>

      <H2>{t("ide.extensions.used_in")}</H2>
      {usedIn.length ? (
        <ul className="grid gap-2">
          {usedIn.map((project) => {
            const text = projectText(t, project);
            return (
              <li key={project.slug}>
                <button type="button" onClick={() => openFile(`project:${project.slug}`)} className="vsc-list-card">
                  <span className="font-semibold text-[color:var(--vsc-fg-strong)]">{text.title}</span>
                  <span className="text-[12px] text-[color:var(--vsc-fg-muted)]">{text.category}</span>
                  <span className="mt-1 flex flex-wrap gap-1">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <P>{t("ide.extensions.not_used")}</P>
      )}
    </Doc>
  );
}
