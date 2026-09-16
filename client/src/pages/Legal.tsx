import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

export default function Legal() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen px-5 pb-20 pt-12 text-foreground sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/">
          <Button variant="ghost" className="mb-8 pl-0 text-muted-foreground hover:pl-2 hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" /> {t('legal.back')}
          </Button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="ice-kicker">Documentation · Privacy</span>
          <h1 className="mb-10 mt-5 text-4xl font-black tracking-tight sm:text-6xl">{t('legal.title')}</h1>

          <div className="space-y-4 text-muted-foreground">
            <section className="rounded-3xl border border-primary/15 bg-slate-950/25 p-6 backdrop-blur-xl sm:p-8">
              <h2 className="text-xl font-bold text-foreground">{t('legal.sections.0.title')}</h2>
              <p>
                {t('legal.sections.0.content')}
              </p>
              <p>
                <strong>Responsable de la publication :</strong> Luckt<br />
                <strong>Contact :</strong> luckt.rbx@gmail.com
              </p>
            </section>

            <section className="rounded-3xl border border-primary/15 bg-slate-950/25 p-6 backdrop-blur-xl sm:p-8">
              <h2 className="text-xl font-bold text-foreground">{t('legal.sections.1.title')}</h2>
              <p>
                {t('legal.sections.1.content')}<br />
                Adresse : 340 S Lemon Ave #4133 Walnut, CA 91789, USA.<br />
                Site web : <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://vercel.com</a>
              </p>
            </section>

            <section className="rounded-3xl border border-primary/15 bg-slate-950/25 p-6 backdrop-blur-xl sm:p-8">
              <h2 className="text-xl font-bold text-foreground">{t('legal.sections.2.title')}</h2>
              <p>
                {t('legal.sections.2.content')}
              </p>
            </section>

            <section className="rounded-3xl border border-primary/15 bg-slate-950/25 p-6 backdrop-blur-xl sm:p-8">
              <h2 className="text-xl font-bold text-foreground">{t('legal.sections.3.title')}</h2>
              <p>
                {t('legal.sections.3.content')}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
