import { memo, useMemo } from "react";
import { tokenizeLine } from "../highlight";

export const CODE_LINE_HEIGHT = 22;

export const CodeView = memo(function CodeView({ source, language }: { source: string; language: "typescript" | "json" }) {
  const lines = useMemo(() => source.replace(/\n$/, "").split("\n").map((line) => tokenizeLine(line, language)), [source, language]);
  return (
    <pre className="code-view" aria-label={language}>
      <code>
        {lines.map((tokens, index) => (
          <div key={index} className="code-line">
            {tokens.length ? tokens.map((token, tokenIndex) => (
              <span key={tokenIndex} className={token.type === "plain" ? undefined : `syn-${token.type}`}>{token.text}</span>
            )) : "​"}
          </div>
        ))}
      </code>
    </pre>
  );
});
