import { useListDepartments } from "@/api/department-api";
import {
  useAssignViewerDepartment,
  useUpsertViewerAccount,
} from "@/api/viewer-department-api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import {
  checkPasswordStrength,
  createAccount,
  deleteAccount,
  getAccounts,
  getViewerAccounts,
  validateCredentials,
} from "@/lib/crypto";
import type { StoredAccount } from "@/lib/crypto";
import { useAuthStore } from "@/store/auth-store";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Plus,
  ShieldCheck,
  Smartphone,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function SecuritySettings() {
  const { t } = useTranslation();
  const currentUser = useAuthStore((s) => s.currentUser);
  const isAdmin = currentUser?.role === "admin";

  const [sessionTimeout, setSessionTimeout] = useState("30");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwError, setPwError] = useState("");
  const [pwLoading, setPwLoading] = useState(false);

  const [pinMode, setPinMode] = useState<"none" | "set" | "update">("none");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [pinError, setPinError] = useState("");

  // Viewer account management (admin only)
  const [viewers, setViewers] = useState<StoredAccount[]>([]);
  const [showAddViewer, setShowAddViewer] = useState(false);
  const upsertViewer = useUpsertViewerAccount();
  const assignDept = useAssignViewerDepartment();

  const [viewerName, setViewerName] = useState("");
  const [viewerEmail, setViewerEmail] = useState("");
  const [viewerPw, setViewerPw] = useState("");
  const [viewerPwShow, setViewerPwShow] = useState(false);
  const [viewerError, setViewerError] = useState("");
  const [viewerLoading, setViewerLoading] = useState(false);
  const [viewerDept, setViewerDept] = useState<string>("");
  const { data: departments = [] } = useListDepartments();

  useEffect(() => {
    if (isAdmin) setViewers(getViewerAccounts());
  }, [isAdmin]);

  const handleSavePolicy = () => {
    toast.success(t("settings.security_policy_saved"));
  };

  const handleChangePassword = async () => {
    setPwError("");
    if (!currentPw) {
      setPwError(t("settings.pw_current_required"));
      return;
    }
    const strength = checkPasswordStrength(newPw);
    if (!strength.valid) {
      setPwError(strength.errors[0]);
      return;
    }
    if (newPw !== confirmPw) {
      setPwError(t("settings.pw_mismatch"));
      return;
    }

    setPwLoading(true);
    try {
      if (!currentUser) throw new Error("Not authenticated");

      // Validate current password
      const valid = await validateCredentials(currentUser.email, currentPw);
      if (!valid) {
        setPwError("Current password is incorrect.");
        return;
      }

      // Update password: re-create account with new password
      await createAccount(
        currentUser.email,
        currentUser.name,
        currentUser.role,
        newPw,
      );
      toast.success(t("settings.password_changed"));
      setCurrentPw("");
      setNewPw("");
      setConfirmPw("");
    } catch {
      setPwError("Failed to update password. Please try again.");
    } finally {
      setPwLoading(false);
    }
  };

  const handleSetPin = () => {
    setPinError("");
    if (!/^\d{4,6}$/.test(pin)) {
      setPinError(t("settings.pin_invalid"));
      return;
    }
    if (pin !== confirmPin) {
      setPinError(t("settings.pin_mismatch"));
      return;
    }
    toast.success(t("settings.pin_set"));
    setPin("");
    setConfirmPin("");
    setPinMode("none");
  };

  const handleAddViewer = async () => {
    setViewerError("");
    if (!viewerName.trim()) {
      setViewerError("Name is required.");
      return;
    }
    if (!viewerEmail.trim()) {
      setViewerError("Email is required.");
      return;
    }
    const strength = checkPasswordStrength(viewerPw);
    if (!strength.valid) {
      setViewerError(strength.errors[0]);
      return;
    }

    // Check for duplicate email
    const existing = getAccounts().find(
      (a) => a.email === viewerEmail.trim().toLowerCase(),
    );
    if (existing) {
      setViewerError("An account with this email already exists.");
      return;
    }

    setViewerLoading(true);
    try {
      // Hash password for backend
      const encoder = new TextEncoder();
      const data = encoder.encode(`${viewerPw}worksphere-salt-v1`);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashedPassword = new Uint8Array(hashBuffer);
      const viewerId = `viewer-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      // Save to local crypto storage
      await createAccount(
        viewerEmail.trim().toLowerCase(),
        viewerName.trim(),
        "viewer",
        viewerPw,
      );

      // Sync to backend
      await upsertViewer.mutateAsync({
        id: viewerId,
        name: viewerName.trim(),
        email: viewerEmail.trim().toLowerCase(),
        hashedPassword,
      });

      // Assign department if selected
      if (viewerDept) {
        await assignDept.mutateAsync({ viewerId, department: viewerDept });
      }

      setViewers(getViewerAccounts());
      setViewerName("");
      setViewerEmail("");
      setViewerPw("");
      setViewerDept("");
      setShowAddViewer(false);
      toast.success(`Viewer account created for ${viewerName.trim()}`);
    } catch {
      setViewerError("Failed to create account. Please try again.");
    } finally {
      setViewerLoading(false);
    }
  };

  const handleDeleteViewer = (email: string, name: string) => {
    deleteAccount(email);
    setViewers(getViewerAccounts());
    toast.success(`Removed viewer account: ${name}`);
  };

  const newPwStrength = checkPasswordStrength(newPw);
  const strengthColors = [
    "bg-destructive",
    "bg-destructive",
    "bg-amber-400",
    "bg-amber-400",
    "bg-emerald-400",
  ];

  return (
    <div data-ocid="settings.security_section" className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-display font-semibold text-foreground text-xl">
          {t("settings.security")}
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          {t("settings.security_desc")}
        </p>
      </div>

      {/* Security Status Card */}
      <Card className="glass-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            {t("settings.security_status")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border/50">
              <div className="w-8 h-8 rounded-full bg-emerald-500/15 flex items-center justify-center">
                <Lock className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("settings.encryption")}
                </p>
                <Badge className="text-[11px] px-2 py-0 bg-emerald-500/15 text-emerald-400 border-emerald-500/30 border mt-0.5">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  {t("settings.encryption_active")}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border/50">
              <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center">
                <Clock className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("settings.session_timeout")}
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {sessionTimeout} {t("settings.minutes")}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Separator className="bg-border/50" />

      {/* Session Policy */}
      <Card className="glass-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">
            {t("settings.session_policy")}
          </CardTitle>
          <CardDescription>{t("settings.session_policy_desc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">
                {t("settings.session_timeout_label")}
              </Label>
              <Select value={sessionTimeout} onValueChange={setSessionTimeout}>
                <SelectTrigger data-ocid="settings.session_timeout_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 {t("settings.minutes")}</SelectItem>
                  <SelectItem value="30">30 {t("settings.minutes")}</SelectItem>
                  <SelectItem value="60">60 {t("settings.minutes")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end">
            <Button
              data-ocid="settings.save_policy_button"
              onClick={handleSavePolicy}
              className="transition-smooth"
            >
              {t("settings.save_policy")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Separator className="bg-border/50" />

      {/* Change Password */}
      <Card className="glass-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-primary" />
            {t("settings.change_password")}
          </CardTitle>
          <CardDescription>
            {t("settings.change_password_desc")}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">
              {t("settings.current_password")}
            </Label>
            <div className="relative">
              <Input
                data-ocid="settings.current_pw_input"
                type={showCurrentPw ? "text" : "password"}
                value={currentPw}
                onChange={(e) => setCurrentPw(e.target.value)}
                placeholder="••••••••"
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPw((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                aria-label={showCurrentPw ? "Hide" : "Show"}
              >
                {showCurrentPw ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-sm font-medium">
              {t("settings.new_password")}
            </Label>
            <div className="relative">
              <Input
                data-ocid="settings.new_pw_input"
                type={showNewPw ? "text" : "password"}
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                placeholder="••••••••"
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowNewPw((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                aria-label={showNewPw ? "Hide" : "Show"}
              >
                {showNewPw ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {newPw && (
              <div className="space-y-1">
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        i < newPwStrength.score
                          ? strengthColors[newPwStrength.score - 1]
                          : "bg-border"
                      }`}
                    />
                  ))}
                </div>
                {!newPwStrength.valid && (
                  <p className="text-xs text-muted-foreground">
                    {newPwStrength.errors[0]}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <Label className="text-sm font-medium">
              {t("settings.confirm_password")}
            </Label>
            <div className="relative">
              <Input
                data-ocid="settings.confirm_pw_input"
                type={showConfirmPw ? "text" : "password"}
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                placeholder="••••••••"
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPw((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                aria-label={showConfirmPw ? "Hide" : "Show"}
              >
                {showConfirmPw ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {pwError && (
            <p
              data-ocid="settings.pw_error"
              className="text-sm text-destructive flex items-center gap-1.5"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              {pwError}
            </p>
          )}
          <div className="flex justify-end">
            <Button
              data-ocid="settings.change_pw_button"
              onClick={handleChangePassword}
              disabled={pwLoading}
              className="transition-smooth"
            >
              {pwLoading ? "Updating…" : t("settings.update_password")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Separator className="bg-border/50" />

      {/* PIN Management */}
      <Card className="glass-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-secondary" />
            {t("settings.pin_management")}
          </CardTitle>
          <CardDescription>{t("settings.pin_management_desc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {pinMode === "none" ? (
            <div className="flex gap-3">
              <Button
                data-ocid="settings.set_pin_button"
                variant="outline"
                onClick={() => setPinMode("set")}
                className="transition-smooth"
              >
                {t("settings.set_pin")}
              </Button>
              <Button
                data-ocid="settings.update_pin_button"
                variant="outline"
                onClick={() => setPinMode("update")}
                className="transition-smooth"
              >
                {t("settings.update_pin")}
              </Button>
              <Button
                data-ocid="settings.disable_pin_button"
                variant="outline"
                className="text-destructive border-destructive/30 hover:bg-destructive/10 transition-smooth"
                onClick={() => toast.success(t("settings.pin_disabled"))}
              >
                {t("settings.disable_pin")}
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                {pinMode === "set"
                  ? t("settings.pin_enter_new")
                  : t("settings.pin_enter_update")}
              </p>
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">
                  {t("settings.pin_label")}
                </Label>
                <Input
                  data-ocid="settings.pin_input"
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="4–6 digit PIN"
                  className="w-40 tracking-widest text-center text-lg"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">
                  {t("settings.pin_confirm")}
                </Label>
                <Input
                  data-ocid="settings.confirm_pin_input"
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  value={confirmPin}
                  onChange={(e) =>
                    setConfirmPin(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Confirm PIN"
                  className="w-40 tracking-widest text-center text-lg"
                />
              </div>
              {pinError && (
                <p
                  data-ocid="settings.pin_error"
                  className="text-sm text-destructive flex items-center gap-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {pinError}
                </p>
              )}
              <div className="flex gap-2">
                <Button
                  data-ocid="settings.save_pin_button"
                  onClick={handleSetPin}
                  className="transition-smooth"
                >
                  {t("settings.save_pin")}
                </Button>
                <Button
                  data-ocid="settings.cancel_pin_button"
                  variant="ghost"
                  onClick={() => {
                    setPinMode("none");
                    setPin("");
                    setConfirmPin("");
                    setPinError("");
                  }}
                  className="transition-smooth"
                >
                  {t("common.cancel")}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Viewer Account Management (Admin Only) */}
      {isAdmin && (
        <>
          <Separator className="bg-border/50" />
          <Card className="glass-card border-border/60">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <UserPlus className="w-4 h-4 text-secondary" />
                    Viewer Accounts
                  </CardTitle>
                  <CardDescription>
                    Create and manage viewer (employee) login accounts.
                  </CardDescription>
                </div>
                <Button
                  data-ocid="settings.add_viewer_button"
                  size="sm"
                  onClick={() => {
                    setShowAddViewer((v) => !v);
                    setViewerError("");
                  }}
                  className="gap-1.5 transition-smooth"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add viewer
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Add viewer form */}
              {showAddViewer && (
                <div
                  className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-3"
                  data-ocid="settings.add_viewer_panel"
                >
                  <p className="text-sm font-medium text-foreground">
                    New viewer account
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Full name</Label>
                      <Input
                        data-ocid="settings.viewer_name_input"
                        value={viewerName}
                        onChange={(e) => setViewerName(e.target.value)}
                        placeholder="Employee name"
                        className="h-9 text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Email address</Label>
                      <Input
                        data-ocid="settings.viewer_email_input"
                        type="email"
                        value={viewerEmail}
                        onChange={(e) => setViewerEmail(e.target.value)}
                        placeholder="employee@company.com"
                        className="h-9 text-sm"
                      />
                    </div>
                  </div>
                  {departments.length > 0 && (
                    <div className="space-y-1.5">
                      <Label className="text-xs">
                        Department{" "}
                        <span className="text-muted-foreground">
                          (optional)
                        </span>
                      </Label>
                      <Select value={viewerDept} onValueChange={setViewerDept}>
                        <SelectTrigger
                          data-ocid="settings.viewer_dept_select"
                          className="h-9 text-sm"
                        >
                          <SelectValue placeholder="Assign to department…" />
                        </SelectTrigger>
                        <SelectContent className="glass-card border-border/60">
                          {departments.map((d) => (
                            <SelectItem key={String(d.id)} value={String(d.id)}>
                              {d.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <Label className="text-xs">Password</Label>
                    <div className="relative">
                      <Input
                        data-ocid="settings.viewer_pw_input"
                        type={viewerPwShow ? "text" : "password"}
                        value={viewerPw}
                        onChange={(e) => setViewerPw(e.target.value)}
                        placeholder="Strong password"
                        className="h-9 text-sm pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setViewerPwShow((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        aria-label={viewerPwShow ? "Hide" : "Show"}
                      >
                        {viewerPwShow ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                  {viewerError && (
                    <p
                      data-ocid="settings.viewer_error_state"
                      className="text-xs text-destructive flex items-center gap-1.5"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {viewerError}
                    </p>
                  )}
                  <div className="flex gap-2">
                    <Button
                      data-ocid="settings.create_viewer_button"
                      size="sm"
                      onClick={handleAddViewer}
                      disabled={viewerLoading}
                      className="transition-smooth"
                    >
                      {viewerLoading ? "Creating…" : "Create account"}
                    </Button>
                    <Button
                      data-ocid="settings.cancel_viewer_button"
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setShowAddViewer(false);
                        setViewerError("");
                        setViewerName("");
                        setViewerEmail("");
                        setViewerPw("");
                        setViewerDept("");
                      }}
                      className="transition-smooth"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {/* Viewer list */}
              {viewers.length === 0 ? (
                <div
                  data-ocid="settings.viewers_empty_state"
                  className="text-center py-8 text-muted-foreground text-sm"
                >
                  <UserPlus className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  No viewer accounts yet. Add one above.
                </div>
              ) : (
                <div className="space-y-2">
                  {viewers.map((v, i) => (
                    <div
                      key={v.id}
                      data-ocid={`settings.viewer_item.${i + 1}`}
                      className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-muted/30"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-secondary/15 flex items-center justify-center shrink-0">
                          <span className="text-secondary text-xs font-semibold">
                            {v.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {v.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {v.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 ml-2">
                        <Badge
                          variant="outline"
                          className="text-xs border-border/50 text-muted-foreground"
                        >
                          Viewer
                        </Badge>
                        <Button
                          data-ocid={`settings.delete_viewer_button.${i + 1}`}
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDeleteViewer(v.email, v.name)}
                          className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                          aria-label={`Remove ${v.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
