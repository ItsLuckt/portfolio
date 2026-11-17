import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  House,
  Menu,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTranslation } from "react-i18next";

function Logo({ collapsed }: { collapsed: boolean }) {
  return (
    <Link href="/" aria-label="ItsLuckt home" className={`group flex min-w-0 items-center ${collapsed ? "justify-center" : "gap-3"}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/70 font-mono text-xs font-semibold tracking-tight text-foreground transition-colors group-hover:border-primary/60">
        IL
      </span>
      {!collapsed && <span className="truncate text-[1.05rem] font-semibold tracking-[-0.045em] text-foreground">ItsLuckt<span className="text-primary">.</span></span>}
    </Link>
  );
}

const languages = [
  { code: "fr", flag: "🇫🇷", label: "Français" },
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "de", flag: "🇩🇪", label: "Deutsch" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const { t, i18n } = useTranslation();
  const links = [
    { label: t("nav.home", "Accueil"), href: "/", icon: House },
    { label: t("nav.expertise"), href: "/services", icon: Code2 },
    { label: t("nav.experience"), href: "/experience", icon: BriefcaseBusiness },
    { label: t("nav.stack"), href: "/skills", icon: FolderKanban },
    { label: t("nav.projects"), href: "/projects", icon: FolderKanban },
  ];

  useEffect(() => {
    document.documentElement.style.setProperty("--sidebar-width", collapsed ? "76px" : "248px");
  }, [collapsed]);

  const languagePicker = (compact = false) => (
    <div role="group" className={`flex ${compact ? "justify-center" : "items-center"} gap-1`} aria-label={t("nav.choose_language", "Choose language")}>
      {languages.map((language) => (
        <button
          key={language.code}
          type="button"
          title={language.label}
          aria-label={language.label}
          aria-pressed={i18n.language.startsWith(language.code)}
          onClick={() => i18n.changeLanguage(language.code)}
          className={`flex h-8 items-center gap-1.5 rounded-md px-2 text-sm transition-colors ${i18n.language.startsWith(language.code) ? "bg-accent text-foreground ring-1 ring-primary/35" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}
        >
          <span aria-hidden="true">{language.flag}</span>
          {!compact && <span className="text-[0.62rem] font-semibold uppercase tracking-wider">{language.code}</span>}
        </button>
      ))}
    </div>
  );

  const navigation = (mobile = false) => (
    <nav className="space-y-1" aria-label={mobile ? t("nav.mobile", "Mobile navigation") : t("nav.main", "Main navigation")}>
      {links.map((link, index) => {
        const active = location === link.href;
        const Icon = link.icon;
        return (
          <Link key={link.href} href={link.href} className="block">
            <motion.span
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.025, duration: 0.2 }}
              onClick={() => mobile && setMobileOpen(false)}
              title={collapsed && !mobile ? link.label : undefined}
              aria-current={active ? "page" : undefined}
              className={`group relative flex min-h-10 items-center rounded-lg py-2.5 text-sm font-medium transition-colors ${collapsed && !mobile ? "justify-center px-0" : "gap-3 px-3"} ${active ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-secondary/75 hover:text-foreground"}`}
            >
              <Icon className={`h-[17px] w-[17px] shrink-0 ${active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
              {(!collapsed || mobile) && <span>{link.label}</span>}
              {active && <span className="absolute bottom-2 left-0 top-2 w-[2px] rounded-full bg-primary" />}
            </motion.span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className={`fixed bottom-0 left-0 top-0 z-50 hidden flex-col border-r border-border/80 bg-background/95 px-3 py-5 transition-[width] duration-200 lg:flex ${collapsed ? "w-[76px]" : "w-[248px]"}`}>
        <div className="flex min-h-9 items-center justify-between">
          <Logo collapsed={collapsed} />
          {!collapsed && (
            <button type="button" onClick={() => setCollapsed(true)} className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground" title={t("nav.collapse", "Collapse sidebar")} aria-label={t("nav.collapse", "Collapse sidebar")} aria-expanded={!collapsed}>
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className={`mt-10 ${collapsed ? "px-0" : "px-1"}`}>{navigation()}</div>

        <div className="mt-auto space-y-4 border-t border-border/80 pt-4">
          {collapsed ? languagePicker(true) : languagePicker()}
          <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between px-1"}`}>
            <ThemeToggle />
            {!collapsed && <span className="text-xs font-medium text-muted-foreground">{t("nav.theme", "Theme")}</span>}
          </div>
          {collapsed ? (
            <button type="button" onClick={() => setCollapsed(false)} className="flex w-full justify-center rounded-md p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground" title={t("nav.expand", "Expand sidebar")} aria-label={t("nav.expand", "Expand sidebar")} aria-expanded={collapsed}>
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          ) : (
            <Link href="/contact" className="flex items-center justify-between rounded-lg border border-border bg-secondary/65 px-3 py-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/45 hover:bg-secondary">
              <span>{t("nav.contact_me")}</span><ArrowUpRight className="h-4 w-4 text-primary" />
            </Link>
          )}
        </div>
      </aside>

      <div className="fixed left-0 right-0 top-0 z-50 flex h-16 items-center justify-between border-b border-border/80 bg-background/95 px-5 backdrop-blur-md lg:hidden">
        <Logo collapsed={false} />
        <button type="button" onClick={() => setMobileOpen((value) => !value)} className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground" aria-label={mobileOpen ? t("nav.close_menu", "Close menu") : t("nav.open_menu", "Open menu")} aria-expanded={mobileOpen} aria-controls="mobile-navigation">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div id="mobile-navigation" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.18 }} className="fixed bottom-0 left-0 top-16 z-40 w-[min(86vw,320px)] border-r border-border bg-background px-5 py-6 shadow-xl lg:hidden">
            {navigation(true)}
            <div className="mt-8 border-t border-border pt-5">
              {languagePicker()}
              <Link href="/contact" className="mt-5 flex items-center justify-between rounded-lg border border-border bg-secondary/65 px-4 py-3 text-xs font-semibold text-foreground" onClick={() => setMobileOpen(false)}>
                {t("nav.contact_me")}<MessageSquare className="h-4 w-4 text-primary" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
