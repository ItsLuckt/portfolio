import { useTranslation } from "react-i18next";
import { useTheme } from "@/hooks/use-theme";
import { useCommands, WORKSPACE_RESET_EVENT } from "../commands";
import { SUPPORTED_LANGUAGES, currentLanguage } from "../i18n";
import { Doc } from "./md";

export function useResolvedTheme() {
  const { theme } = useTheme();
  if (theme !== "system") return theme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function SettingsView() {
  const { t, i18n } = useTranslation();
  const { setTheme } = useTheme();
  const resolved = useResolvedTheme();
  const commands = useCommands().filter((command) => command.keybinding);

  return (
    <Doc>
      <h1 className="text-[26px] font-semibold text-[color:var(--vsc-fg-strong)]">{t("ide.settings.title")}</h1>

      <section className="settings-group">
        <h2 className="settings-group-title">{t("ide.settings.appearance")}</h2>
        <div className="settings-item">
          <label htmlFor="setting-theme" className="settings-label"><span className="text-[color:var(--vsc-fg-muted)]">Workbench: </span>{t("ide.account.theme")}</label>
          <p className="settings-desc">{t("ide.settings.theme_desc")}</p>
          <select id="setting-theme" className="vsc-select" value={resolved} onChange={(event) => setTheme(event.target.value as "dark" | "light")}>
            <option value="dark">{t("ide.account.dark")}</option>
            <option value="light">{t("ide.account.light")}</option>
          </select>
        </div>
        <div className="settings-item">
          <label htmlFor="setting-language" className="settings-label"><span className="text-[color:var(--vsc-fg-muted)]">Locale: </span>{t("ide.account.language")}</label>
          <p className="settings-desc">{t("ide.settings.language_desc")}</p>
          <select id="setting-language" className="vsc-select" value={currentLanguage()} onChange={(event) => void i18n.changeLanguage(event.target.value)}>
            {SUPPORTED_LANGUAGES.map((language) => <option key={language.code} value={language.code}>{language.label}</option>)}
          </select>
        </div>
      </section>

      <section className="settings-group">
        <h2 className="settings-group-title">{t("ide.settings.shortcuts")}</h2>
        <div className="md-table-wrap">
          <table className="md-table">
            <thead>
              <tr><th>{t("ide.settings.command")}</th><th>{t("ide.settings.keybinding")}</th></tr>
            </thead>
            <tbody>
              {commands.map((command) => (
                <tr key={command.id}>
                  <td>{command.label}</td>
                  <td className="whitespace-nowrap">{command.keybinding?.split("+").map((key, index) => <span key={index}>{index ? <span className="mx-0.5 text-[color:var(--vsc-fg-muted)]">+</span> : null}<kbd className="vsc-kbd">{key}</kbd></span>)}</td>
                </tr>
              ))}
              <tr><td>Escape</td><td><kbd className="vsc-kbd">Esc</kbd></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="settings-group">
        <h2 className="settings-group-title">{t("ide.settings.workspace")}</h2>
        <div className="settings-item">
          <p className="settings-desc">{t("ide.settings.reset_desc")}</p>
          <button type="button" className="vsc-button vsc-button-secondary" onClick={() => window.dispatchEvent(new Event(WORKSPACE_RESET_EVENT))}>{t("ide.settings.reset")}</button>
        </div>
      </section>
    </Doc>
  );
}
