import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import type { Language } from "@/types";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";

interface LangOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

const LANGUAGES: LangOption[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
];

type ThemeOption = "light" | "dark" | "system";

const THEMES: { value: ThemeOption; label: string; icon: React.ElementType }[] =
  [
    { value: "light", label: "settings.theme_light", icon: Sun },
    { value: "dark", label: "settings.theme_dark", icon: Moon },
    { value: "system", label: "settings.theme_system", icon: Monitor },
  ];

export function GeneralSettings() {
  const { t, language, changeLanguage } = useTranslation();
  const { theme, setTheme } = useTheme();

  const handleLanguageChange = async (lang: Language) => {
    await changeLanguage(lang);
    toast.success(t("settings.language_changed"));
  };

  return (
    <div data-ocid="settings.general_section" className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-display font-semibold text-foreground text-xl">
          {t("settings.general")}
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          {t("settings.general_desc")}
        </p>
      </div>

      {/* Language */}
      <Card className="glass-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">
            {t("settings.language")}
          </CardTitle>
          <CardDescription className="text-sm">
            {t("settings.language_desc")}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="lang-select" className="text-sm font-medium">
              {t("settings.select_language")}
            </Label>
            <Select
              value={language}
              onValueChange={(v) => handleLanguageChange(v as Language)}
            >
              <SelectTrigger
                id="lang-select"
                data-ocid="settings.language_select"
                className="w-64"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    <span className="flex items-center gap-2">
                      <span className="text-lg leading-none">{lang.flag}</span>
                      <span>{lang.name}</span>
                      <span className="text-muted-foreground text-xs">
                        {lang.nativeName}
                      </span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {LANGUAGES.map((lang) => (
              <button
                type="button"
                key={lang.code}
                data-ocid={`settings.lang_chip.${lang.code}`}
                onClick={() => handleLanguageChange(lang.code)}
                className={`
                  flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm transition-smooth
                  ${
                    language === lang.code
                      ? "border-primary/60 bg-primary/10 text-primary"
                      : "border-border bg-muted/40 text-muted-foreground hover:border-border/80 hover:text-foreground"
                  }
                `}
              >
                <span>{lang.flag}</span>
                <span className="font-medium">{lang.nativeName}</span>
                {language === lang.code && (
                  <Badge
                    variant="outline"
                    className="text-[10px] px-1 py-0 ml-0.5 border-primary/40 text-primary"
                  >
                    {t("settings.active")}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Separator className="bg-border/50" />

      {/* Theme */}
      <Card className="glass-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">
            {t("settings.theme")}
          </CardTitle>
          <CardDescription className="text-sm">
            {t("settings.theme_desc")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3 flex-wrap">
            {THEMES.map(({ value, label, icon: Icon }) => {
              const active = theme === value;
              return (
                <button
                  type="button"
                  key={value}
                  data-ocid={`settings.theme_${value}`}
                  onClick={() => {
                    setTheme(value);
                    toast.success(t("settings.theme_changed"));
                  }}
                  className={`
                    flex flex-col items-center gap-2 px-5 py-4 rounded-xl border transition-smooth
                    ${
                      active
                        ? "border-primary bg-primary/10 text-primary shadow-sm glow-primary"
                        : "border-border bg-muted/30 text-muted-foreground hover:border-border/80 hover:text-foreground hover:bg-muted/50"
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{t(label)}</span>
                  {active && (
                    <Badge className="text-[10px] px-1.5 py-0 bg-primary/20 text-primary border-primary/40 border">
                      {t("settings.active")}
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Separator className="bg-border/50" />

      {/* App Preferences */}
      <Card className="glass-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">
            {t("settings.app_preferences")}
          </CardTitle>
          <CardDescription className="text-sm">
            {t("settings.app_preferences_desc")}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">
                {t("settings.timezone")}
              </Label>
              <Select defaultValue="Asia/Kolkata">
                <SelectTrigger data-ocid="settings.timezone_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Asia/Kolkata">
                    Asia/Kolkata (IST)
                  </SelectItem>
                  <SelectItem value="America/New_York">
                    America/New York (EST)
                  </SelectItem>
                  <SelectItem value="Europe/London">
                    Europe/London (GMT)
                  </SelectItem>
                  <SelectItem value="Asia/Singapore">
                    Asia/Singapore (SGT)
                  </SelectItem>
                  <SelectItem value="America/Los_Angeles">
                    America/Los Angeles (PST)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">
                {t("settings.date_format")}
              </Label>
              <Select defaultValue="DD/MM/YYYY">
                <SelectTrigger data-ocid="settings.date_format_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                  <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                  <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">
                {t("settings.currency")}
              </Label>
              <Select defaultValue="INR">
                <SelectTrigger data-ocid="settings.currency_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="INR">₹ Indian Rupee (INR)</SelectItem>
                  <SelectItem value="USD">$ US Dollar (USD)</SelectItem>
                  <SelectItem value="EUR">€ Euro (EUR)</SelectItem>
                  <SelectItem value="GBP">£ British Pound (GBP)</SelectItem>
                  <SelectItem value="SGD">S$ Singapore Dollar (SGD)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">
                {t("settings.fiscal_year")}
              </Label>
              <Select defaultValue="4">
                <SelectTrigger data-ocid="settings.fiscal_year_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">January (Q1)</SelectItem>
                  <SelectItem value="4">April (Q1)</SelectItem>
                  <SelectItem value="7">July (Q1)</SelectItem>
                  <SelectItem value="10">October (Q1)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <Button
              data-ocid="settings.save_preferences_button"
              onClick={() => toast.success(t("settings.preferences_saved"))}
              className="transition-smooth"
            >
              {t("settings.save_preferences")}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
