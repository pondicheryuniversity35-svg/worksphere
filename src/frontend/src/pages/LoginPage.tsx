import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getAdminAccount,
  getGroups,
  hasAdminAccount,
  validateAdminPrincipal,
  validateCredentials,
} from "@/lib/crypto";
import { useAuthStore } from "@/store/auth-store";
import type { GroupPermissions } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  Eye,
  EyeOff,
  Fingerprint,
  Shield,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";

export function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuthStore();
  const {
    login: icpLogin,
    identity,
    isLoggingIn,
    isLoginSuccess,
    isLoginError,
    loginError,
  } = useInternetIdentity();

  // Viewer form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [viewerLoading, setViewerLoading] = useState(false);
  const [viewerError, setViewerError] = useState("");

  // Admin ICP state
  const [adminError, setAdminError] = useState("");

  // Redirect if already authenticated in WorkSphere
  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);

  // Guard: if no admin account exists, go to setup
  useEffect(() => {
    if (!hasAdminAccount()) {
      navigate({ to: "/setup" });
    }
  }, [navigate]);

  // After ICP login succeeds, resolve admin account
  useEffect(() => {
    if (!isLoginSuccess || !identity) return;

    const principal = identity.getPrincipal().toText();

    if (!hasAdminAccount()) {
      // First time — go to setup with the principal ready
      navigate({ to: "/setup" });
      return;
    }

    const valid = validateAdminPrincipal(principal);
    if (!valid) {
      setAdminError(
        "This ICP identity is not associated with the admin account. Please use the correct Internet Identity.",
      );
      return;
    }

    const admin = getAdminAccount()!;
    login(
      {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: "admin",
      },
      `icp-token-${Date.now()}`,
      null,
    );
    navigate({ to: "/dashboard" });
  }, [isLoginSuccess, identity, login, navigate]);

  // Capture ICP login errors
  useEffect(() => {
    if (isLoginError && loginError) {
      setAdminError("ICP login failed. Please try again.");
    }
  }, [isLoginError, loginError]);

  const handleAdminLogin = () => {
    setAdminError("");
    icpLogin();
  };

  const handleViewerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setViewerError("");

    if (!email.trim() || !password) {
      setViewerError("Please enter your email and password.");
      return;
    }

    setViewerLoading(true);
    const account = await validateCredentials(
      email.trim().toLowerCase(),
      password,
    );

    if (account && account.role === "viewer") {
      let groupPermissions: GroupPermissions | null = null;
      if (account.groupId) {
        const groups = getGroups();
        const group = groups.find((g) => g.id === account.groupId);
        groupPermissions = group?.permissions ?? null;
      }

      login(
        {
          id: account.id,
          name: account.name,
          email: account.email,
          role: account.role,
          ...(account.groupId ? { groupId: account.groupId } : {}),
          ...(account.groupName ? { groupName: account.groupName } : {}),
          department: account.department ?? null,
        },
        `token-${Date.now()}`,
        groupPermissions,
      );
      navigate({ to: "/dashboard" });
    } else {
      setViewerError("Invalid credentials.");
    }

    setViewerLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-48 -right-48 w-[480px] h-[480px] rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute -bottom-48 -left-48 w-[480px] h-[480px] rounded-full bg-secondary/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary/4 blur-3xl" />
      </div>

      <div className="w-full max-w-4xl relative animate-fade-in">
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 glow-primary mb-4">
            <span className="text-primary font-display font-bold text-2xl">
              W
            </span>
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            WorkSphere
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            HR &amp; Employee Management
          </p>
        </div>

        {/* Two-panel login */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ── Admin Login ────────────────────────────────── */}
          <div
            className="glass-card rounded-2xl p-8 flex flex-col gap-6 border border-primary/20"
            data-ocid="admin_login.panel"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/15 border border-primary/25">
                <Fingerprint className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-base font-display font-semibold text-foreground leading-tight">
                  Admin Login
                </h2>
                <p className="text-xs text-muted-foreground">
                  Authenticate via Internet Identity
                </p>
              </div>
            </div>

            <div className="space-y-3 flex-1">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Admins sign in securely using{" "}
                <span className="text-foreground font-medium">
                  Internet Identity
                </span>{" "}
                — no password required.
              </p>
              <ul className="space-y-1.5">
                {[
                  "Full administrative access",
                  "Manage viewer accounts & groups",
                  "View all HR modules",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {adminError && (
              <div
                className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                data-ocid="admin_login.error_state"
              >
                <AlertCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                <p className="text-sm text-destructive">{adminError}</p>
              </div>
            )}

            <Button
              type="button"
              onClick={handleAdminLogin}
              disabled={isLoggingIn}
              className="w-full h-11 font-medium gap-2 bg-primary/90 hover:bg-primary text-primary-foreground"
              data-ocid="admin_login.submit_button"
            >
              {isLoggingIn ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin" />
                  Connecting…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Fingerprint className="h-4 w-4" />
                  Sign in with Internet Identity
                </span>
              )}
            </Button>
          </div>

          {/* ── Viewer Login ───────────────────────────────── */}
          <div
            className="glass-card rounded-2xl p-8 flex flex-col gap-6 border border-border/40"
            data-ocid="viewer_login.panel"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted/60 border border-border/40">
                <User className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <h2 className="text-base font-display font-semibold text-foreground leading-tight">
                  Viewer Login
                </h2>
                <p className="text-xs text-muted-foreground">
                  Sign in with your email &amp; password
                </p>
              </div>
            </div>

            <form
              onSubmit={handleViewerSubmit}
              className="flex flex-col gap-4 flex-1"
            >
              <div className="space-y-1.5">
                <Label htmlFor="viewer-email" className="text-sm">
                  Email address
                </Label>
                <Input
                  id="viewer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourcompany.com"
                  disabled={viewerLoading}
                  className="bg-muted/30 border-border/60 focus:border-primary/60 h-10"
                  data-ocid="viewer_login.email_input"
                  autoComplete="email"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="viewer-password" className="text-sm">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="viewer-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    disabled={viewerLoading}
                    className="bg-muted/30 border-border/60 focus:border-primary/60 h-10 pr-10"
                    data-ocid="viewer_login.password_input"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    tabIndex={-1}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {viewerError && (
                <div
                  className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                  data-ocid="viewer_login.error_state"
                >
                  <AlertCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                  <p className="text-sm text-destructive">{viewerError}</p>
                </div>
              )}

              <div className="mt-auto pt-2">
                <Button
                  type="submit"
                  className="w-full h-11 font-medium gap-2"
                  variant="outline"
                  disabled={viewerLoading}
                  data-ocid="viewer_login.submit_button"
                >
                  {viewerLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border-2 border-foreground/30 border-t-foreground animate-spin" />
                      Signing in…
                    </span>
                  ) : (
                    "Sign In"
                  )}
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-3 leading-relaxed">
                  Your credentials are set up by your admin. Contact your admin
                  if you need access.
                </p>
              </div>
            </form>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6 leading-relaxed">
          <Shield className="h-3 w-3 inline mr-1" />
          All data is stored securely on-device. Sessions expire after 30
          minutes of inactivity.
        </p>
      </div>
    </div>
  );
}
