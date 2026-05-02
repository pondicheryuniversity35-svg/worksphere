import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store/auth-store";
import { useI18nStore } from "@/store/i18n-store";
import { usePwaStore } from "@/store/pwa-store";
import type { Language } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  Download,
  Globe,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  ShieldAlert,
  Sun,
  User,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
  { code: "ta", label: "தமிழ்", flag: "🇮🇳" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "es", label: "Español", flag: "🇪🇸" },
];

/** Show warning at 25 min inactivity; auto-logout at 30 min */
const WARN_AFTER_MS = 25 * 60 * 1000;
const LOGOUT_AFTER_MS = 30 * 60 * 1000;

interface TopbarProps {
  onMobileMenuToggle?: () => void;
}

export function Topbar({ onMobileMenuToggle }: TopbarProps) {
  const {
    currentUser,
    logout,
    showSessionWarning,
    showWarning,
    dismissSessionWarning,
    updateActivity,
  } = useAuthStore();
  const { language, setLanguage } = useI18nStore();
  const { theme, setTheme } = useTheme();
  const { deferredPrompt, isInstalled, isInstalling, triggerInstall } =
    usePwaStore();
  const navigate = useNavigate();
  const warningTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const logoutTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const initials = currentUser
    ? `${currentUser.name.split(" ")[0][0]}${currentUser.name.split(" ")[1]?.[0] ?? ""}`.toUpperCase()
    : "U";

  const currentLang = LANGUAGES.find((l) => l.code === language);

  // Session timeout management
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional — only re-run when currentUser changes; resetTimers runs inline
  useEffect(() => {
    if (!currentUser) return;

    const resetTimers = () => {
      if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
      if (logoutTimerRef.current) clearTimeout(logoutTimerRef.current);
      warningTimerRef.current = setTimeout(() => showWarning(), WARN_AFTER_MS);
      logoutTimerRef.current = setTimeout(() => {
        logout();
        navigate({ to: "/" });
      }, LOGOUT_AFTER_MS);
    };

    resetTimers();

    const activityEvents = [
      "mousemove",
      "keydown",
      "click",
      "scroll",
      "touchstart",
    ] as const;
    const handleActivity = () => {
      updateActivity();
      resetTimers();
    };

    for (const e of activityEvents) {
      window.addEventListener(e, handleActivity, { passive: true });
    }
    return () => {
      for (const e of activityEvents) {
        window.removeEventListener(e, handleActivity);
      }
      if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
      if (logoutTimerRef.current) clearTimeout(logoutTimerRef.current);
    };
    // biome-ignore lint/correctness/useExhaustiveDependencies: intentional — only re-run when currentUser changes; resetTimers runs inline
  }, [currentUser]); // lastActivity intentionally omitted — resetTimers handles it internally

  const handleStayLoggedIn = () => dismissSessionWarning();

  const handleSessionLogout = () => {
    dismissSessionWarning();
    logout();
    navigate({ to: "/" });
  };

  return (
    <>
      <header
        data-ocid="topbar"
        className="glass-topbar flex items-center gap-4 px-4 lg:px-6 h-16 shrink-0"
      >
        {/* Mobile hamburger */}
        {onMobileMenuToggle && (
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-9 w-9 text-muted-foreground hover:text-foreground shrink-0"
            onClick={onMobileMenuToggle}
            aria-label="Toggle sidebar"
            data-ocid="topbar.mobile_menu_toggle"
          >
            <Menu className="h-5 w-5" />
          </Button>
        )}

        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search anything..."
            className="pl-9 h-9 bg-muted/50 border-border/50 text-sm focus:ring-primary/40"
            data-ocid="topbar.search_input"
            readOnly
          />
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* PWA Install Button — only when prompt available & not installed */}
          {!isInstalled && deferredPrompt && (
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 h-9 px-3 text-xs border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/50 transition-colors"
              onClick={triggerInstall}
              disabled={isInstalling}
              data-ocid="topbar.install_button"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {isInstalling ? "Installing…" : "Install App"}
              </span>
            </Button>
          )}

          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 text-muted-foreground hover:text-foreground h-9 px-3"
                data-ocid="topbar.language_select"
              >
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline text-sm">
                  {currentLang?.flag}
                </span>
                <span className="text-xs font-medium uppercase">
                  {language}
                </span>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="glass-card border-border/50 w-48"
            >
              {LANGUAGES.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  data-ocid={`topbar.language.${lang.code}`}
                  className={`gap-3 cursor-pointer ${
                    lang.code === language
                      ? "text-primary bg-primary/10 font-medium"
                      : ""
                  }`}
                >
                  <span className="text-base">{lang.flag}</span>
                  <span className="text-sm">{lang.label}</span>
                  {lang.code === language && (
                    <span className="ml-auto text-xs text-primary">✓</span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-muted-foreground hover:text-foreground"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            data-ocid="topbar.theme_toggle"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>

          {/* Profile Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 h-9 px-2 hover:bg-muted/60"
                data-ocid="topbar.profile_menu"
              >
                <Avatar className="h-7 w-7">
                  <AvatarFallback className="bg-primary/20 text-primary text-xs font-display font-semibold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:flex flex-col items-start text-left min-w-0">
                  <span className="text-sm font-medium truncate max-w-24 text-foreground">
                    {currentUser?.name}
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className={`hidden sm:flex text-xs px-1.5 py-0 h-5 capitalize ${
                    currentUser?.role === "admin"
                      ? "border-primary/40 text-primary bg-primary/10"
                      : "border-muted-foreground/40 text-muted-foreground"
                  }`}
                >
                  {currentUser?.role}
                </Badge>
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="glass-card border-border/50 w-52"
            >
              <div className="px-3 py-2.5">
                <p className="text-sm font-medium text-foreground truncate">
                  {currentUser?.name}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {currentUser?.email}
                </p>
              </div>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem
                className="gap-2.5 cursor-pointer"
                onClick={() => navigate({ to: "/employees" })}
                data-ocid="topbar.profile_link"
              >
                <User className="h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="gap-2.5 cursor-pointer"
                onClick={() => navigate({ to: "/settings" })}
                data-ocid="topbar.settings_link"
              >
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem
                onClick={logout}
                className="gap-2.5 cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
                data-ocid="topbar.logout_button"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Session Warning Modal */}
      <Dialog
        open={showSessionWarning}
        onOpenChange={(open) => !open && dismissSessionWarning()}
      >
        <DialogContent
          className="glass-card border-border/50 max-w-sm"
          data-ocid="session.dialog"
        >
          <DialogHeader>
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 rounded-full bg-amber-500/15">
                <ShieldAlert className="h-5 w-5 text-amber-500" />
              </div>
              <DialogTitle className="text-foreground">
                Session Expiring
              </DialogTitle>
            </div>
            <DialogDescription className="text-muted-foreground">
              You’ve been inactive for 25 minutes. Your session will expire in 5
              minutes. Would you like to stay logged in?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              variant="ghost"
              size="sm"
              type="button"
              onClick={handleSessionLogout}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
              data-ocid="session.logout_button"
            >
              <LogOut className="h-4 w-4 mr-1.5" />
              Logout
            </Button>
            <Button
              size="sm"
              type="button"
              onClick={handleStayLoggedIn}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="session.stay_button"
            >
              Stay Logged In
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
