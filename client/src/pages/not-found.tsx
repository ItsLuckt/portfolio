import { AlertCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center px-5 text-foreground">
      <div className="w-full max-w-lg rounded-3xl border border-primary/20 bg-slate-950/30 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12">
        <AlertCircle className="mx-auto h-12 w-12 text-primary" />
        <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.25em] text-primary">Signal not found · 404</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight">Cette page n’existe pas.</h1>
        <p className="mt-4 leading-7 text-muted-foreground">Le lien demandé ne correspond à aucune destination connue.</p>
        <Link href="/">
          <Button className="mt-8 rounded-xl bg-primary text-primary-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" /> Retour à l’accueil
          </Button>
        </Link>
      </div>
    </div>
  );
}
