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
    <Link href="/" className={`group flex items-center ${collapsed ? "justify-center" : "gap-3"}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 font-black text-sm text-primary transition-transform group-hover:rotate-6">
        IL
      </span>
      {!collapsed && <span className="text-lg font-black tracking-[-0.06em] text-foreground">ItsLuckt<span className="text-primary">.</span></span>}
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
    <div className={`flex ${compact ? "justify-center" : "items-center"} gap-1`} aria-label="Choisir la langue">
      {languages.map((language) => (
        <button
          key={language.code}
          type="button"
          title={language.label}
          aria-label={language.label}
          aria-pressed={i18n.language.startsWith(language.code)}
          onClick={() => i18n.changeLanguage(language.code)}
          className={`flex h-8 items-center gap-1.5 rounded-lg px-2 text-sm transition-colors ${i18n.language.startsWith(language.code) ? "bg-primary/15 ring-1 ring-primary/50" : "opacity-55 hover:bg-primary/10 hover:opacity-100"}`}
        >
          <span aria-hidden="true">{language.flag}</span>
          {!compact && <span className="text-[0.62rem] font-bold uppercase tracking-wider text-muted-foreground">{language.code}</span>}
        </button>
      ))}
    </div>
  );

  const navigation = (mobile = false) => (
    <nav className="space-y-1" aria-label={mobile ? "Navigation mobile" : "Navigation principale"}>
      {links.map((link, index) => {
        const active = location === link.href;
        const Icon = link.icon;
        return (
          <Link key={link.href} href={link.href}>
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
              onClick={() => mobile && setMobileOpen(false)}
              title={collapsed && !mobile ? link.label : undefined}
              className={`group relative flex items-center rounded-xl py-3 text-sm font-bold transition-colors ${collapsed && !mobile ? "justify-center px-0" : "gap-3 px-3"} ${active ? "bg-primary/12 text-primary" : "text-muted-foreground hover:bg-primary/8 hover:text-foreground"}`}
            >
              <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? "text-primary" : "text-foreground/50 group-hover:text-primary"}`} />
              {(!collapsed || mobile) && <span>{link.label}</span>}
              {active && <span className="absolute bottom-2 left-0 top-2 w-0.5 rounded-full bg-primary" />}
            </motion.span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className={`fixed bottom-0 left-0 top-0 z-50 hidden flex-col border-r border-primary/15 bg-background/88 px-3 py-5 backdrop-blur-xl transition-[width] duration-300 lg:flex ${collapsed ? "w-[76px]" : "w-[248px]"}`}>
        <div className="flex items-center justify-between">
          <Logo collapsed={collapsed} />
          {!collapsed && (
            <button type="button" onClick={() => setCollapsed(true)} className="rounded-lg p-2 text-muted-foreground hover:bg-primary/10 hover:text-primary" title="Masquer la barre latérale" aria-label="Masquer la barre latérale">
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className={`mt-10 ${collapsed ? "px-0" : "px-1"}`}>{navigation()}</div>

        <div className="mt-auto space-y-4 border-t border-primary/15 pt-4">
          {collapsed ? languagePicker(true) : languagePicker()}
          <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between px-1"}`}>
            <ThemeToggle />
            {!collapsed && <span className="text-[0.62rem] font-bold uppercase tracking-wider text-muted-foreground">Thème</span>}
          </div>
          {collapsed ? (
            <button type="button" onClick={() => setCollapsed(false)} className="flex w-full justify-center rounded-lg p-2 text-muted-foreground hover:bg-primary/10 hover:text-primary" title="Afficher la barre latérale" aria-label="Afficher la barre latérale">
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          ) : (
            <Link href="/contact">
              <span className="flex items-center justify-between rounded-xl bg-primary px-3 py-3 text-xs font-black uppercase tracking-wider text-primary-foreground transition-transform hover:-translate-y-0.5">
                <span>{t("nav.contact_me")}</span><ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          )}
        </div>
      </aside>

      <div className="fixed left-0 right-0 top-0 z-50 flex h-16 items-center justify-between border-b border-primary/15 bg-background/90 px-5 backdrop-blur-xl lg:hidden">
        <Logo collapsed={false} />
        <button type="button" onClick={() => setMobileOpen((value) => !value)} className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 text-muted-foreground hover:text-primary" aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="fixed bottom-0 left-0 top-16 z-40 w-[min(86vw,320px)] border-r border-primary/20 bg-background px-5 py-6 shadow-2xl lg:hidden">
            {navigation(true)}
            <div className="mt-8 border-t border-primary/15 pt-5">
              {languagePicker()}
              <Link href="/contact"><span onClick={() => setMobileOpen(false)} className="mt-5 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-xs font-black uppercase tracking-wider text-primary-foreground">{t("nav.contact_me")}<MessageSquare className="h-4 w-4" /></span></Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}