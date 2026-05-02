import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createAdminAccountWithPrincipal, hasAdminAccount } from "@/lib/crypto";
import { useAuthStore } from "@/store/auth-store";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, Fingerprint, Shield } from "lucide-react";
import { useEffect, useState } from "react";

export function SetupPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const {
    login: icpLogin,
    identity,
    isLoggingIn,
    isLoginSuccess,
    isLoginError,
    loginError,
  } = useInternetIdentity();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  // Principal captured after ICP login
  const [icpPrincipal, setIcpPrincipal] = useState<string | null>(null);
  // Whether ICP has been authenticated for this setup session
  const [icpVerified, setIcpVerified] = useState(false);

  // If admin already exists, redirect to login
  useEffect(() => {
    if (hasAdminAccount()) {
      navigate({ to: "/login" });
    }
  }, [navigate]);

  // On ICP login success: capture the principal and proceed to name/email form
  useEffect(() => {
    if (isLoginSuccess && identity) {
      const principal = identity.getPrincipal().toText();
      setIcpPrincipal(principal);
      setIcpVerified(true);
    }
  }, [isLoginSuccess, identity]);

  // Capture ICP errors
  useEffect(() => {
    if (isLoginError && loginError) {
      setError("ICP authentication failed. Please try again.");
    }
  }, [isLoginError, loginError]);

  const handleIcpLogin = () => {
    setError("");
    icpLogin();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!icpPrincipal) {
      setError("Please authenticate with Internet Identity first.");
      return;
    }

    setIsLoading(true);
    try {
      const account = await createAdminAccountWithPrincipal(
        email.trim().toLowerCase() || `admin@worksphere-${Date.now()}.local`,
        name.trim(),
        icpPrincipal,
      );
      setDone(true);
      // Auto-login and redirect
      setTimeout(() => {
        login(
          {
            id: account.id,
            name: account.name,
            email: account.email,
            role: "admin",
          },
          `icp-token-${Date.now()}`,
          null,
        );
        navigate({ to: "/dashboard" });
      }, 1500);
    } catch {
      setError("Failed to create admin account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="w-full max-w-md relative animate-fade-in">
        {/* Logo */}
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

        <div className="glass-card rounded-2xl p-8 space-y-6">
          {done ? (
            <div
              className="text-center py-4 space-y-3"
              data-ocid="setup.success_state"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30">
                <CheckCircle2 className="w-7 h-7 text-emerald-400" />
              </div>
              <h2 className="text-lg font-display font-semibold text-foreground">
                Admin account created!
              </h2>
              <p className="text-sm text-muted-foreground">
                Taking you to the dashboard…
              </p>
            </div>
          ) : !icpVerified ? (
            /* Step 1 — Authenticate with ICP */
            <>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-display font-semibold text-foreground">
                    Admin Setup
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Welcome to WorkSphere! First, authenticate with{" "}
                  <span className="text-foreground font-medium">
                    Internet Identity
                  </span>{" "}
                  to secure your admin account.
                </p>
              </div>

              <div className="rounded-xl bg-muted/30 border border-border/40 p-4 space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Fingerprint className="w-4 h-4 text-primary" />
                  Why Internet Identity?
                </div>
                <ul className="space-y-1.5">
                  {[
                    "No password to remember or leak",
                    "Cryptographically secured",
                    "Works across all your devices",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {error && (
                <div
                  className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                  data-ocid="setup.error_state"
                >
                  <AlertCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <Button
                type="button"
                onClick={handleIcpLogin}
                disabled={isLoggingIn}
                className="w-full h-11 font-medium gap-2"
                data-ocid="setup.icp_login_button"
              >
                {isLoggingIn ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin" />
                    Connecting…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Fingerprint className="h-4 w-4" />
                    Authenticate with Internet Identity
                  </span>
                )}
              </Button>
            </>
          ) : (
            /* Step 2 — Profile details */
            <>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <h2 className="text-lg font-display font-semibold text-foreground">
                    Identity Verified
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Complete your admin profile to finish setup.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="setup-name" className="text-sm">
                    Full name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="setup-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    disabled={isLoading}
                    autoComplete="name"
                    className="bg-muted/30 border-border/60 focus:border-primary/60 h-10"
                    data-ocid="setup.name_input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="setup-email" className="text-sm">
                    Email address{" "}
                    <span className="text-muted-foreground text-xs">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="setup-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@yourcompany.com"
                    disabled={isLoading}
                    autoComplete="email"
                    className="bg-muted/30 border-border/60 focus:border-primary/60 h-10"
                    data-ocid="setup.email_input"
                  />
                </div>

                {error && (
                  <div
                    className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                    data-ocid="setup.error_state"
                  >
                    <AlertCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full h-10 font-medium"
                  disabled={isLoading}
                  data-ocid="setup.submit_button"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin" />
                      Creating account…
                    </span>
                  ) : (
                    "Complete Setup"
                  )}
                </Button>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6 leading-relaxed">
          <Shield className="h-3 w-3 inline mr-1" />
          Your identity is secured by Internet Identity. No password is ever
          stored.
        </p>
      </div>
    </div>
  );
}
