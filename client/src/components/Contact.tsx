import { motion } from "framer-motion";
import { Mail, MapPin, Send, MessageSquare } from "lucide-react";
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
        <motion.header initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 max-w-3xl"><span className="site-kicker mb-5"><MessageSquare className="h-3.5 w-3.5" />{t("contact.badge")}</span><h1 className="mt-5 text-5xl leading-[.98] sm:text-7xl">{t("contact.title")}</h1><p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{t("contact.desc")}</p></motion.header>
        <div className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
          <motion.aside initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-4">
            <div className="surface-panel p-6 sm:p-8">
              <div className="space-y-7">
                <a href="mailto:luckt.rbx@gmail.com" className="group flex items-center gap-4"><span className="rounded-lg border border-border bg-secondary/70 p-3 text-primary transition-colors group-hover:border-primary/45"><Mail className="h-5 w-5" /></span><span><span className="block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Email</span><span className="mt-1 block font-medium transition-colors group-hover:text-primary">luckt.rbx@gmail.com</span></span></a>
                <div className="flex items-center gap-4"><span className="rounded-lg border border-border bg-secondary/70 p-3 text-primary"><FaDiscord className="h-5 w-5" /></span><span><span className="block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Discord</span><span className="mt-1 block font-medium">luckt</span></span></div>
                <div className="flex items-center gap-4"><span className="rounded-lg border border-border bg-secondary/70 p-3 text-primary"><MapPin className="h-5 w-5" /></span><span><span className="block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{t("contact.location")}</span><span className="mt-1 block font-medium">{t("contact.city")}</span></span></div>
              </div>
            </div>
            <p className="px-1 text-sm leading-7 text-muted-foreground">{t("contact.form_note")}</p>
          </motion.aside>
          <motion.form initial={{ opacity: 0, x: 10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} onSubmit={handleSubmit} className="surface-panel p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2"><label htmlFor="contact-name" className="text-sm font-semibold">{t("contact.form.name")}</label><Input id="contact-name" required autoComplete="name" placeholder={t("contact.form.name_placeholder")} value={formData.name} onChange={(event) => updateField("name", event.target.value)} className="h-12 rounded-lg border-border bg-background/50" /></div>
              <div className="space-y-2"><label htmlFor="contact-email" className="text-sm font-semibold">{t("contact.form.email")}</label><Input id="contact-email" required type="email" autoComplete="email" placeholder={t("contact.form.email_placeholder")} value={formData.email} onChange={(event) => updateField("email", event.target.value)} className="h-12 rounded-lg border-border bg-background/50" /></div>
            </div>
            <div className="mt-5 space-y-2"><label htmlFor="contact-subject" className="text-sm font-semibold">{t("contact.form.subject")}</label><Input id="contact-subject" placeholder={t("contact.form.subject_placeholder")} value={formData.subject} onChange={(event) => updateField("subject", event.target.value)} className="h-12 rounded-lg border-border bg-background/50" /></div>
            <div className="mt-5 space-y-2"><label htmlFor="contact-message" className="text-sm font-semibold">{t("contact.form.message")}</label><Textarea id="contact-message" required placeholder={t("contact.form.message_placeholder")} value={formData.message} onChange={(event) => updateField("message", event.target.value)} className="min-h-44 resize-y rounded-lg border-border bg-background/50 p-4" /></div>
            <Button type="submit" disabled={isSubmitting} className="mt-6 h-12 rounded-lg font-semibold">{isSubmitting ? "..." : <>{t("contact.form.submit")}<Send className="ml-2 h-4 w-4" /></>}</Button>
          </motion.form>
        </div>
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row"><p>© {new Date().getFullYear()} ItsLuckt. {t("contact.footer")}</p><Link href="/mentions-legales" className="transition-colors hover:text-primary">{t("contact.legal")}</Link></footer>
      </div>
    </section>
  );
}