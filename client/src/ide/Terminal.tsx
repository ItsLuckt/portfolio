import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown, Maximize2, Minimize2, Trash2, X } from "lucide-react";
import { projects } from "@/data/projects";
import { useTheme } from "@/hooks/use-theme";
import { CONTACT, findFileByQuery } from "./catalog";
import { TERMINAL_CLEAR_EVENT } from "./commands";
import { getCategories, getExperience, getFileLines, projectText, stripTags } from "./content";
import { allFolderPaths, tree, treeFiles, type TreeNode } from "./fs";
import { SUPPORTED_LANGUAGES } from "./i18n";
import { useWorkbench } from "./store";

interface Entry {
  id: number;
  input?: string;
  output?: ReactNode;
}

const PROMPT_USER = "luckt@portfolio";
const COMMANDS = ["help", "about", "whoami", "projects", "skills", "experience", "contact", "ls", "cat", "open", "lang", "theme", "history", "date", "echo", "clear", "exit"] as const;

function Prompt({ cwd = "~/portfolio" }: { cwd?: string }) {
  return (
    <span className="select-none">
      <span className="term-green">{PROMPT_USER}</span>
      <span className="term-muted">:</span>
      <span className="term-blue">{cwd}</span>
      <span className="term-muted">$ </span>
    </span>
  );
}

const pad = (value: string, length: number) => value + " ".repeat(Math.max(1, length - value.length));

function findFolder(path: string): TreeNode[] | null {
  const clean = path.replace(/^\.?\/?/, "").replace(/^(itsluckt-)?portfolio\/?/, "").replace(/\/$/, "");
  if (!clean || clean === "~" || clean === ".") return tree;
  const walk = (nodes: TreeNode[], parts: string[]): TreeNode[] | null => {
    const [head, ...rest] = parts;
    const folder = nodes.find((node) => node.type === "folder" && node.name === head);
    if (!folder || folder.type !== "folder") return null;
    return rest.length ? walk(folder.children, rest) : folder.children;
  };
  return walk(tree, clean.split("/"));
}

export function TerminalPanel() {
  const { t, i18n } = useTranslation();
  const { setTheme } = useTheme();
  const { state, openFile, setPanelOpen, setPanelHeight, isMobile } = useWorkbench();
  const [entries, setEntries] = useState<Entry[]>(() => [{ id: 0, output: <span className="term-muted">{t("ide.terminal.welcome")}</span> }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [maximized, setMaximized] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  const push = useCallback((entry: Omit<Entry, "id">) => {
    setEntries((current) => [...current, { id: nextId.current++, ...entry }]);
  }, []);

  useEffect(() => {
    const clear = () => setEntries([]);
    window.addEventListener(TERMINAL_CLEAR_EVENT, clear);
    return () => window.removeEventListener(TERMINAL_CLEAR_EVENT, clear);
  }, []);

  useEffect(() => {
    if (state.focusTerminal) inputRef.current?.focus({ preventScroll: true });
  }, [state.focusTerminal]);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (scroller) scroller.scrollTop = scroller.scrollHeight;
  }, [entries]);

  const run = (raw: string): ReactNode => {
    const [command = "", ...args] = raw.trim().split(/\s+/);
    const arg = args.join(" ");
    switch (command.toLowerCase()) {
      case "":
        return null;
      case "help":
        return (
          <div>
            <p className="term-yellow">{t("ide.terminal.help_title")}</p>
            {COMMANDS.map((name) => (
              <p key={name}>
                <span className="term-cyan">{pad(name, 12)}</span>
                <span className="term-muted">{t(`ide.terminal.cmd.${name}`)}</span>
              </p>
            ))}
            <p className="term-muted mt-1">{t("ide.terminal.tab_hint")}</p>
          </div>
        );
      case "about":
        return (
          <div>
            <p className="term-bold">ItsLuckt — {t("hero.badge")}</p>
            <p>{t("hero.title_2")}</p>
            <p className="term-muted">{stripTags(t("hero.description"))}</p>
            <p className="mt-1"><span className="term-cyan">◆</span> {t("hero.focus_roblox")} — {t("hero.focus_roblox_detail")}</p>
            <p><span className="term-cyan">◆</span> {t("hero.focus_gameplay")} — {t("hero.focus_gameplay_detail")}</p>
            <p><span className="term-cyan">◆</span> {t("hero.focus_support")} — {t("hero.focus_support_detail")}</p>
          </div>
        );
      case "whoami":
        return <p>ItsLuckt · {t("hero.title_1")} · {t("contact.city")}</p>;
      case "projects":
        return (
          <div>
            {projects.map((project) => {
              const text = projectText(t, project);
              return (
                <p key={project.slug}>
                  <span className="term-blue">{pad(`${project.slug}.md`, 24)}</span>
                  <span className="term-bold">{pad(text.title, 22)}</span>
                  <span className="term-muted">{text.category}</span>
                </p>
              );
            })}
            <p className="term-muted mt-1">→ open &lt;slug&gt;</p>
          </div>
        );
      case "skills":
        return (
          <div>
            {getCategories(t).map((category) => (
              <p key={category.title}>
                <span className="term-yellow">{pad(category.title, 20)}</span>
                {category.skills.map((skill) => skill.name).join(", ")}
              </p>
            ))}
          </div>
        );
      case "experience":
        return (
          <div>
            {getExperience(t).map((item) => (
              <p key={item.year + item.role}>
                <span className="term-magenta">{pad(item.year, 18)}</span>
                <span className="term-bold">{item.role}</span>
                <span className="term-muted"> @ {item.company}</span>
              </p>
            ))}
          </div>
        );
      case "contact":
        return (
          <div>
            <p><span className="term-cyan">{pad("email", 10)}</span><a className="term-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
            <p><span className="term-cyan">{pad("discord", 10)}</span>{CONTACT.discord}</p>
            <p><span className="term-cyan">{pad("github", 10)}</span><a className="term-link" href={CONTACT.github} target="_blank" rel="noopener noreferrer">{CONTACT.github}</a></p>
            <p><span className="term-cyan">{pad(t("contact.location").toLowerCase(), 10)}</span>{t("contact.city")}</p>
          </div>
        );
      case "ls": {
        const nodes = findFolder(arg);
        if (!nodes) return <p className="term-red">ls: {t("ide.terminal.no_file", { name: arg })}</p>;
        return (
          <p className="flex flex-wrap gap-x-5">
            {nodes.map((node) => (
              <span key={node.name} className={node.type === "folder" ? "term-blue term-bold" : ""}>{node.name}{node.type === "folder" ? "/" : ""}</span>
            ))}
          </p>
        );
      }
      case "cat": {
        if (!arg) return <p className="term-red">{t("ide.terminal.usage", { usage: "cat <file>" })}</p>;
        const file = findFileByQuery(arg);
        if (!file) return <p className="term-red">cat: {t("ide.terminal.no_file", { name: arg })}</p>;
        return <div className="whitespace-pre-wrap">{getFileLines(file, t).join("\n")}</div>;
      }
      case "open":
      case "code": {
        if (!arg) return <p className="term-red">{t("ide.terminal.usage", { usage: "open <file>" })}</p>;
        const file = findFileByQuery(arg);
        if (!file) return <p className="term-red">open: {t("ide.terminal.no_file", { name: arg })}</p>;
        openFile(file.id);
        return <p className="term-muted">{t("ide.terminal.opening", { name: file.path })}</p>;
      }
      case "lang": {
        const code = arg.toLowerCase();
        const language = SUPPORTED_LANGUAGES.find((item) => item.code === code);
        if (!language) return <p className="term-red">{t("ide.terminal.usage", { usage: "lang <fr|en|de>" })}</p>;
        void i18n.changeLanguage(language.code);
        return <p className="term-green">{t("ide.terminal.lang_set", { lng: language.code, lang: language.label })}</p>;
      }
      case "theme": {
        const theme = arg.toLowerCase();
        if (theme !== "dark" && theme !== "light") return <p className="term-red">{t("ide.terminal.usage", { usage: "theme <dark|light>" })}</p>;
        setTheme(theme);
        return <p className="term-green">{t("ide.terminal.theme_set", { theme })}</p>;
      }
      case "history":
        return <div>{history.map((item, index) => <p key={index}><span className="term-muted">{String(index + 1).padStart(4)}  </span>{item}</p>)}</div>;
      case "date":
        return <p>{new Date().toLocaleString(i18n.language)}</p>;
      case "echo":
        return <p>{arg}</p>;
      case "pwd":
        return <p>/home/luckt/portfolio</p>;
      case "exit":
        setPanelOpen(false, false);
        return null;
      default:
        return <p className="term-red">{t("ide.terminal.not_found", { cmd: command })}</p>;
    }
  };

  const submit = () => {
    const raw = value;
    setValue("");
    setHistoryIndex(null);
    if (raw.trim()) setHistory((current) => [...current, raw.trim()]);
    if (raw.trim() === "clear") {
      setEntries([]);
      return;
    }
    const output = run(raw);
    push({ input: raw, output });
  };

  const complete = () => {
    const parts = value.split(" ");
    if (parts.length === 1) {
      const options = COMMANDS.filter((name) => name.startsWith(parts[0].toLowerCase()));
      if (options.length === 1) setValue(`${options[0]} `);
      else if (options.length > 1) push({ input: value, output: <p className="flex flex-wrap gap-x-4 term-cyan">{options.map((name) => <span key={name}>{name}</span>)}</p> });
      return;
    }
    const last = parts[parts.length - 1].toLowerCase();
    const candidates = [...allFolderPaths().map((path) => `${path}/`), ...treeFiles.map((file) => file.path)];
    const options = candidates.filter((path) => path.toLowerCase().startsWith(last));
    if (options.length === 1) setValue([...parts.slice(0, -1), options[0]].join(" "));
    else if (options.length > 1) {
      const prefix = options.reduce((acc, option) => {
        let index = 0;
        while (index < acc.length && acc[index].toLowerCase() === option[index]?.toLowerCase()) index++;
        return acc.slice(0, index);
      });
      if (prefix.length > last.length) setValue([...parts.slice(0, -1), prefix].join(" "));
      else push({ input: value, output: <p className="flex flex-wrap gap-x-4">{options.map((option) => <span key={option} className={option.endsWith("/") ? "term-blue" : ""}>{option}</span>)}</p> });
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    } else if (event.key === "Tab") {
      event.preventDefault();
      complete();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) return;
      const index = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(index);
      setValue(history[index]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === null) return;
      const index = historyIndex + 1;
      if (index >= history.length) {
        setHistoryIndex(null);
        setValue("");
      } else {
        setHistoryIndex(index);
        setValue(history[index]);
      }
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setEntries([]);
    } else if (event.key === "c" && event.ctrlKey && !window.getSelection()?.toString()) {
      event.preventDefault();
      push({ input: `${value}^C` });
      setValue("");
    }
  };

  const startResize = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const startY = event.clientY;
    const startHeight = state.panelHeight;
    const move = (moveEvent: PointerEvent) => setPanelHeight(startHeight + (startY - moveEvent.clientY));
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      document.body.classList.remove("is-resizing-row");
    };
    document.body.classList.add("is-resizing-row");
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const height = isMobile ? undefined : maximized ? "calc(100% - 70px)" : state.panelHeight;

  return (
    <section className={`terminal-panel ${isMobile ? "is-sheet" : ""}`} style={{ height }} aria-label={t("ide.terminal.panel")}>
      {!isMobile ? (
        <div
          className="sash sash-horizontal"
          role="separator"
          aria-orientation="horizontal"
          aria-label={t("ide.terminal.resize")}
          tabIndex={0}
          onPointerDown={startResize}
          onKeyDown={(event) => {
            if (event.key === "ArrowUp") setPanelHeight(state.panelHeight + 20);
            if (event.key === "ArrowDown") setPanelHeight(state.panelHeight - 20);
          }}
        />
      ) : null}
      <header className="panel-header">
        <div className="flex items-center gap-4">
          <span className="panel-tab is-active">{t("ide.terminal.title")}</span>
          <span className="hidden font-mono text-[11px] text-[color:var(--vsc-fg-muted)] sm:inline">bash</span>
        </div>
        <div className="flex items-center gap-0.5">
          <button type="button" className="vsc-icon-button" title={t("ide.terminal.clear")} aria-label={t("ide.terminal.clear")} onClick={() => setEntries([])}><Trash2 className="h-3.5 w-3.5" aria-hidden="true" /></button>
          {!isMobile ? (
            <button type="button" className="vsc-icon-button" title={maximized ? t("ide.terminal.restore") : t("ide.terminal.maximize")} aria-label={maximized ? t("ide.terminal.restore") : t("ide.terminal.maximize")} onClick={() => setMaximized((current) => !current)}>
              {maximized ? <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" /> : <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          ) : null}
          <button type="button" className="vsc-icon-button" title={t("ide.terminal.close")} aria-label={t("ide.terminal.close")} onClick={() => setPanelOpen(false, false)}>
            {isMobile ? <ChevronDown className="h-4 w-4" aria-hidden="true" /> : <X className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </header>
      <div
        ref={scrollRef}
        className="terminal-body"
        onMouseUp={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
      >
        <div role="log" aria-live="polite" aria-relevant="additions">
          {entries.map((entry) => (
            <div key={entry.id} className="mb-1">
              {entry.input !== undefined ? (
                <p className="break-all"><Prompt />{entry.input}</p>
              ) : null}
              {entry.output}
            </div>
          ))}
        </div>
        <label className="flex items-center">
          <Prompt />
          <input
            ref={inputRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            className="terminal-input"
            aria-label={t("ide.terminal.input")}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
          />
        </label>
      </div>
    </section>
  );
}
