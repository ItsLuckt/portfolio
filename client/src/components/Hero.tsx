import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Terminal, Sparkles, Zap, ShieldCheck } from "lucide-react";
import { SiGithub, SiRoblox } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { useTranslation, Trans } from "react-i18next";
import { Link } from "wouter";

const stats = [
  { value: "05+", label: "années de code" },
  { value: "20+", label: "projets livrés" },
  { value: "24/7", label: "curiosité active" },
];

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="hero" className="relative min-h-[calc(100vh-2rem)] flex items-center py-14 md:py-20">
      <div className="absolute left-1/2 top-8 h-px w-2/3 -translate-x-1/2 ice-line opacity-70" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.8fr)] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="min-w-0"
        >
          <div className="ice-kicker mb-7">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
            <Sparkles className="h-3.5 w-3.5" />
            {t("hero.badge")}
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[0.96] tracking-[-0.055em] text-foreground sm:text-6xl md:text-7xl xl:text-[5.7rem]">
            Construire.
            <br />
            <span className="text-gradient">Créer.</span>
            <br />
            <span className="text-foreground/55">Faire mieux.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            <Trans i18nKey="hero.description">
              Je suis spécialisé dans le web et les bases de données. De la conception
              architecturale à l&apos;implémentation d&apos;interfaces modernes avec{" "}
              <span className="font-semibold text-foreground">React</span>,{" "}
              <span className="font-semibold text-foreground">Python</span> et{" "}
              <span className="font-semibold text-foreground">Node.js</span>.
            </Trans>
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/projects">
              <Button className="group h-13 w-full rounded-xl bg-primary px-6 text-base font-bold text-primary-foreground shadow-[0_0_30px_rgba(34,211,238,0.22)] transition-all hover:-translate-y-1 hover:bg-primary/90 sm:w-auto">
                <Layers className="mr-2 h-4 w-4" />
                {t("hero.btn_projects")}
                <ArrowUpRight className="ml-3 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <a href="https://github.com/ItsLuckt" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="h-13 w-full rounded-xl border-primary/25 bg-background/25 px-6 text-base font-bold backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-primary/60 hover:bg-primary/10 sm:w-auto">
                <SiGithub className="mr-2 h-4 w-4" />
                {t("hero.btn_github")}
              </Button>
            </a>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-primary/15 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-black tracking-tight text-foreground">{stat.value}</div>
                <div className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[480px]"
        >
          <div className="absolute -inset-8 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative aspect-square overflow-hidden rounded-[2.25rem] border border-primary/25 bg-slate-950/45 p-4 shadow-[0_24px_80px_rgba(7,42,65,0.35)] backdrop-blur-2xl">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(103,232,249,0.12),transparent_42%,rgba(14,165,233,0.12))]" />
            <div className="absolute inset-6 rounded-[1.7rem] border border-primary/15" />

            <motion.div
              className="absolute left-1/2 top-1/2 flex h-48 w-48 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-200/25 bg-cyan-300/5 shadow-[0_0_80px_rgba(34,211,238,0.18)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            >
              <div className="h-32 w-32 rotate-45 rounded-[2rem] border border-cyan-200/35 bg-gradient-to-br from-cyan-200/15 to-blue-600/10" />
            </motion.div>

            <motion.div
              className="absolute left-1/2 top-1/2 z-10 h-32 w-32 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.8rem] border border-white/20 bg-slate-900/70 shadow-2xl"
              animate={{ y: [0, -8, 0], rotate: [3, 1, 3] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src="https://tr.rbxcdn.com/30DAY-Avatar-109EDC05A115DA5839771BC5D83F967F-Png/720/720/Avatar/Png/noFilter"
                alt="Avatar Roblox de ItsLuckt"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 to-transparent mix-blend-screen" />
            </motion.div>

            <div className="absolute left-8 top-8 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/55 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-widest text-cyan-100/75 backdrop-blur-md">
              <Zap className="h-3 w-3 text-cyan-300" />
              ItsLuckt / core
            </div>
            <div className="absolute bottom-8 right-8 flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-widest text-emerald-200">
              <ShieldCheck className="h-3 w-3" />
              Disponible
            </div>
          </div>

          <motion.div
            className="absolute -bottom-12 -left-8 hidden w-[min(380px,90%)] rounded-2xl border border-primary/20 bg-slate-950/80 p-4 shadow-2xl backdrop-blur-2xl sm:block"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-300/80" />
              </div>
              <span className="flex items-center text-[0.6rem] uppercase tracking-widest text-cyan-100/45">
                <Terminal className="mr-1.5 h-3 w-3" /> profile.ts
              </span>
            </div>
            <pre className="overflow-hidden font-mono text-[0.65rem] leading-6 text-cyan-100/65"><code><span className="text-cyan-300">const</span> <span className="text-sky-200">developer</span> = {"{"}{"\n"}  focus: <span className="text-cyan-200">&quot;useful interfaces&quot;</span>,{"\n"}  status: <span className="text-cyan-200">&quot;building&quot;</span>,{"\n"}  stack: [<span className="text-cyan-200">&quot;React&quot;</span>, <span className="text-cyan-200">&quot;Luau&quot;</span>]{`}\n`}</code></pre>
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[0.6rem] font-bold uppercase tracking-[0.3em] text-muted-foreground/50 lg:flex">
        <span className="h-px w-10 bg-primary/35" />
        Scroll to explore
        <span className="h-px w-10 bg-primary/35" />
      </div>
    </section>
  );
}