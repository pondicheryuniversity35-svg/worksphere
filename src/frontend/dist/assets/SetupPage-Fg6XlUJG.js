import { E as useNavigate, ae as useAuthStore, aV as useInternetIdentity, r as reactExports, j as jsxRuntimeExports, B as Button, a5 as Input } from "./index-BClJqh9G.js";
import { L as Label } from "./label-CXuKE4Hm.js";
import { j as hasAdminAccount, S as Shield, m as createAdminAccountWithPrincipal } from "./crypto-D89GZ4SA.js";
import { C as CircleCheck } from "./circle-check-DVMKwC_s.js";
import { F as Fingerprint } from "./fingerprint-LLFiB-2r.js";
import { C as CircleAlert } from "./circle-alert-baOm4jbc.js";
function SetupPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const {
    login: icpLogin,
    identity,
    isLoggingIn,
    isLoginSuccess,
    isLoginError,
    loginError
  } = useInternetIdentity();
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [done, setDone] = reactExports.useState(false);
  const [icpPrincipal, setIcpPrincipal] = reactExports.useState(null);
  const [icpVerified, setIcpVerified] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (hasAdminAccount()) {
      navigate({ to: "/login" });
    }
  }, [navigate]);
  reactExports.useEffect(() => {
    if (isLoginSuccess && identity) {
      const principal = identity.getPrincipal().toText();
      setIcpPrincipal(principal);
      setIcpVerified(true);
    }
  }, [isLoginSuccess, identity]);
  reactExports.useEffect(() => {
    if (isLoginError && loginError) {
      setError("ICP authentication failed. Please try again.");
    }
  }, [isLoginError, loginError]);
  const handleIcpLogin = () => {
    setError("");
    icpLogin();
  };
  const handleSubmit = async (e) => {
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
        icpPrincipal
      );
      setDone(true);
      setTimeout(() => {
        login(
          {
            id: account.id,
            name: account.name,
            email: account.email,
            role: "admin"
          },
          `icp-token-${Date.now()}`,
          null
        );
        navigate({ to: "/dashboard" });
      }, 1500);
    } catch {
      setError("Failed to create admin account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md relative animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 glow-primary mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-display font-bold text-2xl", children: "W" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "WorkSphere" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "HR & Employee Management" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-2xl p-8 space-y-6", children: done ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-4 space-y-3",
          "data-ocid": "setup.success_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-7 h-7 text-emerald-400" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-semibold text-foreground", children: "Admin account created!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Taking you to the dashboard…" })
          ]
        }
      ) : !icpVerified ? (
        /* Step 1 — Authenticate with ICP */
        /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-semibold text-foreground", children: "Admin Setup" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              "Welcome to WorkSphere! First, authenticate with",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Internet Identity" }),
              " ",
              "to secure your admin account."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-muted/30 border border-border/40 p-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm font-medium text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-4 h-4 text-primary" }),
              "Why Internet Identity?"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: [
              "No password to remember or leak",
              "Cryptographically secured",
              "Works across all your devices"
            ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex items-center gap-2 text-xs text-muted-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" }),
                  item
                ]
              },
              item
            )) })
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20",
              "data-ocid": "setup.error_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 text-destructive shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: error })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              onClick: handleIcpLogin,
              disabled: isLoggingIn,
              className: "w-full h-11 font-medium gap-2",
              "data-ocid": "setup.icp_login_button",
              children: isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin" }),
                "Connecting…"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "h-4 w-4" }),
                "Authenticate with Internet Identity"
              ] })
            }
          )
        ] })
      ) : (
        /* Step 2 — Profile details */
        /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-400" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-semibold text-foreground", children: "Identity Verified" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Complete your admin profile to finish setup." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "setup-name", className: "text-sm", children: [
                "Full name ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "setup-name",
                  type: "text",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  placeholder: "Your full name",
                  disabled: isLoading,
                  autoComplete: "name",
                  className: "bg-muted/30 border-border/60 focus:border-primary/60 h-10",
                  "data-ocid": "setup.name_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "setup-email", className: "text-sm", children: [
                "Email address",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "(optional)" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "setup-email",
                  type: "email",
                  value: email,
                  onChange: (e) => setEmail(e.target.value),
                  placeholder: "admin@yourcompany.com",
                  disabled: isLoading,
                  autoComplete: "email",
                  className: "bg-muted/30 border-border/60 focus:border-primary/60 h-10",
                  "data-ocid": "setup.email_input"
                }
              )
            ] }),
            error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20",
                "data-ocid": "setup.error_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 text-destructive shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: error })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                className: "w-full h-10 font-medium",
                disabled: isLoading,
                "data-ocid": "setup.submit_button",
                children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin" }),
                  "Creating account…"
                ] }) : "Complete Setup"
              }
            )
          ] })
        ] })
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground mt-6 leading-relaxed", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3 w-3 inline mr-1" }),
        "Your identity is secured by Internet Identity. No password is ever stored."
      ] })
    ] })
  ] });
}
export {
  SetupPage
};
