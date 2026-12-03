import { projects } from "@/data/projects";

export type FileKind = "markdown" | "typescript" | "json" | "settings" | "extension" | "missing";

export type ViewKey =
  | "readme"
  | "expertise"
  | "experience"
  | "projects"
  | "project"
  | "skills"
  | "contact"
  | "legal"
  | "source-projects"
  | "source-package"
  | "settings"
  | "extension"
  | "notfound";

export interface FileNode {
  type: "file";
  id: string;
  name: string;
  path: string;
  route: string;
  kind: FileKind;
  view: ViewKey;
  param?: string;
}

export interface FolderNode {
  type: "folder";
  name: string;
  path: string;
  children: TreeNode[];
}

export type TreeNode = FileNode | FolderNode;

const file = (id: string, path: string, route: string, kind: FileKind, view: ViewKey, param?: string): FileNode => ({
  type: "file",
  id,
  name: path.split("/").pop() ?? path,
  path,
  route,
  kind,
  view,
  param,
});

const byName = (a: TreeNode, b: TreeNode) =>
  a.type !== b.type ? (a.type === "folder" ? -1 : 1) : a.name.localeCompare(b.name, "en", { sensitivity: "base" });

const folder = (path: string, children: TreeNode[]): FolderNode => ({
  type: "folder",
  name: path.split("/").pop() ?? path,
  path,
  children: [...children].sort(byName),
});

export const ROOT_NAME = "itsluckt-portfolio";

export const tree: TreeNode[] = ([
  folder("about", [
    file("expertise", "about/expertise.md", "/services", "markdown", "expertise"),
    file("experience", "about/experience.md", "/experience", "markdown", "experience"),
  ]),
  folder("contact", [file("contact", "contact/contact.md", "/contact", "markdown", "contact")]),
  folder("projects", [
    file("projects", "projects/README.md", "/projects", "markdown", "projects"),
    ...projects.map((project) =>
      file(`project:${project.slug}`, `projects/${project.slug}.md`, `/project/${project.slug}`, "markdown", "project", project.slug),
    ),
  ]),
  folder("skills", [file("skills", "skills/stack.md", "/skills", "markdown", "skills")]),
  folder("src", [
    folder("src/data", [file("source-projects", "src/data/projects.ts", "/source/projects", "typescript", "source-projects")]),
  ]),
  file("legal", "LEGAL.md", "/mentions-legales", "markdown", "legal"),
  file("package-json", "package.json", "/source/package", "json", "source-package"),
  file("readme", "README.md", "/", "markdown", "readme"),
] as TreeNode[]).sort(byName);

export const extensionId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

const flatten = (nodes: TreeNode[]): FileNode[] =>
  nodes.flatMap((node) => (node.type === "file" ? [node] : flatten(node.children)));

export const treeFiles: FileNode[] = flatten(tree);

export const settingsFile = file("settings", "Settings", "/settings", "settings", "settings");
export const notFoundFile = file("notfound", "404.md", "/404", "missing", "notfound");

export const extensionFile = (name: string): FileNode =>
  file(`ext:${extensionId(name)}`, `Extension: ${name}`, `/extensions/${extensionId(name)}`, "extension", "extension", name);

export const allFolderPaths = (nodes: TreeNode[] = tree): string[] =>
  nodes.flatMap((node) => (node.type === "folder" ? [node.path, ...allFolderPaths(node.children)] : []));

export const languageLabel: Record<FileKind, string> = {
  markdown: "Markdown",
  typescript: "TypeScript",
  json: "JSON",
  settings: "Settings",
  extension: "Extension",
  missing: "Markdown",
};
