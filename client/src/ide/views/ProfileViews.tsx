import { useState, type FormEvent } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Blocks, BriefcaseBusiness, Code2, Gamepad2, Languages, Mail, MapPin, Send, Server } from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";
import { CONTACT, skills } from "../catalog";
import { getExperience, getLegal, getServices, getSpokenLanguages, getTechCategories } from "../content";
import { fileById } from "../catalog";
import { FileIcon } from "../FileIcon";
import { useWorkbench } from "../store";
import { ActionButton, Code, Doc, ExternalLink, FileLink, Frontmatter, H1, H2, H3, Hr, LI, P, Quote, UL } from "./md";

const README_LINKS = ["expertise", "experience", "projects", "skills", "contact", "source-projects"] as const;

export function ReadmeView() {
  const { t } = useTranslation();
  const { openFile, setPanelOpen, openPalette } = useWorkbench();
  const strong = <strong className="font-semibold text-[color:var(--vsc-fg-strong)]" />;
  const focus = [
    { icon: Gamepad2, title: t("hero.focus_roblox"), detail: t("hero.focus_roblox_detail") },
    { icon: Blocks, title: t("hero.focus_gameplay"), detail: t("hero.focus_gameplay_detail") },
    { icon: Code2, title: t("hero.focus_support"), detail: t("hero.focus_support_detail") },
  ];

  return (
    <Doc>
      <H1>ItsLuckt</H1>
      <Quote>{t("hero.badge")}</Quote>
      <p className="md-display">
        {t("hero.title_1")} <span className="text-[color:var(--syn-string)]">— {t("hero.focus")}</span>
      </p>
      <P lead>{t("hero.title_2")}</P>
      <P>
        <Trans i18nKey="hero.description" components={{ 1: strong, 2: strong, 3: strong }} />
      </P>
      <div className="mt-6 flex flex-wrap gap-2">
        <ActionButton primary onClick={() => openFile("projects")}>{t("hero.btn_projects")}</ActionButton>
        <ActionButton onClick={() => openFile("contact")}>{t("nav.contact_me")}</ActionButton>
        <ActionButton href={CONTACT.github} icon={<SiGithub className="h-3.5 w-3.5" aria-hidden="true" />}>{t("hero.btn_github")}</ActionButton>
      </div>

      <H2>{t("hero.focus_label")}</H2>
      <UL>
        {focus.map(({ icon: Icon, title, detail }) => (
          <LI key={title}>
            <span className="inline-flex items-center gap-2 font-semibold text-[color:var(--vsc-fg-strong)]">
              <Icon className="h-4 w-4 text-[color:var(--vsc-accent-fg)]" aria-hidden="true" />
              {title}
            </span>
            <span className="text-[color:var(--vsc-fg-muted)]"> — {detail}</span>
          </LI>
        ))}
      </UL>

      <H2>{t("ide.readme.explore")}</H2>
      <div className="md-table-wrap">
        <table className="md-table">
          <tbody>
            {README_LINKS.map((id) => {
              const file = fileById(id);
              if (!file) return null;
              return (
                <tr key={id}>
                  <td className="w-[1%] whitespace-nowrap">
                    <button type="button" onClick={() => openFile(id)} className="md-link inline-flex items-center gap-2 font-mono text-[13px]">
                      <FileIcon file={file} />
                      {file.path}
                    </button>
                  </td>
                  <td className="text-[color:var(--vsc-fg-muted)]">{t(`ide.readme.files.${id}`)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="md-tip">
        <Trans
          i18nKey="ide.readme.tip"
          components={[
            <button key="p" type="button" className="vsc-kbd cursor-pointer" onClick={() => openPalette("files")} />,
            <button key="j" type="button" className="vsc-kbd cursor-pointer" onClick={() => setPanelOpen(true)} />,
            <code key="h" className="md-code" />,
          ]}
        />
      </p>

      <Hr />
      <p className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-[color:var(--vsc-fg-muted)]">
        <span>{t("hero.footer_note")}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {t("contact.city")}
        </span>
      </p>
    </Doc>
  );
}

const SERVICE_ICONS = [Gamepad2, Code2, Server, Blocks];

export function ExpertiseView() {
  const { t } = useTranslation();
  const services = getServices(t);
  return (
    <Doc>
      <Frontmatter entries={[["section", <span className="text-[color:var(--syn-string)]">{t("services.badge")}</span>]]} />
      <H1>{t("services.title")}</H1>
      <P lead>{t("services.desc")}</P>
      {services.map((service, index) => {
        const Icon = SERVICE_ICONS[index] ?? Code2;
        return (
          <section key={service.title} className="md-section">
            <H2 icon={<Icon className="h-4 w-4" aria-hidden="true" />}>{service.title}</H2>
            <P>{service.desc}</P>
            <p className="mt-2 text-[13px] text-[color:var(--vsc-fg-muted)]">
              <span className="font-mono text-[color:var(--syn-property)]">stack</span>: <Code>{service.tech}</Code>
            </p>
          </section>
        );
      })}
    </Doc>
  );
}

export function ExperienceView() {
  const { t } = useTranslation();
  const items = getExperience(t);
  return (
    <Doc>
      <Frontmatter entries={[["section", <span className="text-[color:var(--syn-string)]">{t("experience.badge")}</span>]]} />
      <H1>{t("experience.title")}</H1>
      <P lead>{t("experience.desc")}</P>
      <ol className="md-timeline">
        {items.map((item, index) => (
          <li key={`${item.year}-${item.role}`} className="md-timeline-item">
            <span className="md-timeline-dot" aria-hidden="true">
              {index === 0 ? <BriefcaseBusiness className="h-3 w-3" /> : <Code2 className="h-3 w-3" />}
            </span>
            <p className="font-mono text-xs text-[color:var(--syn-number)]">{item.year}</p>
            <H3>{item.role}</H3>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[color:var(--vsc-fg-muted)]">{item.company}</p>
            <P>{item.desc}</P>
          </li>
        ))}
      </ol>
    </Doc>
  );
}

export function SkillsView() {
  const { t } = useTranslation();
  const { openFile } = useWorkbench();
  const categories = getTechCategories(t);
  const spoken = getSpokenLanguages(t);

  return (
    <Doc>
      <Frontmatter entries={[["section", <span className="text-[color:var(--syn-string)]">{t("techstack.badge")}</span>]]} />
      <H1>{t("techstack.title")}</H1>
      <P lead>{t("techstack.desc")}</P>
      {categories.map((category) => (
        <section key={category.title} className="md-section">
          <H2>{category.title}</H2>
          <div className="md-table-wrap">
            <table className="md-table">
              <tbody>
                {category.skills.map((skill, index) => {
                  const entry = skills.find((item) => item.category === category.index && item.index === index);
                  const Icon = entry?.icon;
                  return (
                    <tr key={skill.name}>
                      <td className="w-[1%] whitespace-nowrap">
                        {entry ? (
                          <button type="button" onClick={() => openFile(`ext:${entry.name.toLowerCase().replace(/[^a-z0-9]/g, "")}`)} className="md-link inline-flex items-center gap-2 font-semibold">
                            {Icon ? <Icon className="h-4 w-4" style={{ color: entry.color }} aria-hidden="true" /> : null}
                            {skill.name}
                          </button>
                        ) : (
                          <span className="font-semibold">{skill.name}</span>
                        )}
                      </td>
                      <td className="text-[color:var(--vsc-fg-muted)]">{skill.desc}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      {spoken ? (
        <section className="md-section">
          <H2 icon={<Languages className="h-4 w-4" aria-hidden="true" />}>{spoken.title}</H2>
          <UL>
            {spoken.skills.map((language) => (
              <LI key={language.name}>
                <span className="font-semibold text-[color:var(--vsc-fg-strong)]">{language.name}</span>
                <span className="text-[color:var(--vsc-fg-muted)]"> — {language.desc}</span>
              </LI>
            ))}
          </UL>
        </section>
      ) : null}
    </Doc>
  );
}

export function ContactView() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const updateField = (field: keyof typeof formData, value: string) => setFormData((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({ title: t("contact.form.error_title"), description: t("contact.form.error_desc"), variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    window.setTimeout(() => {
      toast({ title: t("contact.form.success_title"), description: t("contact.form.success_desc") });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsSubmitting(false);
    }, 900);
  };

  const required = <span className="text-[color:var(--syn-keyword)]" aria-label={t("ide.contact.required")}> *</span>;

  return (
    <Doc>
      <Frontmatter entries={[["section", <span className="text-[color:var(--syn-string)]">{t("contact.badge")}</span>]]} />
      <H1>{t("contact.title")}</H1>
      <P lead>{t("contact.desc")}</P>

      <H2>{t("ide.contact.channels")}</H2>
      <div className="md-table-wrap">
        <table className="md-table">
          <tbody>
            <tr>
              <td className="w-[1%] whitespace-nowrap"><span className="inline-flex items-center gap-2 font-mono text-[color:var(--syn-property)]"><Mail className="h-4 w-4" aria-hidden="true" />email</span></td>
              <td><a href={`mailto:${CONTACT.email}`} className="md-link">{CONTACT.email}</a></td>
            </tr>
            <tr>
              <td className="whitespace-nowrap"><span className="inline-flex items-center gap-2 font-mono text-[color:var(--syn-property)]"><FaDiscord className="h-4 w-4" aria-hidden="true" />discord</span></td>
              <td><Code>{CONTACT.discord}</Code></td>
            </tr>
            <tr>
              <td className="whitespace-nowrap"><span className="inline-flex items-center gap-2 font-mono text-[color:var(--syn-property)]"><SiGithub className="h-4 w-4" aria-hidden="true" />github</span></td>
              <td><ExternalLink href={CONTACT.github}>{CONTACT.github.replace("https://", "")}</ExternalLink></td>
            </tr>
            <tr>
              <td className="whitespace-nowrap"><span className="inline-flex items-center gap-2 font-mono text-[color:var(--syn-property)]"><MapPin className="h-4 w-4" aria-hidden="true" />{t("contact.location").toLowerCase()}</span></td>
              <td>{t("contact.city")}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <H2>{t("ide.contact.form")}</H2>
      <P>{t("contact.form_note")}</P>
      <form onSubmit={handleSubmit} className="mt-4 grid max-w-2xl gap-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="vsc-field">
            <span>{t("contact.form.name")}{required}</span>
            <input required autoComplete="name" placeholder={t("contact.form.name_placeholder")} value={formData.name} onChange={(event) => updateField("name", event.target.value)} className="vsc-input" />
          </label>
          <label className="vsc-field">
            <span>{t("contact.form.email")}{required}</span>
            <input required type="email" autoComplete="email" placeholder={t("contact.form.email_placeholder")} value={formData.email} onChange={(event) => updateField("email", event.target.value)} className="vsc-input" />
          </label>
        </div>
        <label className="vsc-field">
          <span>{t("contact.form.subject")}</span>
          <input placeholder={t("contact.form.subject_placeholder")} value={formData.subject} onChange={(event) => updateField("subject", event.target.value)} className="vsc-input" />
        </label>
        <label className="vsc-field">
          <span>{t("contact.form.message")}{required}</span>
          <textarea required rows={7} placeholder={t("contact.form.message_placeholder")} value={formData.message} onChange={(event) => updateField("message", event.target.value)} className="vsc-input min-h-40 resize-y" />
        </label>
        <div>
          <button type="submit" disabled={isSubmitting} className="vsc-button">
            {isSubmitting ? "…" : <><Send className="h-3.5 w-3.5" aria-hidden="true" />{t("contact.form.submit")}</>}
          </button>
        </div>
      </form>

      <Hr />
      <p className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-[color:var(--vsc-fg-muted)]">
        <span>© {new Date().getFullYear()} ItsLuckt. {t("contact.footer")}</span>
        <FileLink id="legal">{t("contact.legal")}</FileLink>
      </p>
    </Doc>
  );
}

export function LegalView() {
  const { t } = useTranslation();
  const sections = getLegal(t);
  return (
    <Doc>
      <Frontmatter entries={[["site", <span className="text-[color:var(--syn-string)]">ItsLuckt · {t("contact.legal")}</span>]]} />
      <H1>{t("legal.title")}</H1>
      {sections.map((section, index) => (
        <section key={section.title} className="md-section">
          <H2>{section.title}</H2>
          <P>{section.content}</P>
          {index === 0 ? (
            <P>
              <strong>Responsable de la publication :</strong> Luckt<br />
              <strong>Contact :</strong> <a href={`mailto:${CONTACT.email}`} className="md-link">{CONTACT.email}</a>
            </P>
          ) : null}
          {index === 1 ? (
            <P>
              Adresse : 340 S Lemon Ave #4133 Walnut, CA 91789, USA.<br />
              Site web : <ExternalLink href="https://vercel.com">https://vercel.com</ExternalLink>
            </P>
          ) : null}
        </section>
      ))}
    </Doc>
  );
}

export function NotFoundView() {
  const { t } = useTranslation();
  const { openFile } = useWorkbench();
  return (
    <Doc>
      <Quote>{t("not_found.eyebrow")} · 404</Quote>
      <H1>{t("not_found.title")}</H1>
      <P lead>{t("not_found.description")}</P>
      <div className="mt-6">
        <ActionButton primary onClick={() => openFile("readme")}>{t("not_found.home")}</ActionButton>
      </div>
    </Doc>
  );
}
