import type { TFunction } from "i18next";
import { projects, type Project } from "@/data/projects";
import projectsSource from "@/data/projects.ts?raw";
import packageSource from "../../../package.json?raw";
import { CATEGORY_ORDER, CONTACT, LANGUAGES_CATEGORY, projectsUsingSkill, skillByExtensionId } from "./catalog";
import type { FileNode } from "./fs";

export { packageSource, projectsSource };

export interface ExperienceItem {
  year: string;
  role: string;
  company: string;
  desc: string;
}
export interface ServiceItem {
  title: string;
  desc: string;
  tech: string;
}
export interface SkillItem {
  name: string;
  desc: string;
}
export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}
export interface LegalSection {
  title: string;
  content: string;
}

const list = <T,>(t: TFunction, key: string): T[] => {
  const value = t(key, { returnObjects: true });
  return Array.isArray(value) ? (value as T[]) : [];
};

export const getExperience = (t: TFunction) => list<ExperienceItem>(t, "experience.items");
export const getServices = (t: TFunction) => {
  const items = list<ServiceItem>(t, "services.items");
  return [2, 0, 1, 3].map((index) => items[index]).filter(Boolean);
};
export const getCategories = (t: TFunction) => list<SkillCategory>(t, "techstack.categories");
export const getTechCategories = (t: TFunction) => {
  const categories = getCategories(t);
  return CATEGORY_ORDER.map((index) => ({ index, ...categories[index] })).filter((category) => category.title);
};
export const getSpokenLanguages = (t: TFunction) => getCategories(t)[LANGUAGES_CATEGORY];
export const getLegal = (t: TFunction) => list<LegalSection>(t, "legal.sections");

export const stripTags = (value: string) => value.replace(/<\/?\d+>/g, "");

export const projectText = (t: TFunction, project: Project) => ({
  title: t(`projects_data.${project.slug}.title`, { defaultValue: project.title }),
  category: t(`projects_data.${project.slug}.category`, { defaultValue: project.category }),
  description: t(`projects_data.${project.slug}.description`, { defaultValue: project.description }),
  longDescription: t(`projects_data.${project.slug}.longDescription`, { defaultValue: project.longDescription }),
  features: (() => {
    const value = t(`projects_data.${project.slug}.features`, { returnObjects: true, defaultValue: project.features });
    return Array.isArray(value) ? (value as string[]) : project.features;
  })(),
});

export const hasLink = (value: string) => Boolean(value) && value !== "#";

export function getFileLines(file: FileNode, t: TFunction): string[] {
  switch (file.view) {
    case "readme":
      return [
        "# ItsLuckt",
        `> ${t("hero.badge")}`,
        `## ${t("hero.title_1")} — ${t("hero.focus")}`,
        t("hero.title_2"),
        stripTags(t("hero.description")),
        `## ${t("hero.focus_label")}`,
        `- ${t("hero.focus_roblox")}: ${t("hero.focus_roblox_detail")}`,
        `- ${t("hero.focus_gameplay")}: ${t("hero.focus_gameplay_detail")}`,
        `- ${t("hero.focus_support")}: ${t("hero.focus_support_detail")}`,
        `${t("hero.footer_note")} · ${t("contact.city")}`,
      ];
    case "expertise":
      return [
        `# ${t("services.title")}`,
        t("services.desc"),
        ...getServices(t).flatMap((item) => [`## ${item.title}`, item.desc, `Stack: ${item.tech}`]),
      ];
    case "experience":
      return [
        `# ${t("experience.title")}`,
        t("experience.desc"),
        ...getExperience(t).flatMap((item) => [`## ${item.role} — ${item.company} (${item.year})`, item.desc]),
      ];
    case "projects":
      return [
        `# ${t("projects.title")}`,
        t("projects.desc"),
        ...projects.flatMap((project) => {
          const text = projectText(t, project);
          return [`## ${text.title} (${text.category})`, text.description, project.tags.join(", ")];
        }),
      ];
    case "project": {
      const project = projects.find((item) => item.slug === file.param);
      if (!project) return [];
      const text = projectText(t, project);
      return [
        `# ${text.title}`,
        `${text.category} · ${project.tags.join(", ")}`,
        text.longDescription,
        `## ${t("project_detail.features")}`,
        ...text.features.map((feature) => `- ${feature}`),
        ...(hasLink(project.links.demo) ? [`${t("project_detail.view_project")}: ${project.links.demo}`] : []),
        ...(hasLink(project.links.github) ? [`${t("project_detail.view_code")}: ${project.links.github}`] : []),
      ];
    }
    case "skills":
      return [
        `# ${t("techstack.title")}`,
        t("techstack.desc"),
        ...getCategories(t).flatMap((category) => [`## ${category.title}`, ...category.skills.map((skill) => `- ${skill.name}: ${skill.desc}`)]),
      ];
    case "contact":
      return [
        `# ${t("contact.title")}`,
        t("contact.desc"),
        `Email: ${CONTACT.email}`,
        `Discord: ${CONTACT.discord}`,
        `GitHub: ${CONTACT.github}`,
        `${t("contact.location")}: ${t("contact.city")}`,
      ];
    case "legal":
      return [`# ${t("legal.title")}`, ...getLegal(t).flatMap((section) => [`## ${section.title}`, section.content])];
    case "source-projects":
      return projectsSource.split("\n");
    case "source-package":
      return packageSource.split("\n");
    case "extension": {
      const skill = file.param ? skillByExtensionId(file.param.toLowerCase().replace(/[^a-z0-9]/g, "")) : undefined;
      if (!skill) return [];
      const category = getCategories(t)[skill.category];
      return [
        `# ${skill.name}`,
        category?.skills[skill.index]?.desc ?? "",
        ...projectsUsingSkill(skill).map((project) => `- ${projectText(t, project).title}`),
      ];
    }
    default:
      return [];
  }
}
