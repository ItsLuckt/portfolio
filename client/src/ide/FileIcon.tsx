import { Blocks, Braces, FileCode2, FileQuestion, FileText, Settings } from "lucide-react";
import type { FileNode } from "./fs";

export function FileIcon({ file, className = "" }: { file: Pick<FileNode, "kind" | "name">; className?: string }) {
  const base = `h-[15px] w-[15px] shrink-0 ${className}`;
  switch (file.kind) {
    case "markdown":
      return <FileText className={`${base} text-[color:var(--icon-md)]`} strokeWidth={1.75} aria-hidden="true" />;
    case "typescript":
      return <FileCode2 className={`${base} text-[color:var(--icon-ts)]`} strokeWidth={1.75} aria-hidden="true" />;
    case "json":
      return <Braces className={`${base} text-[color:var(--icon-json)]`} strokeWidth={1.75} aria-hidden="true" />;
    case "settings":
      return <Settings className={`${base} text-[color:var(--vsc-fg-muted)]`} strokeWidth={1.75} aria-hidden="true" />;
    case "extension":
      return <Blocks className={`${base} text-[color:var(--icon-ext)]`} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <FileQuestion className={`${base} text-[color:var(--vsc-fg-muted)]`} strokeWidth={1.75} aria-hidden="true" />;
  }
}
