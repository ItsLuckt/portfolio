import { useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Blocks, Check, CircleUser, Code2, FolderGit2, GitBranch, Languages, Moon, Search, Settings, Sun, SquareTerminal, X } from "lucide-react";
import { projects } from "@/data/projects";
import { useTheme } from "@/hooks/use-theme";
import { CONTACT } from "./catalog";
import { mod, openExternal, useCommands } from "./commands";
import { languageLabel } from "./fs";
import { SUPPORTED_LANGUAGES, currentLanguage } from "./i18n";
import { VscDropdown } from "./Menu";
import { useWorkbench, type SidebarView } from "./store";
import { useResolvedTheme } from "./views/SettingsView";

export function TitleBar() {
  const { t, i18n } = useTranslation();
  const { state, activeFile, openPalette, togglePanel, isMobile } = useWorkbench();
  const { setTheme } = useTheme();
  const resolved = useResolvedTheme();
  const language = currentLanguage();

  return (
    <header className="title-bar">
      <div className="title-left">
        {isMobile ? (
          <span className="title-logo" aria-hidden="true"><Code2 className="h-4 w-4" /></span>
        ) : (
          <span className="traffic-lights" aria-hidden="true"><i /><i /><i /></span>
        )}
      </div>
      <button type="button" className="title-center" onClick={() => openPalette("files")} aria-label={t("ide.menu.command_center")} aria-keyshortcuts="Control+P" title={`${t("ide.commands.go_to_file")} (${mod}+P)`}>
        <Code2 className="h-3.5 w-3.5 shrink-0 text-[color:var(--vsc-accent)]" aria-hidden="true" />
        <span className="truncate">{isMobile && activeFile ? activeFile.name : t("ide.title.workspace")}</span>
        {isMobile ? <Search className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" /> : null}
      </button>
      <div className="title-right">
        <span className="title-tagline">{t("ide.title.tagline")}</span>
        {!isMobile ? (
          <div className="lang-switch" role="group" aria-label={t("ide.account.language")}>
            {SUPPORTED_LANGUAGES.map((item) => (
              <button key={item.code} type="button" aria-pressed={language === item.code} title={item.label} onClick={() => void i18n.changeLanguage(item.code)}>
                {item.short}
              </button>
            ))}
          </div>
        ) : null}
        {!isMobile ? (
          <button type="button" className={`title-square ${state.panelOpen ? "is-on" : ""}`} aria-pressed={state.panelOpen} title={`${t("ide.commands.toggle_terminal")} (${mod}+J)`} aria-label={t("ide.commands.toggle_terminal")} onClick={togglePanel}>
            <SquareTerminal className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
        <button type="button" className="title-square" title={t("ide.status.theme")} aria-label={t("ide.status.theme")} onClick={() => setTheme(resolved === "dark" ? "light" : "dark")}>
          {resolved === "dark" ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

const ACTIVITY: { view: SidebarView; icon: typeof Code2; key: string; shortcut?: string }[] = [
  { view: "explorer", icon: Code2, key: "ide.activity.explorer", shortcut: `${mod}+Shift+E` },
  { view: "search", icon: Search, key: "ide.activity.search", shortcut: `${mod}+Shift+F` },
  { view: "projects", icon: FolderGit2, key: "ide.activity.projects" },
  { view: "extensions", icon: Blocks, key: "ide.activity.extensions", shortcut: `${mod}+Shift+X` },
];

export function ActivityBar() {
  const { t } = useTranslation();
  const { state, toggleSidebarView, openFile } = useWorkbench();
  const item = (view: SidebarView, Icon: typeof Code2, label: string, shortcut?: string, badge?: ReactNode) => {
    const active = state.sidebarOpen && state.sidebarView === view;
    return (
      <button
        key={view}
        type="button"
        className={`activity-item ${active ? "is-active" : ""}`}
        aria-pressed={active}
        aria-label={label}
        title={shortcut ? `${label} (${shortcut})` : label}
        onClick={() => toggleSidebarView(view)}
      >
        <Icon className="h-[19px] w-[19px]" strokeWidth={1.6} aria-hidden="true" />
        {badge}
      </button>
    );
  };
  return (
    <nav className="activity-bar" aria-label={t("nav.main")}>
      <div className="flex flex-col">
        {ACTIVITY.map(({ view, icon, key, shortcut }) =>
          item(view, icon, t(key), shortcut, view === "projects" ? <span className="activity-badge" aria-hidden="true">{projects.length}</span> : undefined),
        )}
      </div>
      <div className="flex flex-col">
        {item("account", CircleUser, t("ide.activity.account"))}
        <button type="button" className={`activity-item ${state.active === "settings" ? "is-current" : ""}`} aria-label={t("ide.activity.settings")} title={`${t("ide.activity.settings")} (${mod}+,)`} onClick={() => openFile("settings")}>
          <Settings className="h-[19px] w-[19px]" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}

export function MobileNav() {
  const { t } = useTranslation();
  const { state, toggleSidebarView, togglePanel } = useWorkbench();
  const items: { view: SidebarView; icon: typeof Code2; key: string }[] = [
    { view: "explorer", icon: Code2, key: "ide.activity.explorer" },
    { view: "search", icon: Search, key: "ide.activity.search" },
    { view: "projects", icon: FolderGit2, key: "ide.activity.projects" },
    { view: "account", icon: CircleUser, key: "ide.activity.account" },
  ];
  return (
    <nav className="mobile-nav" aria-label={t("nav.mobile")}>
      {items.map(({ view, icon: Icon, key }) => {
        const active = state.sidebarOpen && state.sidebarView === view;
        return (
          <button key={view} type="button" aria-pressed={active} className={`mobile-nav-item ${active ? "is-active" : ""}`} onClick={() => toggleSidebarView(view)}>
            <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            <span>{t(key)}</span>
          </button>
        );
      })}
      <button type="button" aria-pressed={state.panelOpen} className={`mobile-nav-item ${state.panelOpen ? "is-active" : ""}`} onClick={togglePanel}>
        <SquareTerminal className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        <span>{t("ide.activity.terminal")}</span>
      </button>
    </nav>
  );
}

export function StatusBar() {
  const { t, i18n } = useTranslation();
  const { state, activeFile, togglePanel } = useWorkbench();
  const { setTheme } = useTheme();
  const resolved = useResolvedTheme();
  const commands = useCommands();
  const language = currentLanguage();

  return (
    <footer className="status-bar">
      <div className="flex min-w-0 items-center">
        <button type="button" className="status-item status-remote" title={t("ide.status.branch")} aria-label={t("ide.status.branch")} onClick={() => openExternal(CONTACT.repository)}>
          <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
          <span>main</span>
        </button>
        <button type="button" className="status-item" onClick={() => commands.find((command) => command.id === "workbench.showProjects")?.run()}>
          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
          {t("ide.status.projects", { count: projects.length })}
        </button>
        <span className="status-item hidden sm:inline-flex" title={t("ide.status.location")}>{t("contact.city")}</span>
      </div>
      <div className="flex min-w-0 items-center">
        {activeFile ? (
          <>
            {activeFile.kind === "typescript" || activeFile.kind === "json" ? <span className="status-item hidden md:inline-flex">{t("ide.status.ln_col", { line: state.cursor.line, column: state.cursor.column })}</span> : null}
            <span className="status-item hidden lg:inline-flex">UTF-8</span>
            <span className="status-item">{languageLabel[activeFile.kind]}</span>
          </>
        ) : null}
        <VscDropdown
          label={t("ide.status.language")}
          align="end"
          items={SUPPORTED_LANGUAGES.map((item) => ({ id: item.code, label: `${item.code === language ? "✓ " : "   "}${item.label}`, run: () => void i18n.changeLanguage(item.code) }))}
          trigger={
            <button type="button" className="status-item" title={t("ide.status.language")}>
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              {language.toUpperCase()}
            </button>
          }
        />
        <button type="button" className="status-item" title={t("ide.status.theme")} aria-label={t("ide.status.theme")} onClick={() => setTheme(resolved === "dark" ? "light" : "dark")}>
          {resolved === "dark" ? <Moon className="h-3.5 w-3.5" aria-hidden="true" /> : <Sun className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
        <button type="button" className="status-item" title={`${t("ide.status.terminal")} (${mod}+J)`} aria-label={t("ide.status.terminal")} aria-pressed={state.panelOpen} onClick={togglePanel}>
          <SquareTerminal className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

const CONSENT_KEY = "cookie-consent";

export function ConsentNotification() {
  const { t } = useTranslation();
  const { openFile } = useWorkbench();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let consent: string | null = null;
    try {
      consent = localStorage.getItem(CONSENT_KEY);
    } catch {
      consent = "unavailable";
    }
    if (consent) return;
    const timer = window.setTimeout(() => setVisible(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  const decide = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* storage unavailable */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="notification" role="region" aria-label={t("gdpr.title")}>
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[color:var(--vsc-accent)] text-[10px] font-bold text-white" aria-hidden="true">i</span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-[color:var(--vsc-fg-strong)]">{t("gdpr.title")}</p>
          <p className="mt-1 text-[12.5px] leading-5">
            {t("gdpr.desc")}{" "}
            <button type="button" className="md-link" onClick={() => openFile("legal")}>{t("gdpr.link")}</button>
          </p>
        </div>
        <button type="button" className="vsc-icon-button -mr-1 -mt-1" aria-label={t("gdpr.decline")} onClick={() => decide("declined")}>
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-[11px] text-[color:var(--vsc-fg-muted)]">{t("ide.notification.source")}</span>
        <div className="flex gap-2">
          <button type="button" className="vsc-button vsc-button-secondary" onClick={() => decide("declined")}>{t("gdpr.decline")}</button>
          <button type="button" className="vsc-button" onClick={() => decide("accepted")}><Check className="h-3.5 w-3.5" aria-hidden="true" />{t("gdpr.accept")}</button>
        </div>
      </div>
    </div>
  );
}
