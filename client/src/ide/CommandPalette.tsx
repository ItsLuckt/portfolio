import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useCommands } from "./commands";
import { FileIcon } from "./FileIcon";
import { treeFiles } from "./fs";
import { useWorkbench } from "./store";

interface Item {
  id: string;
  label: string;
  detail?: string;
  hint?: string;
  icon?: ReactNode;
  run: () => void;
}

function fuzzyScore(text: string, query: string): { score: number; positions: number[] } | null {
  if (!query) return { score: 0, positions: [] };
  const haystack = text.toLowerCase();
  const needle = query.toLowerCase();
  const direct = haystack.indexOf(needle);
  if (direct >= 0) return { score: 1000 - direct * 2 - text.length * 0.1, positions: Array.from({ length: needle.length }, (_, index) => direct + index) };
  const positions: number[] = [];
  let cursor = 0;
  for (const char of needle) {
    const index = haystack.indexOf(char, cursor);
    if (index < 0) return null;
    positions.push(index);
    cursor = index + 1;
  }
  const spread = positions[positions.length - 1] - positions[0];
  return { score: 500 - spread - positions[0], positions };
}

function Highlighted({ text, positions }: { text: string; positions: number[] }) {
  if (!positions.length) return <>{text}</>;
  const set = new Set(positions);
  return <>{Array.from(text).map((char, index) => (set.has(index) ? <mark key={index} className="palette-mark">{char}</mark> : <span key={index}>{char}</span>))}</>;
}

export function CommandPalette() {
  const { t } = useTranslation();
  const { state, openFile, openPalette } = useWorkbench();
  const commands = useCommands();
  const palette = state.palette;
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!palette) return;
    restoreFocus.current = document.activeElement as HTMLElement | null;
    setQuery(palette.mode === "commands" ? "> " : "");
    setSelected(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [palette?.nonce, palette?.mode]);

  const commandMode = query.startsWith(">");
  const term = (commandMode ? query.slice(1) : query).trim();

  const results = useMemo(() => {
    if (!palette) return [] as { item: Item; positions: number[]; score: number }[];
    const items: Item[] = commandMode
      ? commands.map((command) => ({ id: command.id, label: command.label, hint: command.keybinding, run: command.run }))
      : [...treeFiles]
          .sort((a, b) => Number(state.tabs.includes(b.id)) - Number(state.tabs.includes(a.id)))
          .map((file) => ({
            id: file.id,
            label: file.name,
            detail: file.path.includes("/") ? file.path.split("/").slice(0, -1).join("/") : "",
            hint: state.tabs.includes(file.id) ? t("ide.palette.recent") : undefined,
            icon: <FileIcon file={file} />,
            run: () => openFile(file.id),
          }));
    return items
      .map((item) => {
        const match = fuzzyScore(item.label, term) ?? (item.detail ? fuzzyScore(`${item.detail}/${item.label}`, term) && { score: 100, positions: [] } : null);
        return match ? { item, positions: match.positions, score: match.score } : null;
      })
      .filter((entry): entry is { item: Item; positions: number[]; score: number } => Boolean(entry))
      .sort((a, b) => (term ? b.score - a.score : 0));
  }, [palette, commandMode, commands, term, state.tabs, openFile, t]);

  useEffect(() => setSelected(0), [term, commandMode]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index='${selected}']`)?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  if (!palette) return null;

  const close = (refocus = true) => {
    openPalette(null);
    if (refocus) restoreFocus.current?.focus?.();
  };

  const execute = (index: number) => {
    const entry = results[index];
    if (!entry) return;
    close(false);
    entry.item.run();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((current) => (results.length ? (current + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((current) => (results.length ? (current - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      execute(selected);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "PageDown") {
      event.preventDefault();
      setSelected((current) => Math.min(results.length - 1, current + 8));
    } else if (event.key === "PageUp") {
      event.preventDefault();
      setSelected((current) => Math.max(0, current - 8));
    }
  };

  const activeId = results[selected] ? `palette-option-${selected}` : undefined;

  return (
    <div className="palette-backdrop" onMouseDown={() => close()}>
      <div className="palette" role="dialog" aria-modal="true" aria-label={t("ide.palette.label")} onMouseDown={(event) => event.stopPropagation()}>
        <div className="p-1.5">
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder={commandMode ? t("ide.palette.commands") : t("ide.palette.files")}
            className="palette-input"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            spellCheck={false}
            autoComplete="off"
          />
        </div>
        <ul ref={listRef} id="palette-list" role="listbox" className="palette-list">
          {results.length ? (
            results.map(({ item, positions }, index) => (
              <li
                key={item.id}
                id={`palette-option-${index}`}
                data-index={index}
                role="option"
                aria-selected={index === selected}
                className={`palette-option ${index === selected ? "is-selected" : ""}`}
                onMouseMove={() => setSelected(index)}
                onClick={() => execute(index)}
              >
                {item.icon}
                <span className="truncate"><Highlighted text={item.label} positions={positions} /></span>
                {item.detail ? <span className="truncate text-[12px] opacity-70">{item.detail}</span> : null}
                {item.hint ? <span className="ml-auto shrink-0 pl-3 text-[11.5px] opacity-80">{item.hint}</span> : null}
              </li>
            ))
          ) : (
            <li className="px-3 py-2 text-[13px] text-[color:var(--vsc-fg-muted)]">{t("ide.palette.empty")}</li>
          )}
        </ul>
      </div>
    </div>
  );
}
