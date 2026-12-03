import { useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Blocks, Check, CircleUser, Files, FolderGit2, GitBranch, Languages, Menu, Moon, PanelBottom, PanelLeft, Search, Settings, Sun, SquareTerminal, X } from "lucide-react";
import { projects } from "@/data/projects";
import { useTheme } from "@/hooks/use-theme";
import { CONTACT } from "./catalog";
import { mod, openExternal, useCommands, type Command } from "./commands";
import { languageLabel } from "./fs";
import { SUPPORTED_LANGUAGES, currentLanguage } from "./i18n";
import { VscDropdown, type MenuEntry } from "./Menu";
import { useWorkbench, type SidebarView } from "./store";
import { useResolvedTheme } from "./views/SettingsView";

const toEntries = (commands: Command[], ids: (string | "-")[]): MenuEntry[] => {
  const entries: MenuEntry[] = [];
  let separator = false;
  for (const id of ids) {
    if (id === "-") {
      separator = true;
      continue;
    }
    const command = commands.find((item) => item.id === id);
    if (command) entries.push({ id: command.id, label: command.label.replace(/^[^:]+: /, ""), keybinding: command.keybinding, run: command.run, separatorBefore: separator && entries.length > 0 });
    separator = false;
  }
  return entries;
};

export function TitleBar() {
  const { t } = useTranslation();
  const { state, activeFile, openPalette, toggleSidebar, togglePanel, isMobile } = useWorkbench();
  const commands = useCommands();

  const menus: { label: string; ids: string[] }[] = [
    { label: t("ide.menu.file"), ids: ["workbench.goToFile", "-", "preferences.openSettings", "-", "workbench.closeEditor", "workbench.closeAll"] },
    { label: t("ide.menu.view"), ids: ["workbench.showCommands", "-", "workbench.showExplorer", "workbench.showSearch", "workbench.showProjects", "workbench.showExtensions", "workbench.showAccount", "-", "workbench.toggleSidebar", "workbench.toggleTerminal", "-", "preferences.dark", "preferences.light"] },
    { label: t("ide.menu.go"), ids: ["workbench.goToFile", "-", "workbench.nextEditor", "workbench.prevEditor"] },
    { label: t("ide.menu.terminal"), ids: ["workbench.toggleTerminal", "terminal.clear"] },
    { label: t("ide.menu.help"), ids: ["workbench.showCommands", "preferences.openSettings", "-", "help.github", "help.repository", "help.email", "-", "help.legal", "workbench.reset"] },
  ];

  const center = (
    <button type="button" className="command-center" onClick={() => openPalette("files")} aria-label={t("ide.menu.command_center")} aria-keyshortcuts="Control+P">
      <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{activeFile && isMobile ? activeFile.name : "portfolio — ItsLuckt"}</span>
      {!isMobile ? <span className="ml-auto hidden shrink-0 text-[11px] opacity-70 md:inline">{mod}+P</span> : null}
    </button>
  );

  return (
    <header className="title-bar">
      <div className="flex min-w-0 items-center">
        <span className="title-logo" aria-hidden="true">{"</>"}</span>
        <nav className="hidden items-center lg:flex" aria-label={t("ide.menu.application_menu")}>
          {menus.map((menu) => (
            <VscDropdown key={menu.label} label={menu.label} items={toEntries(commands, menu.ids)} trigger={<button type="button" className="title-menu">{menu.label}</button>} />
          ))}
        </nav>
        <div className="lg:hidden">
          <VscDropdown
            label={t("ide.menu.application_menu")}
            items={toEntries(commands, ["workbench.showCommands", "workbench.goToFile", "-", "workbench.toggleSidebar", "workbench.toggleTerminal", "-", "preferences.openSettings", "help.github", "help.legal"])}
            trigger={<button type="button" className="title-menu px-2"><Menu className="h-4 w-4" aria-hidden="true" /></button>}
          />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 justify-center px-2">{center}</div>
      <div className="hidden items-center gap-0.5 pr-1 md:flex" role="group" aria-label={t("ide.menu.layout")}>
        <button type="button" className={`vsc-icon-button ${state.sidebarOpen ? "is-on" : ""}`} aria-pressed={state.sidebarOpen} title={`${t("ide.commands.toggle_sidebar")} (${mod}+B)`} aria-label={t("ide.commands.toggle_sidebar")} onClick={toggleSidebar}>
          <PanelLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" className={`vsc-icon-button ${state.panelOpen ? "is-on" : ""}`} aria-pressed={state.panelOpen} title={`${t("ide.commands.toggle_terminal")} (${mod}+J)`} aria-label={t("ide.commands.toggle_terminal")} onClick={togglePanel}>
          <PanelBottom className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

const ACTIVITY: { view: SidebarView; icon: typeof Files; key: string; shortcut?: string }[] = [
  { view: "explorer", icon: Files, key: "ide.activity.explorer", shortcut: `${mod}+Shift+E` },
  { view: "search", icon: Search, key: "ide.activity.search", shortcut: `${mod}+Shift+F` },
  { view: "projects", icon: FolderGit2, key: "ide.activity.projects" },
  { view: "extensions", icon: Blocks, key: "ide.activity.extensions", shortcut: `${mod}+Shift+X` },
];

export function ActivityBar() {
  const { t } = useTranslation();
  const { state, toggleSidebarView, openFile } = useWorkbench();
  const item = (view: SidebarView, Icon: typeof Files, label: string, shortcut?: string, badge?: ReactNode) => {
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
        <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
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
          <Settings className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}

export function MobileNav() {
  const { t } = useTranslation();
  const { state, toggleSidebarView, togglePanel } = useWorkbench();
  const items: { view: SidebarView; icon: typeof Files; key: string }[] = [
    { view: "explorer", icon: Files, key: "ide.activity.explorer" },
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
            <span className="status-item hidden md:inline-flex">{t("ide.status.ln_col", { line: state.cursor.line, column: state.cursor.column })}</span>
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
