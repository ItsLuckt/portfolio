import { Fragment, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import { fileById } from "./catalog";
import { packageSource, projectsSource } from "./content";
import { FileIcon } from "./FileIcon";
import type { FileNode } from "./fs";
import { ROOT_NAME } from "./fs";
import { mod, useCommands } from "./commands";
import { VscContextMenu } from "./Menu";
import { useWorkbench } from "./store";
import { CODE_LINE_HEIGHT, CodeView } from "./views/CodeView";
import { ExtensionView } from "./views/ExtensionView";
import { ContactView, ExperienceView, ExpertiseView, LegalView, NotFoundView, ReadmeView, SkillsView } from "./views/ProfileViews";
import { ProjectView, ProjectsIndexView } from "./views/ProjectViews";
import { SettingsView } from "./views/SettingsView";

const CHAR_WIDTH = 7.8;

function tabLabel(file: FileNode, openFiles: FileNode[]) {
  const duplicate = openFiles.some((other) => other.id !== file.id && other.name === file.name);
  if (!duplicate) return { name: file.name, hint: "" };
  const parts = file.path.split("/");
  return { name: file.name, hint: parts.length > 1 ? parts[parts.length - 2] : ROOT_NAME };
}

function EditorTabs() {
  const { t } = useTranslation();
  const { state, openFile, pinFile, closeFile, closeOthers, closeAll } = useWorkbench();
  const openFiles = state.tabs.map((id) => fileById(id)).filter((file): file is FileNode => Boolean(file));
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>("[aria-selected='true']");
    active?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [state.active, state.tabs.length]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, index: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const next = openFiles[(index + (event.key === "ArrowRight" ? 1 : -1) + openFiles.length) % openFiles.length];
      openFile(next.id);
      requestAnimationFrame(() => listRef.current?.querySelector<HTMLElement>(`[data-tab='${CSS.escape(next.id)}']`)?.focus());
    } else if (event.key === "Delete") {
      closeFile(openFiles[index].id);
    }
  };

  if (!openFiles.length) return <div className="editor-tabs" />;

  return (
    <div ref={listRef} className="editor-tabs" role="tablist" aria-label={t("ide.editor.tabs")}>
      {openFiles.map((file, index) => {
        const active = state.active === file.id;
        const preview = state.preview === file.id;
        const label = tabLabel(file, openFiles);
        const name = file.kind === "settings" ? t("ide.activity.settings") : label.name;
        const hint = label.hint;
        return (
          <VscContextMenu
            key={file.id}
            items={[
              { id: "close", label: t("ide.editor.close"), keybinding: "Alt+W", run: () => closeFile(file.id) },
              { id: "others", label: t("ide.editor.close_others"), run: () => closeOthers(file.id), disabled: openFiles.length < 2 },
              { id: "all", label: t("ide.editor.close_all"), run: closeAll },
            ]}
          >
            <div
              className={`editor-tab ${active ? "is-active" : ""} ${preview ? "is-preview" : ""}`}
              role="tab"
              tabIndex={active ? 0 : -1}
              aria-selected={active}
              data-tab={file.id}
              title={preview ? `${file.path} · ${t("ide.editor.preview")}` : file.path}
              onClick={() => openFile(file.id, { preview })}
              onDoubleClick={() => pinFile(file.id)}
              onAuxClick={(event) => {
                if (event.button === 1) {
                  event.preventDefault();
                  closeFile(file.id);
                }
              }}
              onMouseDown={(event) => event.button === 1 && event.preventDefault()}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <FileIcon file={file} />
              <span className="editor-tab-name">{name}</span>
              {hint ? <span className="editor-tab-hint">{hint}</span> : null}
              <button
                type="button"
                className="editor-tab-close"
                aria-label={`${t("ide.editor.close")} ${file.name}`}
                tabIndex={-1}
                onClick={(event) => {
                  event.stopPropagation();
                  closeFile(file.id);
                }}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </VscContextMenu>
        );
      })}
    </div>
  );
}

function Breadcrumbs({ file }: { file: FileNode }) {
  const { t } = useTranslation();
  const { toggleFolder, showSidebarView } = useWorkbench();
  const segments = file.kind === "settings" ? [t("ide.activity.settings")] : file.kind === "extension" ? [file.name] : file.path.split("/");
  return (
    <nav className="editor-breadcrumbs" aria-label={t("ide.editor.breadcrumbs")}>
      <ol className="flex min-w-0 items-center">
        {file.kind !== "settings" && file.kind !== "extension" ? (
          <li className="flex items-center">
            <button type="button" className="breadcrumb-item" onClick={() => showSidebarView("explorer")}>{ROOT_NAME}</button>
            <span className="breadcrumb-sep" aria-hidden="true">/</span>
          </li>
        ) : null}
        {segments.map((segment, index) => {
          const last = index === segments.length - 1;
          const folderPath = segments.slice(0, index + 1).join("/");
          return (
            <Fragment key={folderPath}>
              <li className="flex min-w-0 items-center">
                {last ? (
                  <span className="breadcrumb-item is-current" aria-current="page">
                    <span className="truncate">{segment}</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    className="breadcrumb-item"
                    onClick={() => {
                      toggleFolder(folderPath, true);
                      showSidebarView("explorer");
                    }}
                  >
                    {segment}
                  </button>
                )}
                {!last ? <span className="breadcrumb-sep" aria-hidden="true">/</span> : null}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

function FileView({ file }: { file: FileNode }) {
  switch (file.view) {
    case "readme":
      return <ReadmeView />;
    case "expertise":
      return <ExpertiseView />;
    case "experience":
      return <ExperienceView />;
    case "projects":
      return <ProjectsIndexView />;
    case "project":
      return <ProjectView slug={file.param} />;
    case "skills":
      return <SkillsView />;
    case "contact":
      return <ContactView />;
    case "legal":
      return <LegalView />;
    case "source-projects":
      return <CodeView source={projectsSource} language="typescript" />;
    case "source-package":
      return <CodeView source={packageSource} language="json" />;
    case "settings":
      return <SettingsView />;
    case "extension":
      return <ExtensionView name={file.param} />;
    default:
      return <NotFoundView />;
  }
}

const scrollMemory = new Map<string, number>();

function EditorPane({ file }: { file: FileNode }) {
  const { t } = useTranslation();
  const { state, setCursor } = useWorkbench();
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [lineCount, setLineCount] = useState(1);
  const isCode = file.kind === "typescript" || file.kind === "json";

  useLayoutEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    scroller.scrollTop = scrollMemory.get(file.id) ?? 0;
  }, [file.id]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const update = () => setLineCount(Math.max(1, Math.ceil(content.offsetHeight / CODE_LINE_HEIGHT)));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(content);
    return () => observer.disconnect();
  }, [file.id]);

  const onPointer = (event: MouseEvent<HTMLDivElement>) => {
    const content = contentRef.current;
    if (!content) return;
    const rect = content.getBoundingClientRect();
    const line = Math.min(lineCount, Math.max(1, Math.floor((event.clientY - rect.top) / CODE_LINE_HEIGHT) + 1));
    const column = Math.max(1, Math.floor((event.clientX - rect.left) / CHAR_WIDTH) + 1);
    setCursor({ line, column });
  };

  const activeLine = state.cursor.line;

  if (!isCode) {
    return (
      <div ref={scrollRef} className="editor-scroll" tabIndex={-1} onScroll={(event) => scrollMemory.set(file.id, event.currentTarget.scrollTop)} aria-label={t("ide.editor.content", { name: file.name })}>
        <div ref={contentRef} key={file.id} className="editor-fade doc-surface">
          <FileView file={file} />
        </div>
      </div>
    );
  }

  return (
    <div ref={scrollRef} className="editor-scroll" tabIndex={-1} onScroll={(event) => scrollMemory.set(file.id, event.currentTarget.scrollTop)} aria-label={t("ide.editor.content", { name: file.name })}>
      <div className="editor-surface">
        <div className="editor-gutter" aria-hidden="true">
          {Array.from({ length: lineCount }, (_, index) => (
            <div key={index} className={`gutter-line ${index + 1 === activeLine ? "is-active" : ""}`}>{index + 1}</div>
          ))}
        </div>
        <div ref={contentRef} className="editor-content is-code" onMouseDown={onPointer}>
          <div className="current-line" style={{ transform: `translateY(${(activeLine - 1) * CODE_LINE_HEIGHT}px)` }} aria-hidden="true" />
          <div key={file.id} className="editor-fade">
            <FileView file={file} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Watermark() {
  const commands = useCommands();
  const ids = ["workbench.showCommands", "workbench.goToFile", "workbench.toggleTerminal", "workbench.toggleSidebar"];
  return (
    <div className="editor-watermark">
      <div className="watermark-logo" aria-hidden="true">
        <span>{"</>"}</span>
      </div>
      <dl className="grid gap-2.5 text-[13px]">
        {ids.map((id) => {
          const command = commands.find((item) => item.id === id);
          if (!command) return null;
          return (
            <div key={id} className="grid grid-cols-[1fr_auto] items-center gap-6">
              <dt className="text-right">
                <button type="button" onClick={command.run} className="hover:text-[color:var(--vsc-fg-strong)]">{command.label.replace(/^[^:]+: /, "")}</button>
              </dt>
              <dd className="flex gap-1">{command.keybinding?.split("+").map((key) => <kbd key={key} className="vsc-kbd">{key === "Ctrl" ? mod : key}</kbd>)}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

export function EditorGroup() {
  const { activeFile } = useWorkbench();
  return (
    <section className="editor-group" aria-label="Editor">
      <EditorTabs />
      {activeFile ? (
        <>
          <Breadcrumbs file={activeFile} />
          <EditorPane file={activeFile} />
        </>
      ) : (
        <Watermark />
      )}
    </section>
  );
}
