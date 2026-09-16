import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Plus } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Trans, useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto min-h-[calc(100vh-76px)] max-w-[1440px] border-x border-foreground/10 px-5 py-8 sm:px-10 lg:px-16 lg:py-12">
      <div className="flex items-center justify-between border-b border-foreground/15 pb-5 text-[0.65rem] font-black uppercase tracking-[0.2em] text-muted-foreground">
        <span>Portfolio / 2026</span>
        <span className="hidden items-center gap-2 sm:flex"><span className="h-2 w-2 rounded-full bg-primary" /> {t("hero.badge")}</span>
        <span>01 — 06</span>
      </div>

      <div className="grid gap-12 py-16 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20 lg:py-24">
        <div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex items-center gap-3 text-xs font-black uppercase tracking-[0.25em] text-primary">
            <span className="h-px w-10 bg-primary" /> Développeur indépendant
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }} className="max-w-6xl text-[clamp(4.5rem,12vw,11rem)] font-black uppercase leading-[0.75] tracking-[-0.11em]">
            Je crée
            <br />
            <span className="text-primary">le signal.</span>
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-lg leading-8 text-muted-foreground">
              <Trans i18nKey="hero.description" components={{ 1: <strong className="font-bold text-foreground" />, 2: <strong className="font-bold text-foreground" /> }} />
            </p>
            <span className="hidden max-w-[150px] text-right text-[0.65rem] font-black uppercase leading-5 tracking-[0.16em] text-muted-foreground sm:block">Des produits qui restent en tête.</span>
          </motion.div>
        </div>

        <motion.aside initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }} className="flex flex-col justify-between border-t border-foreground/15 pt-5 lg:border-l lg:border-t-0 lg:pl-8">
          <div>
            <span className="font-mono text-xs font-bold text-primary">/ 001 — À propos</span>
            <p className="mt-8 text-2xl font-bold leading-tight">Web, jeux et systèmes. Une approche directe, du premier croquis à la mise en ligne.</p>
          </div>
          <div className="mt-12">
            <div className="flex items-center justify-between border-y border-foreground/15 py-4 text-xs font-bold uppercase tracking-widest"><span>Basé en France</span><ArrowDownRight className="h-4 w-4 text-primary" /></div>
            <div className="flex items-center justify-between border-b border-foreground/15 py-4 text-xs font-bold uppercase tracking-widest"><span>Disponible</span><span className="text-primary">●</span></div>
          </div>
        </motion.aside>
      </div>

      <div className="grid border-t border-foreground/15 sm:grid-cols-3">
        <div className="border-b border-foreground/15 py-5 sm:border-b-0 sm:border-r sm:pr-8"><span className="block font-mono text-4xl font-black text-primary">04+</span><span className="mt-2 block text-xs font-bold uppercase tracking-widest text-muted-foreground">Années à construire</span></div>
        <div className="border-b border-foreground/15 py-5 sm:border-b-0 sm:border-r sm:px-8"><span className="block font-mono text-4xl font-black">03</span><span className="mt-2 block text-xs font-bold uppercase tracking-widest text-muted-foreground">Domaines d’expertise</span></div>
        <div className="py-5 sm:pl-8"><span className="block font-mono text-4xl font-black">∞</span><span className="mt-2 block text-xs font-bold uppercase tracking-widest text-muted-foreground">Curiosité disponible</span></div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link href="/projects"><Button className="h-12 rounded-none bg-primary px-6 font-black uppercase tracking-wider text-primary-foreground hover:-translate-y-1 hover:bg-primary/90">Voir les projets <ArrowUpRight className="ml-3 h-4 w-4" /></Button></Link>
        <Link href="/contact"><Button variant="outline" className="h-12 rounded-none border-foreground/25 px-5 font-black uppercase tracking-wider hover:border-primary hover:bg-transparent hover:text-primary">Parler du prochain <Plus className="ml-3 h-4 w-4" /></Button></Link>
        <a href="https://github.com/ItsLuckt" target="_blank" rel="noopener noreferrer" className="ml-auto hidden items-center gap-2 text-xs font-black uppercase tracking-widest hover:text-primary sm:flex"><SiGithub className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" /></a>
      </div>
    </section>
  );
}