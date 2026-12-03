import type { IconType } from "react-icons";
import { TbRefresh } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { SiDart, SiGit, SiHtml5, SiJavascript, SiLua, SiMysql, SiNodedotjs, SiPython, SiReact, SiRoblox, SiTypescript } from "react-icons/si";
import { projects } from "@/data/projects";
import { extensionFile, extensionId, notFoundFile, settingsFile, treeFiles, type FileNode } from "./fs";

export interface SkillEntry {
  name: string;
  icon: IconType;
  color: string;
  category: number;
  index: number;
  projectTags: string[];
}

export const LANGUAGES_CATEGORY = 4;
export const CATEGORY_ORDER = [2, 0, 1, 3];

export const skills: SkillEntry[] = [
  { name: "Luau", icon: SiRoblox, color: "#00A2FF", category: 2, index: 0, projectTags: ["Luau"] },
  { name: "Lua", icon: SiLua, color: "#5C7CFA", category: 2, index: 1, projectTags: ["Lua"] },
  { name: "Dart", icon: SiDart, color: "#29B6F6", category: 2, index: 2, projectTags: ["Dart"] },
  { name: "Python", icon: SiPython, color: "#FFD43B", category: 0, index: 0, projectTags: ["Python"] },
  { name: "Node.js", icon: SiNodedotjs, color: "#7CB342", category: 0, index: 1, projectTags: ["Node.js"] },
  { name: "MySQL", icon: SiMysql, color: "#4FC3F7", category: 0, index: 2, projectTags: ["MySQL"] },
  { name: "React", icon: SiReact, color: "#61DAFB", category: 1, index: 0, projectTags: ["React"] },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: 1, index: 1, projectTags: ["TypeScript"] },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", category: 1, index: 2, projectTags: ["JavaScript"] },
  { name: "HTML5/CSS3", icon: SiHtml5, color: "#E44D26", category: 1, index: 3, projectTags: ["HTML", "CSS", "Tailwind"] },
  { name: "Git", icon: SiGit, color: "#F05032", category: 3, index: 0, projectTags: ["Git"] },
  { name: "VS Code", icon: VscVscode, color: "#3FA9F5", category: 3, index: 1, projectTags: ["VS Code"] },
  { name: "Rojo", icon: TbRefresh, color: "#E13835", category: 3, index: 2, projectTags: ["Rojo"] },
];

export const skillByExtensionId = (id: string) => skills.find((skill) => extensionId(skill.name) === id);

export const projectsUsingSkill = (skill: SkillEntry) =>
  projects.filter((project) => project.tags.some((tag) => skill.projectTags.includes(tag)));

export const CONTACT = {
  email: "luckt.rbx@gmail.com",
  discord: "luckt",
  github: "https://github.com/ItsLuckt",
  repository: "https://github.com/ItsLuckt/portfolio",
  handle: "ItsLuckt",
};

const extraFiles = (): FileNode[] => [settingsFile, ...skills.map((skill) => extensionFile(skill.name))];

export const fileById = (id: string): FileNode | undefined =>
  treeFiles.find((node) => node.id === id) ?? extraFiles().find((node) => node.id === id) ?? (id === notFoundFile.id ? notFoundFile : undefined);

export const resolveRoute = (location: string): FileNode => {
  const path = location.replace(/\/+$/, "") || "/";
  const match = treeFiles.find((node) => node.route === path) ?? extraFiles().find((node) => node.route === path);
  return match ?? notFoundFile;
};

export const findFileByQuery = (query: string): FileNode | undefined => {
  const value = query.trim().toLowerCase().replace(/^\.\//, "").replace(/^(itsluckt-)?portfolio\//, "");
  if (!value) return undefined;
  return (
    treeFiles.find((node) => node.path.toLowerCase() === value) ??
    treeFiles.find((node) => node.name.toLowerCase() === value) ??
    treeFiles.find((node) => node.param?.toLowerCase() === value) ??
    treeFiles.find((node) => node.path.toLowerCase().replace(/\.(md|ts|json)$/, "") === value) ??
    treeFiles.find((node) => node.name.toLowerCase().replace(/\.(md|ts|json)$/, "") === value)
  );
};
