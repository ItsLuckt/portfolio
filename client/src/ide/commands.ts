import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "@/hooks/use-theme";
import { CONTACT } from "./catalog";
import { SUPPORTED_LANGUAGES } from "./i18n";
import { useWorkbench } from "./store";

export interface Command {
  id: string;
  label: string;
  keybinding?: string;
  group: "file" | "view" | "go" | "terminal" | "help" | "preferences";
  run: () => void;
}

export const TERMINAL_CLEAR_EVENT = "ide:terminal-clear";
export const WORKSPACE_RESET_EVENT = "ide:workspace-reset";

export const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
export const mod = isMac ? "⌘" : "Ctrl";

export const openExternal = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

export function useCommands(): Command[] {
  const { t, i18n } = useTranslation();
  const { setTheme } = useTheme();
  const workbench = useWorkbench();

  return useMemo<Command[]>(() => {
    const { state } = workbench;
    return [
      { id: "workbench.goToFile", label: t("ide.commands.go_to_file"), keybinding: `${mod}+P`, group: "go", run: () => workbench.openPalette("files") },
      { id: "workbench.showCommands", label: t("ide.commands.show_commands"), keybinding: `${mod}+Shift+P`, group: "view", run: () => workbench.openPalette("commands") },
      { id: "workbench.toggleSidebar", label: t("ide.commands.toggle_sidebar"), keybinding: `${mod}+B`, group: "view", run: workbench.toggleSidebar },
      { id: "workbench.toggleTerminal", label: t("ide.commands.toggle_terminal"), keybinding: `${mod}+J`, group: "terminal", run: workbench.togglePanel },
      { id: "workbench.showExplorer", label: t("ide.commands.show_explorer"), keybinding: `${mod}+Shift+E`, group: "view", run: () => workbench.showSidebarView("explorer") },
      { id: "workbench.showSearch", label: t("ide.commands.show_search"), keybinding: `${mod}+Shift+F`, group: "view", run: () => workbench.showSidebarView("search") },
      { id: "workbench.showProjects", label: t("ide.commands.show_projects"), group: "view", run: () => workbench.showSidebarView("projects") },
      { id: "workbench.showExtensions", label: t("ide.commands.show_extensions"), keybinding: `${mod}+Shift+X`, group: "view", run: () => workbench.showSidebarView("extensions") },
      { id: "workbench.showAccount", label: t("ide.commands.show_account"), group: "view", run: () => workbench.showSidebarView("account") },
      { id: "workbench.closeEditor", label: t("ide.commands.close_editor"), keybinding: "Alt+W", group: "file", run: () => state.active && workbench.closeFile(state.active) },
      { id: "workbench.closeAll", label: t("ide.commands.close_all"), group: "file", run: workbench.closeAll },
      { id: "workbench.nextEditor", label: t("ide.commands.next_editor"), keybinding: "Alt+→", group: "go", run: () => workbench.cycleTab(1) },
      { id: "workbench.prevEditor", label: t("ide.commands.prev_editor"), keybinding: "Alt+←", group: "go", run: () => workbench.cycleTab(-1) },
      { id: "terminal.clear", label: t("ide.commands.clear_terminal"), group: "terminal", run: () => { workbench.setPanelOpen(true); window.dispatchEvent(new Event(TERMINAL_CLEAR_EVENT)); } },
      { id: "preferences.dark", label: t("ide.commands.theme_dark"), group: "preferences", run: () => setTheme("dark") },
      { id: "preferences.light", label: t("ide.commands.theme_light"), group: "preferences", run: () => setTheme("light") },
      ...SUPPORTED_LANGUAGES.map<Command>((language) => ({
        id: `preferences.language.${language.code}`,
        label: t("ide.commands.language", { lang: language.label }),
        group: "preferences",
        run: () => void i18n.changeLanguage(language.code),
      })),
      { id: "preferences.openSettings", label: t("ide.commands.open_settings"), keybinding: `${mod}+,`, group: "preferences", run: () => workbench.openFile("settings") },
      { id: "workbench.reset", label: t("ide.commands.reset"), group: "preferences", run: () => window.dispatchEvent(new Event(WORKSPACE_RESET_EVENT)) },
      { id: "help.github", label: t("ide.commands.open_github"), group: "help", run: () => openExternal(CONTACT.github) },
      { id: "help.repository", label: t("ide.commands.open_repo"), group: "help", run: () => openExternal(CONTACT.repository) },
      { id: "help.email", label: t("ide.commands.send_email"), group: "help", run: () => { window.location.href = `mailto:${CONTACT.email}`; } },
      { id: "help.legal", label: t("ide.commands.open_legal"), group: "help", run: () => workbench.openFile("legal") },
    ];
  }, [t, i18n, setTheme, workbench]);
}
