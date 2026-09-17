import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Gamepad2, Plus, Sparkles } from "lucide-react";
import { SiLua, SiRoblox } from "react-icons/si";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Trans, useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <span className="ice-kicker"><Sparkles className="h-3.5 w-3.5" /> Roblox / Portfolio 2026</span>
        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground"><span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.7)]" /> Disponible pour un projet</span>
      </div>

      <div className="grid items-stretch gap-6 xl:grid-cols-[1.04fr_0.96fr]">
        <div className="flex flex-col justify-between rounded-[2rem] border border-primary/15 bg-background/35 p-7 shadow-2xl shadow-sky-950/20 backdrop-blur-xl sm:p-10">
          <div>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-7 flex items-center gap-3 text-xs font-black uppercase tracking-[0.22em] text-primary">
              <span className="h-px w-10 bg-primary" /> Développeur Roblox principal
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.65 }} className="max-w-3xl text-[clamp(4rem,8vw,8.5rem)] font-black leading-[0.78] tracking-[-0.1em]">
              ROBLOX
              <br />
              <span className="text-gradient">DEV.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }} className="mt-10 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              <Trans i18nKey="hero.description" components={{ 1: <strong className="font-bold text-foreground" />, 2: <strong className="font-bold text-foreground" />, 3: <strong className="font-bold text-foreground" /> }} />
            </motion.p>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/projects"><Button className="h-12 rounded-xl bg-primary px-6 font-bold text-primary-foreground shadow-[0_0_26px_rgba(34,211,238,0.18)] hover:bg-primary/90">Voir les projets <ArrowUpRight className="ml-3 h-4 w-4" /></Button></Link>
            <Link href="/contact"><Button variant="outline" className="h-12 rounded-xl border-primary/25 bg-primary/5 px-5 font-bold hover:border-primary hover:bg-primary/10 hover:text-primary">Parler d’un projet <Plus className="ml-3 h-4 w-4" /></Button></Link>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.7 }} className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-primary/20 bg-slate-950/45 p-6 shadow-2xl shadow-sky-950/30 backdrop-blur-xl sm:p-8">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-12 h-56 w-56 rounded-full bg-blue-500/15 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground"><span className="flex items-center gap-2"><SiRoblox className="h-4 w-4 text-primary" /> Roblox toolkit</span><span>001 / 004</span></div>
            <div className="relative flex flex-1 flex-col justify-center py-8">
              <div className="mb-7 flex items-end justify-between border-b border-primary/15 pb-5">
                <div><span className="block font-mono text-[0.62rem] font-bold uppercase tracking-[0.2em] text-primary">Speciality</span><span className="mt-2 block text-3xl font-black tracking-tight">Game systems</span></div>
                <span className="font-mono text-5xl font-black text-primary/80">04</span>
              </div>
              <div className="space-y-3">
                {[
                  ["Luau", "Scripting & architecture", "98%"],
                  ["Gameplay", "Loops & interactions", "94%"],
                  ["Multiplayer", "Scale & reliability", "90%"],
                ].map(([label, detail, value]) => (
                  <div key={label} className="rounded-2xl border border-primary/10 bg-primary/[0.04] p-3">
                    <div className="flex items-center justify-between gap-4"><span className="font-bold">{label}</span><span className="font-mono text-[0.62rem] text-primary">{value}</span></div>
                    <div className="mt-2 flex items-center gap-3"><div className="h-1 flex-1 overflow-hidden rounded-full bg-primary/10"><div className="h-full rounded-full bg-primary" style={{ width: value }} /></div><span className="text-[0.6rem] text-muted-foreground">{detail}</span></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-primary/15 pt-5">
              <span className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-wider text-muted-foreground"><Cpu className="h-4 w-4 text-primary" /> Building reliable worlds</span>
              <SiLua className="h-5 w-5 text-primary" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="glass-card rounded-2xl p-5"><span className="font-mono text-3xl font-black text-primary">04+</span><span className="mt-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Années sur Roblox</span></div>
        <div className="glass-card rounded-2xl p-5"><span className="font-mono text-3xl font-black">Luau</span><span className="mt-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Langage principal</span></div>
        <div className="glass-card rounded-2xl p-5"><span className="font-mono text-3xl font-black">FR / EN / DE</span><span className="mt-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Communication</span></div>
      </div>
    </section>
  );
}