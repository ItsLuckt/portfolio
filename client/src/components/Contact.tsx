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
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16">
      <motion.header initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-8 border-b border-foreground/15 pb-12 md:grid-cols-[0.4fr_1fr] md:items-end">
        <span className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary"><MessageSquare className="h-4 w-4" />05 / Contact</span>
        <div><h1 className="max-w-4xl text-4xl font-black uppercase leading-[0.9] tracking-[-0.06em] sm:text-7xl">{t("contact.title")}</h1><p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">{t("contact.desc")}</p></div>
      </motion.header>
      <div className="mt-12 grid gap-12 lg:grid-cols-[0.65fr_1.35fr]">
        <motion.aside initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8">
          <div className="space-y-6 border-l-2 border-primary pl-6">
            <a href="mailto:luckt.rbx@gmail.com" className="group block"><span className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-muted-foreground"><Mail className="h-4 w-4 text-primary" /> Email</span><span className="mt-2 block text-lg font-bold group-hover:text-primary">luckt.rbx@gmail.com</span></a>
            <div><span className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-muted-foreground"><FaDiscord className="h-4 w-4 text-primary" /> Discord</span><span className="mt-2 block text-lg font-bold">luckt</span></div>
            <div><span className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-muted-foreground"><MapPin className="h-4 w-4 text-primary" /> {t("contact.location")}</span><span className="mt-2 block text-lg font-bold">{t("contact.city")}</span></div>
          </div>
          <div className="border border-foreground/15 p-5"><ShieldCheck className="mb-4 h-5 w-5 text-primary" /><p className="text-sm font-bold">{t("contact.status")}</p><p className="mt-1 text-xs text-muted-foreground">Réponse habituellement sous 48 h.</p></div>
        </motion.aside>
        <motion.form initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} onSubmit={handleSubmit} className="border-t-2 border-primary pt-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2"><label htmlFor="contact-name" className="text-xs font-black uppercase tracking-widest">{t("contact.form.name")}</label><Input id="contact-name" required autoComplete="name" placeholder={t("contact.form.name_placeholder")} value={formData.name} onChange={(event) => updateField("name", event.target.value)} className="h-12 rounded-none border-foreground/20 bg-transparent px-0 shadow-none focus-visible:border-primary focus-visible:ring-0" /></div>
            <div className="space-y-2"><label htmlFor="contact-email" className="text-xs font-black uppercase tracking-widest">{t("contact.form.email")}</label><Input id="contact-email" required type="email" autoComplete="email" placeholder={t("contact.form.email_placeholder")} value={formData.email} onChange={(event) => updateField("email", event.target.value)} className="h-12 rounded-none border-foreground/20 bg-transparent px-0 shadow-none focus-visible:border-primary focus-visible:ring-0" /></div>
          </div>
          <div className="mt-6 space-y-2"><label htmlFor="contact-subject" className="text-xs font-black uppercase tracking-widest">{t("contact.form.subject")}</label><Input id="contact-subject" placeholder={t("contact.form.subject_placeholder")} value={formData.subject} onChange={(event) => updateField("subject", event.target.value)} className="h-12 rounded-none border-foreground/20 bg-transparent px-0 shadow-none focus-visible:border-primary focus-visible:ring-0" /></div>
          <div className="mt-6 space-y-2"><label htmlFor="contact-message" className="text-xs font-black uppercase tracking-widest">{t("contact.form.message")}</label><Textarea id="contact-message" required placeholder={t("contact.form.message_placeholder")} value={formData.message} onChange={(event) => updateField("message", event.target.value)} className="min-h-40 resize-none rounded-none border-foreground/20 bg-transparent px-0 shadow-none focus-visible:border-primary focus-visible:ring-0" /></div>
          <Button type="submit" disabled={isSubmitting} className="mt-8 h-12 rounded-none bg-primary px-6 font-black uppercase tracking-wider text-primary-foreground hover:bg-primary/90">{isSubmitting ? "..." : <>{t("contact.form.submit")}<Send className="ml-3 h-4 w-4" /></>}</Button>
        </motion.form>
      </div>
      <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-foreground/15 pt-5 text-xs font-bold uppercase tracking-wider text-muted-foreground sm:flex-row"><p>© {new Date().getFullYear()} ItsLuckt. {t("contact.footer")}</p><Link href="/mentions-legales" className="hover:text-primary">{t("contact.legal")}</Link></footer>
    </section>
  );
}