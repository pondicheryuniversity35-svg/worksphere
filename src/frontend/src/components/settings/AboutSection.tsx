import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import {
  BarChart3,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  Lock,
  ShieldCheck,
  Star,
  Users,
  Zap,
} from "lucide-react";

const VERSION = "1.0.0";
const BUILD = "2026.05.01";

const FEATURES = [
  {
    icon: Users,
    label: "about.feature_employees",
    desc: "about.feature_employees_desc",
  },
  {
    icon: Clock,
    label: "about.feature_attendance",
    desc: "about.feature_attendance_desc",
  },
  {
    icon: CheckCircle2,
    label: "about.feature_leave",
    desc: "about.feature_leave_desc",
  },
  {
    icon: BarChart3,
    label: "about.feature_payroll",
    desc: "about.feature_payroll_desc",
  },
  {
    icon: Star,
    label: "about.feature_performance",
    desc: "about.feature_performance_desc",
  },
  { icon: Zap, label: "about.feature_tasks", desc: "about.feature_tasks_desc" },
  {
    icon: FileText,
    label: "about.feature_documents",
    desc: "about.feature_documents_desc",
  },
  {
    icon: BarChart3,
    label: "about.feature_dashboard",
    desc: "about.feature_dashboard_desc",
  },
];

const SECURITY_CERTS = [
  "about.cert_aes256",
  "about.cert_rbac",
  "about.cert_session",
  "about.cert_audit",
  "about.cert_offline",
];

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <div data-ocid="settings.about_section" className="space-y-8 max-w-2xl">
      {/* Logo + Identity */}
      <div className="flex flex-col items-center text-center gap-4 py-8">
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center shadow-lg glow-primary">
            <span className="text-primary-foreground font-display font-bold text-3xl">
              W
            </span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-400 border-2 border-background flex items-center justify-center">
            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
          </div>
        </div>
        <div>
          <h1 className="font-display font-bold text-foreground text-3xl tracking-tight">
            WorkSphere
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {t("about.tagline")}
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <Badge
            variant="outline"
            className="px-3 py-1 text-sm border-border/80"
          >
            v{VERSION}
          </Badge>
          <Badge
            variant="outline"
            className="px-3 py-1 text-xs text-muted-foreground border-border/60"
          >
            {t("about.build")} {BUILD}
          </Badge>
          <Badge className="px-3 py-1 text-xs bg-emerald-500/15 text-emerald-400 border-emerald-500/30 border">
            <Lock className="w-3 h-3 mr-1.5" />
            {t("about.offline_first")}
          </Badge>
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Privacy Statement */}
      <div className="rounded-xl p-5 bg-primary/5 border border-primary/20">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-sm mb-1">
              {t("about.privacy_statement_title")}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("about.privacy_statement")}
            </p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-3">
        <h3 className="font-display font-semibold text-foreground text-base">
          {t("about.features_title")}
        </h3>
        <div className="grid grid-cols-2 gap-2.5">
          {FEATURES.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="flex items-start gap-3 p-3 rounded-xl glass-card border border-border/50"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {t(label)}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {t(desc)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Security Certifications */}
      <div className="space-y-3">
        <h3 className="font-display font-semibold text-foreground text-base flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          {t("about.security_title")}
        </h3>
        <div className="space-y-2">
          {SECURITY_CERTS.map((cert) => (
            <div key={cert} className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-sm text-foreground">{t(cert)}</span>
            </div>
          ))}
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Multi-language support */}
      <div className="space-y-3">
        <h3 className="font-display font-semibold text-foreground text-base flex items-center gap-2">
          <Globe className="w-4 h-4 text-secondary" />
          {t("about.languages_title")}
        </h3>
        <div className="flex flex-wrap gap-2">
          {[
            { flag: "🇺🇸", name: "English" },
            { flag: "🇮🇳", name: "हिन्दी" },
            { flag: "🇮🇳", name: "தமிழ்" },
            { flag: "🇫🇷", name: "Français" },
            { flag: "🇪🇸", name: "Español" },
          ].map(({ flag, name }) => (
            <Badge
              key={name}
              variant="outline"
              className="px-3 py-1.5 text-sm border-border/60 gap-1.5"
            >
              <span>{flag}</span>
              <span>{name}</span>
            </Badge>
          ))}
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Footer */}
      <div className="text-center space-y-1 pb-4">
        <p className="text-xs text-muted-foreground">
          {t("about.copyright", { year: String(new Date().getFullYear()) })}
        </p>
        <p className="text-xs text-muted-foreground/60">
          {t("about.no_external_servers")}
        </p>
      </div>
    </div>
  );
}
