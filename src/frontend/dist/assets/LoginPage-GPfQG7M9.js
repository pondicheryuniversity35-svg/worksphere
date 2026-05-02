import { E as useNavigate, ae as useAuthStore, aV as useInternetIdentity, r as reactExports, j as jsxRuntimeExports, B as Button, a2 as User, a5 as Input } from "./index-BClJqh9G.js";
import { L as Label } from "./label-CXuKE4Hm.js";
import { j as hasAdminAccount, k as validateAdminPrincipal, l as getAdminAccount, S as Shield, v as validateCredentials, g as getGroups } from "./crypto-D89GZ4SA.js";
import { F as Fingerprint } from "./fingerprint-LLFiB-2r.js";
import { C as CircleAlert } from "./circle-alert-baOm4jbc.js";
import { E as EyeOff } from "./eye-off-DtLAWMDq.js";
import { E as Eye } from "./eye-CyiX0yxl.js";
function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuthStore();
  const {
    login: icpLogin,
    identity,
    isLoggingIn,
    isLoginSuccess,
    isLoginError,
    loginError
  } = useInternetIdentity();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [viewerLoading, setViewerLoading] = reactExports.useState(false);
  const [viewerError, setViewerError] = reactExports.useState("");
  const [adminError, setAdminError] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);
  reactExports.useEffect(() => {
    if (!hasAdminAccount()) {
      navigate({ to: "/setup" });
    }
  }, [navigate]);
  reactExports.useEffect(() => {
    if (!isLoginSuccess || !identity) return;
    const principal = identity.getPrincipal().toText();
    if (!hasAdminAccount()) {
      navigate({ to: "/setup" });
      return;
    }
    const valid = validateAdminPrincipal(principal);
    if (!valid) {
      setAdminError(
        "This ICP identity is not associated with the admin account. Please use the correct Internet Identity."
      );
      return;
    }
    const admin = getAdminAccount();
    login(
      {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: "admin"
      },
      `icp-token-${Date.now()}`,
      null
    );
    navigate({ to: "/dashboard" });
  }, [isLoginSuccess, identity, login, navigate]);
  reactExports.useEffect(() => {
    if (isLoginError && loginError) {
      setAdminError("ICP login failed. Please try again.");
    }
  }, [isLoginError, loginError]);
  const handleAdminLogin = () => {
    setAdminError("");
    icpLogin();
  };
  const handleViewerSubmit = async (e) => {
    e.preventDefault();
    setViewerError("");
    if (!email.trim() || !password) {
      setViewerError("Please enter your email and password.");
      return;
    }
    setViewerLoading(true);
    const account = await validateCredentials(
      email.trim().toLowerCase(),
      password
    );
    if (account && account.role === "viewer") {
      let groupPermissions = null;
      if (account.groupId) {
        const groups = getGroups();
        const group = groups.find((g) => g.id === account.groupId);
        groupPermissions = (group == null ? void 0 : group.permissions) ?? null;
      }
      login(
        {
          id: account.id,
          name: account.name,
          email: account.email,
          role: account.role,
          ...account.groupId ? { groupId: account.groupId } : {},
          ...account.groupName ? { groupName: account.groupName } : {},
          department: account.department ?? null
        },
        `token-${Date.now()}`,
        groupPermissions
      );
      navigate({ to: "/dashboard" });
    } else {
      setViewerError("Invalid credentials.");
    }
    setViewerLoading(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-48 -right-48 w-[480px] h-[480px] rounded-full bg-primary/8 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-48 -left-48 w-[480px] h-[480px] rounded-full bg-secondary/8 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary/4 blur-3xl" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-4xl relative animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 glow-primary mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-display font-bold text-2xl", children: "W" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "WorkSphere" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "HR & Employee Management" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card rounded-2xl p-8 flex flex-col gap-6 border border-primary/20",
            "data-ocid": "admin_login.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-10 h-10 rounded-xl bg-primary/15 border border-primary/25", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-5 h-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-display font-semibold text-foreground leading-tight", children: "Admin Login" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Authenticate via Internet Identity" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed", children: [
                  "Admins sign in securely using",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Internet Identity" }),
                  " ",
                  "— no password required."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: [
                  "Full administrative access",
                  "Manage viewer accounts & groups",
                  "View all HR modules"
                ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-center gap-2 text-xs text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" }),
                      item
                    ]
                  },
                  item
                )) })
              ] }),
              adminError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20",
                  "data-ocid": "admin_login.error_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 text-destructive shrink-0 mt-0.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: adminError })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  onClick: handleAdminLogin,
                  disabled: isLoggingIn,
                  className: "w-full h-11 font-medium gap-2 bg-primary/90 hover:bg-primary text-primary-foreground",
                  "data-ocid": "admin_login.submit_button",
                  children: isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin" }),
                    "Connecting…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "h-4 w-4" }),
                    "Sign in with Internet Identity"
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card rounded-2xl p-8 flex flex-col gap-6 border border-border/40",
            "data-ocid": "viewer_login.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-10 h-10 rounded-xl bg-muted/60 border border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-display font-semibold text-foreground leading-tight", children: "Viewer Login" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Sign in with your email & password" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "form",
                {
                  onSubmit: handleViewerSubmit,
                  className: "flex flex-col gap-4 flex-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "viewer-email", className: "text-sm", children: "Email address" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "viewer-email",
                          type: "email",
                          value: email,
                          onChange: (e) => setEmail(e.target.value),
                          placeholder: "you@yourcompany.com",
                          disabled: viewerLoading,
                          className: "bg-muted/30 border-border/60 focus:border-primary/60 h-10",
                          "data-ocid": "viewer_login.email_input",
                          autoComplete: "email"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "viewer-password", className: "text-sm", children: "Password" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: "viewer-password",
                            type: showPassword ? "text" : "password",
                            value: password,
                            onChange: (e) => setPassword(e.target.value),
                            placeholder: "Enter your password",
                            disabled: viewerLoading,
                            className: "bg-muted/30 border-border/60 focus:border-primary/60 h-10 pr-10",
                            "data-ocid": "viewer_login.password_input",
                            autoComplete: "current-password"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => setShowPassword((v) => !v),
                            className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                            tabIndex: -1,
                            "aria-label": showPassword ? "Hide password" : "Show password",
                            children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" })
                          }
                        )
                      ] })
                    ] }),
                    viewerError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20",
                        "data-ocid": "viewer_login.error_state",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-4 w-4 text-destructive shrink-0 mt-0.5" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: viewerError })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto pt-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "submit",
                          className: "w-full h-11 font-medium gap-2",
                          variant: "outline",
                          disabled: viewerLoading,
                          "data-ocid": "viewer_login.submit_button",
                          children: viewerLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded-full border-2 border-foreground/30 border-t-foreground animate-spin" }),
                            "Signing in…"
                          ] }) : "Sign In"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-3 leading-relaxed", children: "Your credentials are set up by your admin. Contact your admin if you need access." })
                    ] })
                  ]
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground mt-6 leading-relaxed", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3 w-3 inline mr-1" }),
        "All data is stored securely on-device. Sessions expire after 30 minutes of inactivity."
      ] })
    ] })
  ] });
}
export {
  LoginPage
};
