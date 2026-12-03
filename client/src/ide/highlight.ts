export type TokenType = "comment" | "string" | "number" | "keyword" | "type" | "property" | "function" | "punctuation" | "constant" | "plain";

export interface Token {
  type: TokenType;
  text: string;
}

const TS_KEYWORDS = new Set([
  "export", "import", "from", "const", "let", "var", "interface", "type", "function", "return", "if", "else", "new", "as",
  "extends", "implements", "class", "default", "async", "await", "for", "of", "in", "while", "switch", "case", "break",
]);
const TS_TYPES = new Set(["string", "number", "boolean", "void", "unknown", "any", "never", "null", "undefined"]);
const CONSTANTS = new Set(["true", "false", "null", "undefined"]);

const RULES: { type: TokenType | "word"; regex: RegExp }[] = [
  { type: "comment", regex: /\/\/[^\n]*|\/\*[\s\S]*?\*\// },
  { type: "string", regex: /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/ },
  { type: "number", regex: /\b\d+(?:\.\d+)?\b/ },
  { type: "word", regex: /[A-Za-z_$][\w$]*/ },
  { type: "punctuation", regex: /[{}()[\];,.:?<>=+\-*/!&|]/ },
];

const MASTER = new RegExp(RULES.map((rule) => `(${rule.regex.source})`).join("|"), "g");

function classifyWord(word: string, rest: string, language: "typescript" | "json"): TokenType {
  if (CONSTANTS.has(word)) return "constant";
  if (language === "json") return "plain";
  if (TS_KEYWORDS.has(word)) return "keyword";
  if (TS_TYPES.has(word)) return "type";
  if (/^\s*\??:/.test(rest)) return "property";
  if (/^\s*\(/.test(rest)) return "function";
  if (/^[A-Z]/.test(word)) return "type";
  return "plain";
}

export function tokenizeLine(line: string, language: "typescript" | "json"): Token[] {
  const tokens: Token[] = [];
  let lastIndex = 0;
  MASTER.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = MASTER.exec(line))) {
    if (match.index > lastIndex) tokens.push({ type: "plain", text: line.slice(lastIndex, match.index) });
    const text = match[0];
    const ruleIndex = match.slice(1).findIndex((group) => group !== undefined);
    const rule = RULES[ruleIndex];
    const rest = line.slice(match.index + text.length);
    let type: TokenType;
    if (rule.type === "word") type = classifyWord(text, rest, language);
    else if (rule.type === "string" && /^\s*:/.test(rest)) type = "property";
    else type = rule.type;
    tokens.push({ type, text });
    lastIndex = match.index + text.length;
  }
  if (lastIndex < line.length) tokens.push({ type: "plain", text: line.slice(lastIndex) });
  return tokens;
}
