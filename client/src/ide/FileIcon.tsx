import { Blocks, FileQuestion, Settings } from "lucide-react";
import type { FileNode } from "./fs";

export function FileIcon({ file, className = "" }: { file: Pick<FileNode, "kind" | "name">; className?: string }) {
  const base = `inline-flex h-4 w-4 shrink-0 items-center justify-center font-mono text-[9px] font-bold leading-none ${className}`;
  switch (file.kind) {
    case "markdown":
      return (
        <svg viewBox="0 0 16 16" className={`h-4 w-4 shrink-0 ${className}`} aria-hidden="true">
          <path fill="var(--icon-md)" d="M2 4h12a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1.2 6.2h1.3V7.6l1.2 1.5 1.2-1.5v2.6h1.3V5.8H6.9L5.7 7.3 4.5 5.8H3.2v4.4Zm8.3 0L13.4 8h-1.2V5.8h-1.4V8H9.6l1.9 2.2Z" />
        </svg>
      );
    case "typescript":
      return <span className={`${base} text-[color:var(--icon-ts)]`} aria-hidden="true">TS</span>;
    case "json":
      return <span className={`${base} text-[color:var(--icon-json)]`} aria-hidden="true">{"{}"}</span>;
    case "settings":
      return <Settings className={`h-4 w-4 shrink-0 text-[color:var(--vsc-fg-muted)] ${className}`} aria-hidden="true" />;
    case "extension":
      return <Blocks className={`h-4 w-4 shrink-0 text-[color:var(--icon-ext)] ${className}`} aria-hidden="true" />;
    default:
      return <FileQuestion className={`h-4 w-4 shrink-0 text-[color:var(--vsc-fg-muted)] ${className}`} aria-hidden="true" />;
  }
}
