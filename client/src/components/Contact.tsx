import { motion } from "framer-motion";
import { Mail, MapPin, Send, MessageSquare, ShieldCheck } from "lucide-react";
import { FaDiscord } from "react-icons/fa";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const updateField = (field: keyof typeof formData, value: string) => setFormData((current) => ({ ...current, [field]: value }));
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({ title: t("contact.form.error_title", "Erreur"), description: t("contact.form.error_desc", "Veuillez remplir tous les champs obligatoires."), variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    window.setTimeout(() => {
      toast({ title: t("contact.form.success_title", "Message envoyé !"), description: t("contact.form.success_desc", "Je vous répondrai dans les plus brefs délais.") });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsSubmitting(false);
    }, 900);
  };

  return (
    <section className="relative py-8 md:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 max-w-3xl">
          <span className="ice-kicker mb-5"><MessageSquare className="h-3.5 w-3.5" />{t("contact.badge")}</span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">{t("contact.title")}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{t("contact.desc")}</p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
          <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col gap-4">
            <div className="rounded-3xl border border-primary/15 bg-slate-950/25 p-7 backdrop-blur-xl sm:p-8">
              <div className="space-y-7">
                <a href="mailto:luckt.rbx@gmail.com" className="group flex items-center gap-4">
                  <span className="rounded-2xl border border-primary/20 bg-primary/10 p-3.5 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><Mail className="h-5 w-5" /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground">Email</span><span className="mt-1 block font-bold text-foreground group-hover:text-primary">luckt.rbx@gmail.com</span></span>
                </a>
                <div className="flex items-center gap-4">
                  <span className="rounded-2xl border border-primary/20 bg-primary/10 p-3.5 text-primary"><FaDiscord className="h-5 w-5" /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground">Discord</span><span className="mt-1 block font-bold text-foreground">luckt</span></span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="rounded-2xl border border-primary/20 bg-primary/10 p-3.5 text-primary"><MapPin className="h-5 w-5" /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground">{t("contact.location")}</span><span className="mt-1 block font-bold text-foreground">{t("contact.city")}</span></span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-3xl border border-emerald-300/15 bg-emerald-300/[0.04] p-6">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
              <div><p className="text-sm font-bold text-foreground">{t("contact.status")}</p><p className="mt-1 text-xs text-muted-foreground">Réponse habituellement sous 48 h.</p></div>
            </div>
          </motion.div>

          <motion.form initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} onSubmit={handleSubmit} className="rounded-3xl border border-primary/15 bg-slate-950/25 p-6 backdrop-blur-xl sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2"><label htmlFor="contact-name" className="text-sm font-bold text-foreground">{t("contact.form.name")}</label><Input id="contact-name" required autoComplete="name" placeholder={t("contact.form.name_placeholder")} value={formData.name} onChange={(event) => updateField("name", event.target.value)} className="h-12 rounded-xl border-primary/15 bg-background/40" /></div>
              <div className="space-y-2"><label htmlFor="contact-email" className="text-sm font-bold text-foreground">{t("contact.form.email")}</label><Input id="contact-email" required type="email" autoComplete="email" placeholder={t("contact.form.email_placeholder")} value={formData.email} onChange={(event) => updateField("email", event.target.value)} className="h-12 rounded-xl border-primary/15 bg-background/40" /></div>
            </div>
            <div className="mt-5 space-y-2"><label htmlFor="contact-subject" className="text-sm font-bold text-foreground">{t("contact.form.subject")}</label><Input id="contact-subject" placeholder={t("contact.form.subject_placeholder")} value={formData.subject} onChange={(event) => updateField("subject", event.target.value)} className="h-12 rounded-xl border-primary/15 bg-background/40" /></div>
            <div className="mt-5 space-y-2"><label htmlFor="contact-message" className="text-sm font-bold text-foreground">{t("contact.form.message")}</label><Textarea id="contact-message" required placeholder={t("contact.form.message_placeholder")} value={formData.message} onChange={(event) => updateField("message", event.target.value)} className="min-h-44 resize-none rounded-xl border-primary/15 bg-background/40 p-4" /></div>
            <Button type="submit" disabled={isSubmitting} className="mt-6 h-13 w-full rounded-xl bg-primary font-bold text-primary-foreground shadow-[0_0_24px_rgba(34,211,238,0.18)] hover:bg-primary/90">{isSubmitting ? "..." : <>{t("contact.form.submit")}<Send className="ml-2 h-4 w-4" /></>}</Button>
          </motion.form>
        </div>

        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-primary/15 pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} ItsLuckt. {t("contact.footer")}</p>
          <Link href="/mentions-legales" className="hover:text-primary">{t("contact.legal")}</Link>
        </footer>
      </div>
    </section>
  );
}