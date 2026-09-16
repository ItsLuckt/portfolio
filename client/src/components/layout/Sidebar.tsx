import { useState } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe2, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTranslation } from "react-i18next";

function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-black text-sm text-primary-foreground transition-transform group-hover:rotate-12">
        IL
      </span>
      <span className="text-lg font-black tracking-[-0.06em] text-foreground">
        ItsLuckt<span className="text-primary">.</span>
      </span>
    </Link>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const { t, i18n } = useTranslation();
  const links = [
    { label: t("nav.home", "Accueil"), href: "/" },
    { label: t("nav.expertise"), href: "/services" },
    { label: t("nav.experience"), href: "/experience" },
    { label: t("nav.stack"), href: "/skills" },
    { label: t("nav.projects"), href: "/projects" },
  ];

  const switchLanguage = () => {
    const next = i18n.language === "fr" ? "en" : i18n.language === "en" ? "de" : "fr";
    i18n.changeLanguage(next);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-foreground/10 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
            {links.map((link, index) => {
              const active = location === link.href;
              return (
                <Link key={link.href} href={link.href}>
                  <motion.span
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`relative block px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                      active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.label}
                    {active && <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary" />}
                  </motion.span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button onClick={switchLanguage} className="flex h-9 items-center gap-2 border border-foreground/15 px-3 text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-primary" aria-label="Changer de langue">
              <Globe2 className="h-3.5 w-3.5" /> {i18n.language}
            </button>
            <ThemeToggle />
            <Link href="/contact">
              <span className="ml-2 flex items-center gap-2 bg-primary px-4 py-2.5 text-xs font-black uppercase tracking-wider text-primary-foreground transition-transform hover:-translate-y-0.5">
                {t("nav.contact_me")} <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>

          <button className="flex h-10 w-10 items-center justify-center border border-foreground/15 lg:hidden" onClick={() => setOpen((current) => !current)} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed left-0 right-0 top-[76px] z-40 border-b border-primary/30 bg-background px-5 pb-6 pt-3 shadow-2xl lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Navigation mobile">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span onClick={() => setOpen(false)} className={`flex items-center justify-between border-b border-foreground/10 py-4 text-sm font-black uppercase tracking-wider ${location === link.href ? "text-primary" : "text-muted-foreground"}`}>
                    {link.label}<ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
              <Link href="/contact">
                <span onClick={() => setOpen(false)} className="mt-5 flex items-center justify-center bg-primary py-3 text-sm font-black uppercase tracking-wider text-primary-foreground">{t("nav.contact_me")}</span>
              </Link>
            </nav>
            <div className="mt-5 flex items-center justify-between">
              <button onClick={switchLanguage} className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{i18n.language} · changer la langue</button>
              <ThemeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}