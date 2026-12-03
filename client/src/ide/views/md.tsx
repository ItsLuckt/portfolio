import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useWorkbench } from "../store";
import { fileById } from "../catalog";
import { FileIcon } from "../FileIcon";

export function Doc({ children }: { children: ReactNode }) {
  return <article className="md-doc">{children}</article>;
}

export function H1({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h1 id={id} className="md-h1">
      <span className="md-mark" aria-hidden="true">#</span>
      {children}
    </h1>
  );
}

export function H2({ children, id, icon }: { children: ReactNode; id?: string; icon?: ReactNode }) {
  return (
    <h2 id={id} className="md-h2">
      <span className="md-mark" aria-hidden="true">##</span>
      {children}
      {icon ? <span className="ml-2 inline-flex align-middle text-[color:var(--vsc-accent-fg)]">{icon}</span> : null}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="md-h3">
      <span className="md-mark" aria-hidden="true">###</span>
      {children}
    </h3>
  );
}

export function P({ children, lead = false }: { children: ReactNode; lead?: boolean }) {
  return <p className={lead ? "md-p md-lead" : "md-p"}>{children}</p>;
}

export function Quote({ children }: { children: ReactNode }) {
  return <blockquote className="md-quote">{children}</blockquote>;
}

export function Code({ children }: { children: ReactNode }) {
  return <code className="md-code">{children}</code>;
}

export function Hr() {
  return <hr className="md-hr" />;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="md-ul">{children}</ul>;
}

export function LI({ children, marker = "-" }: { children: ReactNode; marker?: string }) {
  return (
    <li className="md-li">
      <span className="md-bullet" aria-hidden="true">{marker}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </li>
  );
}

export function Frontmatter({ entries }: { entries: [string, ReactNode][] }) {
  return (
    <div className="md-frontmatter" role="group">
      <div className="md-fm-fence" aria-hidden="true">---</div>
      <dl>
        {entries.map(([key, value]) => (
          <div key={key} className="md-fm-row">
            <dt className="md-fm-key">{key}:</dt>
            <dd className="md-fm-value">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="md-fm-fence" aria-hidden="true">---</div>
    </div>
  );
}

export function ExternalLink({ children, className = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer" className={`md-link ${className}`}>
      {children}
      <ArrowUpRight className="ml-0.5 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />
    </a>
  );
}

export function FileLink({ id, children, className = "" }: { id: string; children?: ReactNode; className?: string }) {
  const { openFile } = useWorkbench();
  const file = fileById(id);
  if (!file) return null;
  return (
    <button type="button" onClick={() => openFile(id)} className={`md-link inline-flex items-center gap-1.5 ${className}`}>
      {children ?? (
        <>
          <FileIcon file={file} />
          <span className="font-mono text-[0.92em]">{file.path}</span>
        </>
      )}
    </button>
  );
}

export function ActionButton({ children, onClick, href, primary = false, icon }: { children: ReactNode; onClick?: () => void; href?: string; primary?: boolean; icon?: ReactNode }) {
  const className = primary ? "vsc-button" : "vsc-button vsc-button-secondary";
  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={className}>
        {icon}
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      {icon}
      {children}
    </button>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="vsc-tag">{children}</span>;
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="md-kicker">{children}</p>;
}
