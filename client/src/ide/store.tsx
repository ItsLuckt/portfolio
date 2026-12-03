import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from "react";
import { useLocation } from "wouter";
import { fileById, resolveRoute } from "./catalog";
import { allFolderPaths, notFoundFile, type FileNode } from "./fs";
import { useMediaQuery } from "./useMediaQuery";

export type SidebarView = "explorer" | "search" | "projects" | "extensions" | "account";
export type PaletteMode = "files" | "commands";

export interface Cursor {
  line: number;
  column: number;
}

interface State {
  tabs: string[];
  preview: string | null;
  active: string | null;
  sidebarView: SidebarView;
  sidebarOpen: boolean;
  panelOpen: boolean;
  palette: { mode: PaletteMode; nonce: number } | null;
  expanded: Record<string, boolean>;
  sidebarWidth: number;
  panelHeight: number;
  cursor: Cursor;
  searchQuery: string;
  focusTerminal: number;
}

type Action =
  | { type: "open"; id: string; preview: boolean }
  | { type: "pin"; id: string }
  | { type: "close"; id: string }
  | { type: "closeAll" }
  | { type: "closeOthers"; id: string }
  | { type: "setSidebarView"; view: SidebarView }
  | { type: "toggleSidebarView"; view: SidebarView }
  | { type: "setSidebarOpen"; open: boolean }
  | { type: "setPanelOpen"; open: boolean; focus?: boolean }
  | { type: "setPalette"; mode: PaletteMode | null }
  | { type: "toggleFolder"; path: string; open?: boolean }
  | { type: "collapseAll" }
  | { type: "setSidebarWidth"; width: number }
  | { type: "setPanelHeight"; height: number }
  | { type: "setCursor"; cursor: Cursor }
  | { type: "setSearchQuery"; query: string };

const STORAGE_KEY = "itsluckt-ide-state";

interface Persisted {
  tabs?: string[];
  expanded?: Record<string, boolean>;
  sidebarWidth?: number;
  panelHeight?: number;
  sidebarOpen?: boolean;
}

const readPersisted = (): Persisted => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Persisted) : {};
  } catch {
    return {};
  }
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "open": {
      const { id } = action;
      const cursor = { line: 1, column: 1 };
      if (state.tabs.includes(id)) {
        const preview = !action.preview && state.preview === id ? null : state.preview;
        return { ...state, active: id, preview, cursor };
      }
      const tabs = [...state.tabs];
      if (action.preview && state.preview && tabs.includes(state.preview)) {
        tabs[tabs.indexOf(state.preview)] = id;
        return { ...state, tabs, active: id, preview: id, cursor };
      }
      const anchor = state.active ? tabs.indexOf(state.active) : tabs.length - 1;
      tabs.splice(anchor + 1, 0, id);
      return { ...state, tabs, active: id, preview: action.preview ? id : state.preview, cursor };
    }
    case "pin":
      return state.preview === action.id ? { ...state, preview: null } : state;
    case "close": {
      const index = state.tabs.indexOf(action.id);
      if (index < 0) return state;
      const tabs = state.tabs.filter((tab) => tab !== action.id);
      const active = state.active === action.id ? tabs[Math.min(index, tabs.length - 1)] ?? null : state.active;
      return { ...state, tabs, active, preview: state.preview === action.id ? null : state.preview };
    }
    case "closeAll":
      return { ...state, tabs: [], active: null, preview: null };
    case "closeOthers":
      return { ...state, tabs: [action.id], active: action.id, preview: state.preview === action.id ? action.id : null };
    case "setSidebarView":
      return { ...state, sidebarView: action.view, sidebarOpen: true };
    case "toggleSidebarView":
      return state.sidebarOpen && state.sidebarView === action.view
        ? { ...state, sidebarOpen: false }
        : { ...state, sidebarView: action.view, sidebarOpen: true };
    case "setSidebarOpen":
      return { ...state, sidebarOpen: action.open };
    case "setPanelOpen":
      return { ...state, panelOpen: action.open, focusTerminal: action.open && action.focus ? state.focusTerminal + 1 : state.focusTerminal };
    case "setPalette":
      return { ...state, palette: action.mode ? { mode: action.mode, nonce: (state.palette?.nonce ?? 0) + 1 } : null };
    case "toggleFolder":
      if (action.open !== undefined && Boolean(state.expanded[action.path]) === action.open) return state;
      return { ...state, expanded: { ...state.expanded, [action.path]: action.open ?? !state.expanded[action.path] } };
    case "collapseAll":
      return { ...state, expanded: {} };
    case "setSidebarWidth":
      return { ...state, sidebarWidth: clamp(action.width, 180, 520) };
    case "setPanelHeight":
      return { ...state, panelHeight: clamp(action.height, 120, Math.max(160, window.innerHeight - 220)) };
    case "setCursor":
      return { ...state, cursor: action.cursor };
    case "setSearchQuery":
      return { ...state, searchQuery: action.query };
    default:
      return state;
  }
}

interface WorkbenchContextValue {
  state: State;
  activeFile: FileNode | null;
  isMobile: boolean;
  isCompact: boolean;
  openFile: (id: string, options?: { preview?: boolean }) => void;
  pinFile: (id: string) => void;
  closeFile: (id: string) => void;
  closeAll: () => void;
  closeOthers: (id: string) => void;
  cycleTab: (delta: number) => void;
  showSidebarView: (view: SidebarView) => void;
  toggleSidebarView: (view: SidebarView) => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setPanelOpen: (open: boolean, focus?: boolean) => void;
  togglePanel: () => void;
  openPalette: (mode: PaletteMode | null) => void;
  toggleFolder: (path: string, open?: boolean) => void;
  collapseAll: () => void;
  setSidebarWidth: (width: number) => void;
  setPanelHeight: (height: number) => void;
  setCursor: (cursor: Cursor) => void;
  setSearchQuery: (query: string) => void;
}

const WorkbenchContext = createContext<WorkbenchContextValue | null>(null);

export function WorkbenchProvider({ children }: { children: ReactNode }) {
  const [location, navigate] = useLocation();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isCompact = useMediaQuery("(max-width: 1023px)");

  const [state, dispatch] = useReducer(reducer, undefined, (): State => {
    const persisted = readPersisted();
    const initial = resolveRoute(window.location.pathname);
    const restored = (persisted.tabs ?? []).filter((id) => fileById(id) && id !== notFoundFile.id);
    const tabs = restored.includes(initial.id) ? restored : [...restored, initial.id];
    const compact = window.matchMedia("(max-width: 1023px)").matches;
    return {
      tabs,
      preview: null,
      active: initial.id,
      sidebarView: "explorer",
      sidebarOpen: compact ? false : persisted.sidebarOpen ?? true,
      panelOpen: false,
      palette: null,
      expanded: persisted.expanded ?? Object.fromEntries(allFolderPaths().filter((path) => !path.startsWith("src")).map((path) => [path, true])),
      sidebarWidth: persisted.sidebarWidth ?? 260,
      panelHeight: persisted.panelHeight ?? 260,
      cursor: { line: 1, column: 1 },
      searchQuery: "",
      focusTerminal: 0,
    };
  });

  const syncedLocation = useRef(location);

  useEffect(() => {
    if (location === syncedLocation.current) return;
    syncedLocation.current = location;
    const target = resolveRoute(location);
    dispatch({ type: "open", id: target.id, preview: false });
  }, [location]);

  const activeFile = state.active ? fileById(state.active) ?? null : null;

  useEffect(() => {
    if (!activeFile || activeFile.id === notFoundFile.id) return;
    if (resolveRoute(syncedLocation.current).id === activeFile.id) return;
    syncedLocation.current = activeFile.route;
    navigate(activeFile.route);
  }, [activeFile, navigate]);

  useEffect(() => {
    if (!activeFile || !activeFile.path.includes("/")) return;
    const parts = activeFile.path.split("/").slice(0, -1);
    parts.forEach((_, index) => dispatch({ type: "toggleFolder", path: parts.slice(0, index + 1).join("/"), open: true }));
  }, [activeFile]);

  useEffect(() => {
    document.title = activeFile ? `${activeFile.name} — ItsLuckt · Portfolio` : "ItsLuckt · Portfolio";
  }, [activeFile]);

  useEffect(() => {
    try {
      const data: Persisted = {
        tabs: state.tabs.filter((id) => id !== notFoundFile.id),
        expanded: state.expanded,
        sidebarWidth: state.sidebarWidth,
        panelHeight: state.panelHeight,
        sidebarOpen: isCompact ? undefined : state.sidebarOpen,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      return;
    }
  }, [state.tabs, state.expanded, state.sidebarWidth, state.panelHeight, state.sidebarOpen, isCompact]);

  useEffect(() => {
    if (isCompact) dispatch({ type: "setSidebarOpen", open: false });
  }, [isCompact]);

  const stateRef = useRef(state);
  stateRef.current = state;

  const openFile = useCallback(
    (id: string, options?: { preview?: boolean }) => {
      dispatch({ type: "open", id, preview: options?.preview ?? false });
      if (window.matchMedia("(max-width: 1023px)").matches) dispatch({ type: "setSidebarOpen", open: false });
    },
    [],
  );

  const value = useMemo<WorkbenchContextValue>(
    () => ({
      state,
      activeFile,
      isMobile,
      isCompact,
      openFile,
      pinFile: (id) => dispatch({ type: "pin", id }),
      closeFile: (id) => dispatch({ type: "close", id }),
      closeAll: () => dispatch({ type: "closeAll" }),
      closeOthers: (id) => dispatch({ type: "closeOthers", id }),
      cycleTab: (delta) => {
        const { tabs, active } = stateRef.current;
        if (!tabs.length) return;
        const index = active ? tabs.indexOf(active) : 0;
        dispatch({ type: "open", id: tabs[(index + delta + tabs.length) % tabs.length], preview: false });
      },
      showSidebarView: (view) => dispatch({ type: "setSidebarView", view }),
      toggleSidebarView: (view) => dispatch({ type: "toggleSidebarView", view }),
      setSidebarOpen: (open) => dispatch({ type: "setSidebarOpen", open }),
      toggleSidebar: () => dispatch({ type: "setSidebarOpen", open: !stateRef.current.sidebarOpen }),
      setPanelOpen: (open, focus = true) => dispatch({ type: "setPanelOpen", open, focus }),
      togglePanel: () => dispatch({ type: "setPanelOpen", open: !stateRef.current.panelOpen, focus: true }),
      openPalette: (mode) => dispatch({ type: "setPalette", mode }),
      toggleFolder: (path, open) => dispatch({ type: "toggleFolder", path, open }),
      collapseAll: () => dispatch({ type: "collapseAll" }),
      setSidebarWidth: (width) => dispatch({ type: "setSidebarWidth", width }),
      setPanelHeight: (height) => dispatch({ type: "setPanelHeight", height }),
      setCursor: (cursor) => dispatch({ type: "setCursor", cursor }),
      setSearchQuery: (query) => dispatch({ type: "setSearchQuery", query }),
    }),
    [state, activeFile, isMobile, isCompact, openFile],
  );

  return <WorkbenchContext.Provider value={value}>{children}</WorkbenchContext.Provider>;
}

export function useWorkbench() {
  const context = useContext(WorkbenchContext);
  if (!context) throw new Error("useWorkbench must be used within WorkbenchProvider");
  return context;
}
