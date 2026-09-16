import { useEffect } from "react";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Play, CheckCircle2 } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import NotFound from "@/pages/not-found";
import { useTranslation } from "react-i18next";

export default function ProjectDetail() {
  const [match, params] = useRoute("/project/:slug");
  const { t } = useTranslation();
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);

  if (!match || !params) return <NotFound />;

  const project = projects.find(p => p.slug === params.slug);

  if (!project) return <NotFound />;

  // Get translated content or fallback to original
  const title = t(`projects_data.${project.slug}.title`, { defaultValue: project.title });
  const category = t(`projects_data.${project.slug}.category`, { defaultValue: project.category });
  const longDescription = t(`projects_data.${project.slug}.longDescription`, { defaultValue: project.longDescription });
  
  // Need to get features array - react-i18next allows accessing array elements directly or getting the whole array with returnObjects: true
  const features = t(`projects_data.${project.slug}.features`, { returnObjects: true, defaultValue: project.features }) as string[];

  return (
    <div className="min-h-screen px-5 pb-20 pt-12 text-foreground sm:px-8">
      {/* Background decoration */}
      <div className={`absolute top-0 left-0 right-0 h-[50vh] bg-gradient-to-b ${project.color} opacity-10 -z-10 blur-3xl`} />

      <div className="mx-auto max-w-5xl">
        <Link href="/projects">
          <Button variant="ghost" className="mb-8 pl-0 text-muted-foreground hover:pl-2 hover:text-primary transition-all group">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> {t('project_detail.back')}
          </Button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6 flex flex-wrap gap-2">
            <Badge variant="outline" className="border-primary/30 px-3 py-1 text-sm text-primary">
              {category}
            </Badge>
            {project.tags.map((tag: string) => (
              <Badge key={tag} variant="secondary" className="border border-primary/15 bg-primary/5">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="mb-6 text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            {title}
          </h1>

          <p className="mb-12 max-w-4xl text-xl leading-relaxed text-muted-foreground">
            {longDescription}
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="md:col-span-2 space-y-8">
              <div className="rounded-3xl border border-primary/15 bg-slate-950/25 p-8 backdrop-blur-xl">
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                  <CheckCircle2 className="mr-3 text-primary" />
                  {t('project_detail.features')}
                </h2>
                <ul className="space-y-4">
                  {features && features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="sticky top-8 rounded-3xl border border-primary/15 bg-slate-950/25 p-6 backdrop-blur-xl">
                <h3 className="font-bold text-lg mb-4">{t('project_detail.links')}</h3>
                <div className="space-y-3">
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={() => window.open(project.links.demo, "_blank")}
                    disabled={project.links.demo === "#"}
                  >
                    {project.category.includes("Roblox") ? <Play className="mr-2 h-4 w-4" /> : <ExternalLink className="mr-2 h-4 w-4" />}
                    {t('project_detail.view_project')}
                  </Button>
                  
                  {project.links.github && (
                    <Button 
                      variant="outline" 
                      className="w-full border-white/10 hover:bg-white/5" 
                      size="lg"
                      onClick={() => window.open(project.links.github, "_blank")}
                    >
                      <SiGithub className="mr-2 h-4 w-4" />
                      {t('project_detail.view_code')}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
