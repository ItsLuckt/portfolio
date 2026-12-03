import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ActivityBar, ConsentNotification, MobileNav, StatusBar, TitleBar } from "./Chrome";
import { CommandPalette } from "./CommandPalette";
import { useCommands, WORKSPACE_RESET_EVENT } from "./commands";
import { EditorGroup } from "./Editor";
import { SidebarContent } from "./Sidebar";
import { useWorkbench } from "./store";
import { TerminalPanel } from "./Terminal";

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

function useShortcuts() {
  const workbench = useWorkbench();
  const commands = useCommands();
  const ref = useRef({ workbench, commands });
  ref.current = { workbench, commands };

  useEffect(() => {
    const run = (id: string) => ref.current.commands.find((command) => command.id === id)?.run();
    const onKeyDown = (event: KeyboardEvent) => {
      const { workbench: current } = ref.current;
      const primary = event.ctrlKey || event.metaKey;
      const key = event.key.toLowerCase();
      const editable = isEditable(event.target);

      if (event.key === "F1" || (primary && event.shiftKey && key === "p")) {
        event.preventDefault();
        current.openPalette("commands");
        return;
      }
      if (primary && !event.shiftKey && !event.altKey && key === "p") {
        event.preventDefault();
        current.openPalette("files");
        return;
      }
      if (event.key === "Escape") {
        if (current.state.palette) return;
        if (current.isCompact && current.state.sidebarOpen) {
          current.setSidebarOpen(false);
          return;
        }
        if (current.isMobile && current.state.panelOpen) current.setPanelOpen(false, false);
        return;
      }
      if (primary && !event.shiftKey && !event.altKey && (key === "j" || event.code === "Backquote")) {
        event.preventDefault();
        current.togglePanel();
        return;
      }
      if (editable) return;
      if (primary && !event.shiftKey && !event.altKey && key === "b") {
        event.preventDefault();
        current.toggleSidebar();
      } else if (primary && event.shiftKey && key === "e") {
        event.preventDefault();
        current.showSidebarView("explorer");
      } else if (primary && event.shiftKey && key === "f") {
        event.preventDefault();
        current.showSidebarView("search");
      } else if (primary && event.shiftKey && key === "x") {
        event.preventDefault();
        current.showSidebarView("extensions");
      } else if (primary && !event.shiftKey && event.key === ",") {
        event.preventDefault();
        run("preferences.openSettings");
      } else if (event.altKey && !primary && key === "w") {
        event.preventDefault();
        run("workbench.closeEditor");
      } else if (event.altKey && !primary && event.key === "ArrowRight") {
        event.preventDefault();
        current.cycleTab(1);
      } else if (event.altKey && !primary && event.key === "ArrowLeft") {
        event.preventDefault();
        current.cycleTab(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}

function SidebarSash() {
  const { t } = useTranslation();
  const { state, setSidebarWidth } = useWorkbench();
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = state.sidebarWidth;
    const move = (moveEvent: PointerEvent) => setSidebarWidth(startWidth + moveEvent.clientX - startX);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      document.body.classList.remove("is-resizing-col");
    };
    document.body.classList.add("is-resizing-col");
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  return (
    <div
      className="sash sash-vertical"
      role="separator"
      aria-orientation="vertical"
      aria-label={t("ide.sidebar.resize")}
      aria-valuenow={state.sidebarWidth}
      aria-valuemin={180}
      aria-valuemax={520}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onDoubleClick={() => setSidebarWidth(260)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") setSidebarWidth(state.sidebarWidth - 20);
        if (event.key === "ArrowRight") setSidebarWidth(state.sidebarWidth + 20);
      }}
    />
  );
}

export function Workbench() {
  const { t } = useTranslation();
  const { state, isMobile, isCompact, setSidebarOpen, setPanelOpen } = useWorkbench();
  useShortcuts();

  useEffect(() => {
    const reset = () => {
      try {
        localStorage.removeItem("itsluckt-ide-state");
      } catch {
        /* storage unavailable */
      }
      window.location.assign("/");
    };
    window.addEventListener(WORKSPACE_RESET_EVENT, reset);
    return () => window.removeEventListener(WORKSPACE_RESET_EVENT, reset);
  }, []);

  const overlaySidebar = isCompact;

  return (
    <div className="workbench-shell">
    <div className={`workbench ${isMobile ? "is-mobile" : ""}`}>
      <a href="#editor-main" className="skip-link">{t("ide.editor.skip")}</a>
      <TitleBar />
      <div className="workbench-body">
        {!isMobile ? <ActivityBar /> : null}
        {state.sidebarOpen ? (
          <>
            {overlaySidebar ? <div className="sidebar-scrim" onClick={() => setSidebarOpen(false)} aria-hidden="true" /> : null}
            <aside
              className={`sidebar ${overlaySidebar ? "is-overlay" : ""}`}
              style={{ width: isMobile ? undefined : state.sidebarWidth }}
              aria-label="Side bar"
            >
              <SidebarContent />
              {!overlaySidebar ? <SidebarSash /> : null}
            </aside>
          </>
        ) : null}
        <main id="editor-main" className="workbench-main">
          <EditorGroup />
          {state.panelOpen && !isMobile ? <TerminalPanel /> : null}
        </main>
      </div>
      {state.panelOpen && isMobile ? (
        <>
          <div className="sidebar-scrim" onClick={() => setPanelOpen(false, false)} aria-hidden="true" />
          <TerminalPanel />
        </>
      ) : null}
      {isMobile ? <MobileNav /> : <StatusBar />}
      <CommandPalette />
      <ConsentNotification />
    </div>
    </div>
  );
}
