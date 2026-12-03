import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Check, ChevronDown, ChevronRight, Copy, ExternalLink as ExternalIcon, ListCollapse, Mail, MapPin, Moon, Play, Search, Sun, X } from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { projects } from "@/data/projects";
import { useTheme } from "@/hooks/use-theme";
import { CONTACT, fileById, LANGUAGES_CATEGORY, skills } from "./catalog";
import { getCategories, getFileLines, hasLink, projectText } from "./content";
import { FileIcon } from "./FileIcon";
import { extensionFile, ROOT_NAME, tree, treeFiles, type FileNode, type TreeNode } from "./fs";
import { SUPPORTED_LANGUAGES, currentLanguage } from "./i18n";
import { useWorkbench, type SidebarView } from "./store";
import { useResolvedTheme } from "./views/SettingsView";

function Section({ title, children, actions, defaultOpen = true, grow = false }: { title: string; children: ReactNode; actions?: ReactNode; defaultOpen?: boolean; grow?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className={`sidebar-section ${grow && open ? "min-h-0 flex-1" : ""}`}>
      <div className="sidebar-section-header group">
        <button type="button" className="flex min-w-0 flex-1 items-center gap-0.5 text-left" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" /> : <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
          <span className="truncate">{title}</span>
        </button>
        {actions ? <div className="flex items-center opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">{actions}</div> : null}
      </div>
      {open ? <div className={grow ? "min-h-0 flex-1 overflow-y-auto" : ""}>{children}</div> : null}
    </section>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="vsc-icon-button" title={label} aria-label={label} onClick={onClick}>
      {children}
    </button>
  );
}

interface FlatRow {
  node: TreeNode;
  depth: number;
  parent: string | null;
}

function flattenVisible(nodes: TreeNode[], expanded: Record<string, boolean>, depth = 0, parent: string | null = null): FlatRow[] {
  return nodes.flatMap((node) => {
    const row: FlatRow = { node, depth, parent };
    if (node.type === "folder" && expanded[node.path]) return [row, ...flattenVisible(node.children, expanded, depth + 1, node.path)];
    return [row];
  });
}

const rowKey = (node: TreeNode) => (node.type === "folder" ? `folder:${node.path}` : node.id);

function ExplorerView() {
  const { t } = useTranslation();
  const { state, openFile, pinFile, toggleFolder, collapseAll, closeFile } = useWorkbench();
  const rows = useMemo(() => flattenVisible(tree, state.expanded), [state.expanded]);
  const [focused, setFocused] = useState<string | null>(null);
  const treeRef = useRef<HTMLUListElement>(null);
  const activeKey = state.active ?? null;
  const tabbable = focused && rows.some((row) => rowKey(row.node) === focused) ? focused : rows.find((row) => rowKey(row.node) === activeKey) ? activeKey : rows[0] && rowKey(rows[0].node);

  const focusRow = (key: string) => {
    setFocused(key);
    const target = treeRef.current?.querySelector<HTMLElement>(`[data-key='${CSS.escape(key)}']`);
    if (target) target.focus();
    else requestAnimationFrame(() => treeRef.current?.querySelector<HTMLElement>(`[data-key='${CSS.escape(key)}']`)?.focus());
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>, index: number) => {
    const row = rows[index];
    const node = row.node;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (rows[index + 1]) focusRow(rowKey(rows[index + 1].node));
        break;
      case "ArrowUp":
        event.preventDefault();
        if (rows[index - 1]) focusRow(rowKey(rows[index - 1].node));
        break;
      case "ArrowRight":
        event.preventDefault();
        if (node.type === "folder") {
          if (!state.expanded[node.path]) toggleFolder(node.path, true);
          else if (rows[index + 1]?.parent === node.path) focusRow(rowKey(rows[index + 1].node));
        }
        break;
      case "ArrowLeft":
        event.preventDefault();
        if (node.type === "folder" && state.expanded[node.path]) toggleFolder(node.path, false);
        else if (row.parent) focusRow(`folder:${row.parent}`);
        break;
      case "Home":
        event.preventDefault();
        focusRow(rowKey(rows[0].node));
        break;
      case "End":
        event.preventDefault();
        focusRow(rowKey(rows[rows.length - 1].node));
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (node.type === "folder") toggleFolder(node.path);
        else openFile(node.id);
        break;
    }
  };

  const openEditors = state.tabs.map((id) => fileById(id)).filter((file): file is FileNode => Boolean(file));

  return (
    <>
      <Section title={t("ide.sidebar.open_editors")} defaultOpen={false}>
        {openEditors.length ? (
          <ul className="py-0.5">
            {openEditors.map((file) => (
              <li key={file.id} className={`tree-row group ${state.active === file.id ? "is-active" : ""}`}>
                <button type="button" className="flex min-w-0 flex-1 items-center gap-1.5 pl-5 text-left" onClick={() => openFile(file.id)}>
                  <FileIcon file={file} />
                  <span className={`truncate ${state.preview === file.id ? "italic" : ""}`}>{file.name}</span>
                  <span className="truncate text-[11px] text-[color:var(--vsc-fg-muted)]">{file.path.includes("/") ? file.path.split("/").slice(0, -1).join("/") : ""}</span>
                </button>
                <button type="button" className="vsc-icon-button mr-1 opacity-0 group-hover:opacity-100 focus:opacity-100" aria-label={`${t("ide.editor.close")} ${file.name}`} onClick={() => closeFile(file.id)}>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 py-2 text-[12px] text-[color:var(--vsc-fg-muted)]">{t("ide.sidebar.no_open")}</p>
        )}
      </Section>
      <Section
        title={ROOT_NAME}
        grow
        actions={
          <IconButton label={t("ide.sidebar.collapse_all")} onClick={collapseAll}>
            <ListCollapse className="h-4 w-4" aria-hidden="true" />
          </IconButton>
        }
      >
        <ul ref={treeRef} role="tree" aria-label={ROOT_NAME} className="pb-4">
          {rows.map((row, index) => {
            const { node, depth } = row;
            const key = rowKey(node);
            const isFolder = node.type === "folder";
            const open = isFolder && Boolean(state.expanded[node.path]);
            const active = !isFolder && state.active === node.id;
            return (
              <li
                key={key}
                data-key={key}
                role="treeitem"
                aria-level={depth + 1}
                aria-expanded={isFolder ? open : undefined}
                aria-selected={active}
                tabIndex={tabbable === key ? 0 : -1}
                className={`tree-row tree-animate ${active ? "is-active" : ""}`}
                style={{ paddingLeft: 8 + depth * 12 }}
                onFocus={() => setFocused(key)}
                onKeyDown={(event) => onKeyDown(event, index)}
                onClick={() => (isFolder ? toggleFolder(node.path) : openFile(node.id, { preview: true }))}
                onDoubleClick={() => !isFolder && pinFile(node.id)}
              >
                {Array.from({ length: depth }, (_, guide) => (
                  <span key={guide} className="tree-guide" style={{ left: 14 + guide * 12 }} aria-hidden="true" />
                ))}
                <span className="flex w-4 shrink-0 justify-center" aria-hidden="true">
                  {isFolder ? <ChevronRight className={`h-4 w-4 transition-transform duration-150 ${open ? "rotate-90" : ""}`} /> : null}
                </span>
                {!isFolder ? <FileIcon file={node} /> : null}
                <span className="truncate">{node.name}</span>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}

interface SearchHit {
  file: FileNode;
  matches: { line: string; index: number }[];
}

function Highlight({ text, index, length }: { text: string; index: number; length: number }) {
  const start = Math.max(0, index - 24);
  const prefix = (start > 0 ? "…" : "") + text.slice(start, index);
  return (
    <>
      {prefix}
      <mark className="search-mark">{text.slice(index, index + length)}</mark>
      {text.slice(index + length, index + length + 80)}
    </>
  );
}

function SearchView() {
  const { t } = useTranslation();
  const { state, setSearchQuery, openFile } = useWorkbench();
  const [matchCase, setMatchCase] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const query = state.searchQuery;

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const hits = useMemo<SearchHit[]>(() => {
    const needle = query.trim();
    if (needle.length < 2) return [];
    const normalize = (value: string) => (matchCase ? value : value.toLocaleLowerCase());
    const target = normalize(needle);
    return treeFiles
      .map((file) => {
        const lines = getFileLines(file, t);
        const matches = lines.flatMap((line) => {
          const index = normalize(line).indexOf(target);
          return index >= 0 ? [{ line, index }] : [];
        });
        const nameIndex = normalize(file.path).indexOf(target);
        if (!matches.length && nameIndex < 0) return null;
        return { file, matches };
      })
      .filter((hit): hit is SearchHit => Boolean(hit));
  }, [query, matchCase, t]);

  const total = hits.reduce((sum, hit) => sum + hit.matches.length, 0);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="px-3 pb-2 pt-1">
        <div className="vsc-search-box">
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={t("ide.search.placeholder")}
            aria-label={t("ide.search.placeholder")}
            className="min-w-0 flex-1 bg-transparent outline-none"
            spellCheck={false}
          />
          <button type="button" className={`vsc-toggle ${matchCase ? "is-on" : ""}`} aria-pressed={matchCase} title={t("ide.search.match_case")} aria-label={t("ide.search.match_case")} onClick={() => setMatchCase((value) => !value)}>
            Aa
          </button>
          {query ? (
            <button type="button" className="vsc-toggle" title={t("ide.search.clear")} aria-label={t("ide.search.clear")} onClick={() => setSearchQuery("")}>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pb-4" aria-live="polite">
        {query.trim().length < 2 ? (
          <p className="px-4 text-[12px] leading-5 text-[color:var(--vsc-fg-muted)]">{t("ide.search.hint")}</p>
        ) : hits.length ? (
          <>
            <p className="px-4 pb-2 text-[12px] text-[color:var(--vsc-fg-muted)]">{t("ide.search.summary", { count: total, files: hits.length })}</p>
            <ul>
              {hits.map((hit) => (
                <li key={hit.file.id}>
                  <button type="button" className="tree-row w-full gap-1.5 pl-3" onClick={() => openFile(hit.file.id)}>
                    <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <FileIcon file={hit.file} />
                    <span className="truncate">{hit.file.name}</span>
                    <span className="truncate text-[11px] text-[color:var(--vsc-fg-muted)]">{hit.file.path.split("/").slice(0, -1).join("/")}</span>
                    {hit.matches.length ? <span className="vsc-badge ml-auto mr-2">{hit.matches.length}</span> : null}
                  </button>
                  <ul>
                    {hit.matches.slice(0, 8).map((match, index) => (
                      <li key={index}>
                        <button type="button" className="search-result" onClick={() => openFile(hit.file.id)}>
                          <Highlight text={match.line} index={match.index} length={query.trim().length} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="px-4 text-[12px] text-[color:var(--vsc-fg-muted)]">{t("ide.search.none")}</p>
        )}
      </div>
    </div>
  );
}

function ProjectsView() {
  const { t } = useTranslation();
  const { state, openFile } = useWorkbench();
  const groups = [
    { title: t("ide.projects_view.roblox"), items: projects.filter((project) => project.category.toLowerCase().includes("roblox")) },
    { title: t("ide.projects_view.web"), items: projects.filter((project) => !project.category.toLowerCase().includes("roblox")) },
  ].filter((group) => group.items.length);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto pb-4">
      {groups.map((group) => (
        <Section key={group.title} title={`${group.title} (${group.items.length})`}>
          <ul className="grid gap-1 px-2 py-1">
            {group.items.map((project) => {
              const text = projectText(t, project);
              const id = `project:${project.slug}`;
              return (
                <li key={project.slug}>
                  <div className={`sidebar-card ${state.active === id ? "is-active" : ""}`}>
                    <button type="button" className="flex w-full gap-3 text-left" onClick={() => openFile(id)}>
                      {project.images?.length ? (
                        <img src={project.images[0]} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded object-cover" />
                      ) : (
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[color:var(--vsc-input-bg)]"><FileIcon file={{ kind: "markdown", name: "" }} /></span>
                      )}
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-[color:var(--vsc-fg-strong)]">{text.title}</span>
                        <span className="block truncate text-[12px] text-[color:var(--vsc-fg-muted)]">{text.description}</span>
                      </span>
                    </button>
                    <div className="mt-2 flex items-center gap-1 pl-14">
                      {hasLink(project.links.demo) ? (
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="vsc-icon-button" title={t("ide.projects_view.play")} aria-label={`${t("ide.projects_view.play")} — ${text.title}`}>
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {hasLink(project.links.github) ? (
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="vsc-icon-button" title={t("ide.projects_view.source")} aria-label={`${t("ide.projects_view.source")} — ${text.title}`}>
                          <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      <span className="ml-auto truncate font-mono text-[10.5px] text-[color:var(--vsc-fg-muted)]">{project.tags.slice(0, 2).join(" · ")}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>
      ))}
    </div>
  );
}

function ExtensionsView() {
  const { t } = useTranslation();
  const { state, openFile } = useWorkbench();
  const [filter, setFilter] = useState("");
  const categories = getCategories(t);
  const needle = filter.trim().toLowerCase();
  const visible = skills.filter((skill) => {
    const desc = categories[skill.category]?.skills[skill.index]?.desc ?? "";
    return !needle || skill.name.toLowerCase().includes(needle) || desc.toLowerCase().includes(needle);
  });
  const spoken = categories[LANGUAGES_CATEGORY];

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="px-3 pb-2 pt-1">
        <div className="vsc-search-box">
          <input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder={t("ide.extensions.filter")} aria-label={t("ide.extensions.filter")} className="min-w-0 flex-1 bg-transparent outline-none" />
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pb-4">
        <Section title={`${t("ide.extensions.installed")} (${visible.length})`}>
          {visible.length ? (
            <ul>
              {visible.map((skill) => {
                const Icon = skill.icon;
                const file = extensionFile(skill.name);
                const category = categories[skill.category];
                return (
                  <li key={skill.name}>
                    <button type="button" className={`extension-row ${state.active === file.id ? "is-active" : ""}`} onClick={() => openFile(file.id, { preview: true })} onDoubleClick={() => openFile(file.id)}>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center"><Icon className="h-7 w-7" style={{ color: skill.color }} aria-hidden="true" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-[color:var(--vsc-fg-strong)]">{skill.name}</span>
                        <span className="block truncate text-[12px]">{category?.skills[skill.index]?.desc}</span>
                        <span className="block truncate text-[11.5px] text-[color:var(--vsc-fg-muted)]">{category?.title}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-5 py-2 text-[12px] text-[color:var(--vsc-fg-muted)]">{t("ide.extensions.none")}</p>
          )}
        </Section>
        {spoken ? (
          <Section title={spoken.title}>
            <ul className="px-5 py-1">
              {spoken.skills.map((language) => (
                <li key={language.name} className="flex items-baseline justify-between gap-3 py-1 text-[13px]">
                  <span className="text-[color:var(--vsc-fg-strong)]">{language.name}</span>
                  <span className="truncate text-[12px] text-[color:var(--vsc-fg-muted)]">{language.desc}</span>
                </li>
              ))}
            </ul>
          </Section>
        ) : null}
      </div>
    </div>
  );
}

function AccountView() {
  const { t, i18n } = useTranslation();
  const { setTheme } = useTheme();
  const resolved = useResolvedTheme();
  const { openFile } = useWorkbench();
  const [copied, setCopied] = useState(false);

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.discord);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6">
      <div className="flex items-center gap-3 py-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[color:var(--vsc-accent)] font-mono text-sm font-bold text-white" aria-hidden="true">IL</span>
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold text-[color:var(--vsc-fg-strong)]">{CONTACT.handle}</p>
          <p className="truncate text-[12px] text-[color:var(--vsc-fg-muted)]">{t("hero.badge")}</p>
        </div>
      </div>
      <p className="inline-flex items-center gap-1.5 text-[12px] text-[color:var(--vsc-fg-muted)]"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{t("contact.city")}</p>

      <h3 className="account-heading">{t("ide.account.links")}</h3>
      <ul className="grid gap-0.5 text-[13px]">
        <li><a className="account-link" href={CONTACT.github} target="_blank" rel="noopener noreferrer"><SiGithub className="h-4 w-4" aria-hidden="true" />GitHub<ExternalIcon className="ml-auto h-3.5 w-3.5 opacity-60" aria-hidden="true" /></a></li>
        <li><a className="account-link" href={`mailto:${CONTACT.email}`}><Mail className="h-4 w-4" aria-hidden="true" /><span className="truncate">{CONTACT.email}</span></a></li>
        <li>
          <button type="button" className="account-link w-full" onClick={copyDiscord} aria-label={`Discord ${CONTACT.discord} — ${t("ide.account.copy")}`}>
            <FaDiscord className="h-4 w-4" aria-hidden="true" />Discord · {CONTACT.discord}
            <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-[color:var(--vsc-fg-muted)]">{copied ? <><Check className="h-3.5 w-3.5" aria-hidden="true" />{t("ide.account.copied")}</> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}</span>
          </button>
        </li>
        <li><button type="button" className="account-link w-full" onClick={() => openFile("contact")}><FileIcon file={{ kind: "markdown", name: "" }} />contact/contact.md</button></li>
      </ul>

      <h3 className="account-heading">{t("ide.account.preferences")}</h3>
      <p className="mb-1.5 text-[12px] text-[color:var(--vsc-fg-muted)]">{t("ide.account.language")}</p>
      <div className="vsc-segmented" role="group" aria-label={t("ide.account.language")}>
        {SUPPORTED_LANGUAGES.map((language) => (
          <button key={language.code} type="button" aria-pressed={currentLanguage() === language.code} onClick={() => void i18n.changeLanguage(language.code)} title={language.label}>
            {language.short}
          </button>
        ))}
      </div>
      <p className="mb-1.5 mt-3 text-[12px] text-[color:var(--vsc-fg-muted)]">{t("ide.account.theme")}</p>
      <div className="vsc-segmented" role="group" aria-label={t("ide.account.theme")}>
        <button type="button" aria-pressed={resolved === "dark"} onClick={() => setTheme("dark")}><Moon className="h-3.5 w-3.5" aria-hidden="true" />{t("ide.account.dark")}</button>
        <button type="button" aria-pressed={resolved === "light"} onClick={() => setTheme("light")}><Sun className="h-3.5 w-3.5" aria-hidden="true" />{t("ide.account.light")}</button>
      </div>
      <div className="mt-6 flex flex-col items-start gap-1 border-t border-[color:var(--vsc-border)] pt-3 text-[12px]">
        <button type="button" className="md-link" onClick={() => openFile("settings")}>{t("ide.activity.settings")}</button>
        <button type="button" className="md-link" onClick={() => openFile("legal")}>{t("contact.legal")}</button>
      </div>
    </div>
  );
}

const TITLES: Record<SidebarView, string> = {
  explorer: "ide.activity.explorer",
  search: "ide.activity.search",
  projects: "ide.activity.projects",
  extensions: "ide.activity.extensions",
  account: "ide.activity.account",
};

export function SidebarContent() {
  const { t } = useTranslation();
  const { state, isCompact, setSidebarOpen } = useWorkbench();
  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="sidebar-title">
        <h2 className="truncate">{t(TITLES[state.sidebarView])}</h2>
        {isCompact ? (
          <button type="button" className="vsc-icon-button" aria-label={t("ide.sidebar.close_sidebar")} onClick={() => setSidebarOpen(false)}>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </header>
      <div className="flex min-h-0 flex-1 flex-col">
        {state.sidebarView === "explorer" ? <ExplorerView /> : null}
        {state.sidebarView === "search" ? <SearchView /> : null}
        {state.sidebarView === "projects" ? <ProjectsView /> : null}
        {state.sidebarView === "extensions" ? <ExtensionsView /> : null}
        {state.sidebarView === "account" ? <AccountView /> : null}
      </div>
    </div>
  );
}


