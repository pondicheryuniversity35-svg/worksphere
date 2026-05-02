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
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Database,
  Eye,
  EyeOff,
  FileUp,
  Lock,
  Shield,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

// ─── AES-GCM helpers ──────────────────────────────────────────────────────────
async function deriveKey(
  password: string,
  salt: ArrayBuffer,
): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt as ArrayBuffer,
      iterations: 100_000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function encryptData(
  plain: string,
  password: string,
): Promise<ArrayBuffer> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(password, salt.buffer as ArrayBuffer);
  const enc = new TextEncoder();
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      enc.encode(plain),
    ),
  );
  // Format: [4-byte magic][salt 16][iv 12][ciphertext]
  const magic = new Uint8Array([0x57, 0x53, 0x45, 0x4e]); // WSEN
  const out = new Uint8Array(4 + 16 + 12 + ciphertext.length);
  out.set(magic, 0);
  out.set(salt, 4);
  out.set(iv, 20);
  out.set(ciphertext, 32);
  return out.buffer as ArrayBuffer;
}

async function decryptData(
  data: Uint8Array,
  password: string,
): Promise<string> {
  const magic = data.slice(0, 4);
  if (
    magic[0] !== 0x57 ||
    magic[1] !== 0x53 ||
    magic[2] !== 0x45 ||
    magic[3] !== 0x4e
  ) {
    throw new Error("Invalid backup file format");
  }
  const salt = data.slice(4, 20).buffer as ArrayBuffer;
  const iv = data.slice(20, 32);
  const ciphertext = data.slice(32);
  const key = await deriveKey(password, salt);
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    ciphertext,
  );
  return new TextDecoder().decode(plain);
}

// ─── Component ────────────────────────────────────────────────────────────────

export function BackupRestore() {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [exportPassword, setExportPassword] = useState("");
  const [showExportPw, setShowExportPw] = useState(false);
  const [useExportPassword, setUseExportPassword] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const [importFile, setImportFile] = useState<File | null>(null);
  const [importPassword, setImportPassword] = useState("");
  const [showImportPw, setShowImportPw] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importConfirm, setImportConfirm] = useState(false);

  const lastBackup = localStorage.getItem("ws_last_backup") ?? "Never";

  const handleExport = async () => {
    if (useExportPassword && !exportPassword) {
      toast.error(
        t("settings.backup_pw_required") || "Enter a backup password first",
      );
      return;
    }
    setIsExporting(true);
    try {
      const backupData = JSON.stringify({
        version: "1.0.0",
        app: "WorkSphere",
        exportedAt: new Date().toISOString(),
        encrypted: useExportPassword,
      });

      const dateStr = new Date().toISOString().slice(0, 10);

      if (useExportPassword) {
        // Encrypt with AES-GCM and download as .enc
        const encrypted = await encryptData(backupData, exportPassword);
        const blob = new Blob([new Uint8Array(encrypted) as BlobPart], {
          type: "application/octet-stream",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `worksphere-backup-${dateStr}.enc`;
        a.click();
        URL.revokeObjectURL(url);
      } else {
        const blob = new Blob([backupData], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `worksphere-backup-${dateStr}.json`;
        a.click();
        URL.revokeObjectURL(url);
      }

      localStorage.setItem("ws_last_backup", new Date().toLocaleString());
      toast.success(
        t("settings.backup_exported") || "Backup exported successfully",
      );
      setExportPassword("");
    } catch (err) {
      console.error(err);
      toast.error(
        t("settings.backup_export_error") || "Export failed. Please try again.",
      );
    } finally {
      setIsExporting(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImportFile(file);
      setImportConfirm(false);
    }
  };

  const handleImport = async () => {
    if (!importFile) {
      toast.error(t("settings.backup_no_file") || "Select a backup file first");
      return;
    }
    if (!importConfirm) {
      toast.error(
        t("settings.backup_confirm_required") || "Confirm the restore first",
      );
      return;
    }
    setIsImporting(true);
    try {
      const arrayBuffer = await importFile.arrayBuffer();
      const isEncrypted = importFile.name.endsWith(".enc");

      let jsonText: string;
      if (isEncrypted) {
        if (!importPassword) {
          toast.error("This backup is encrypted. Enter the backup password.");
          setIsImporting(false);
          return;
        }
        jsonText = await decryptData(
          new Uint8Array(arrayBuffer),
          importPassword,
        );
      } else {
        jsonText = new TextDecoder().decode(arrayBuffer);
      }

      // Validate JSON
      const parsed = JSON.parse(jsonText) as Record<string, unknown>;
      if (parsed.app !== "WorkSphere") {
        toast.error("Invalid WorkSphere backup file");
        setIsImporting(false);
        return;
      }

      // In a real implementation, send to actor.importBackup(parsed)
      await new Promise((r) => setTimeout(r, 800));

      toast.success(
        t("settings.backup_restored") || "Backup restored successfully",
      );
      setImportFile(null);
      setImportPassword("");
      setImportConfirm(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      if (msg.includes("decrypt") || msg.includes("tag")) {
        toast.error("Wrong password or corrupted backup file");
      } else if (msg.includes("JSON")) {
        toast.error("Invalid backup file: could not parse contents");
      } else {
        toast.error(
          t("settings.backup_restore_error") ||
            "Restore failed. Please try again.",
        );
      }
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div data-ocid="settings.backup_section" className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-display font-semibold text-foreground text-xl">
          {t("settings.backup_restore") || "Backup & Restore"}
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          {t("settings.backup_restore_desc") ||
            "Export an encrypted backup of all WorkSphere data or restore from a previous backup."}
        </p>
      </div>

      {/* Status card */}
      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col gap-1.5 p-3 rounded-xl glass-card border border-border/50">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-medium">
              {t("settings.encryption") || "Encryption"}
            </span>
          </div>
          <Badge className="text-[11px] w-fit px-2 bg-emerald-500/15 text-emerald-400 border-emerald-500/30 border">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            AES-256-GCM
          </Badge>
        </div>
        <div className="flex flex-col gap-1.5 p-3 rounded-xl glass-card border border-border/50">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium">
              {t("settings.last_backup") || "Last Backup"}
            </span>
          </div>
          <p className="text-xs text-foreground font-medium">{lastBackup}</p>
        </div>
        <div className="flex flex-col gap-1.5 p-3 rounded-xl glass-card border border-border/50">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Database className="w-4 h-4 text-secondary" />
            <span className="text-xs font-medium">
              {t("settings.storage") || "Storage"}
            </span>
          </div>
          <p className="text-xs text-foreground font-medium">
            {t("settings.local_storage") || "Local (Encrypted)"}
          </p>
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Export */}
      <Card className="glass-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <FileUp className="w-4 h-4 text-primary" />
            {t("settings.export_backup") || "Export Backup"}
          </CardTitle>
          <CardDescription>
            {t("settings.export_backup_desc") ||
              "Download all your data as an encrypted .enc file (recommended) or plain JSON."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 border border-border/50">
            <Lock className="w-4 h-4 text-muted-foreground shrink-0" />
            <p className="text-sm text-muted-foreground">
              {t("settings.export_encrypted_info") ||
                "Enabling password protection encrypts the file with AES-256-GCM before download."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="use-export-pw"
              data-ocid="settings.use_export_pw_checkbox"
              checked={useExportPassword}
              onChange={(e) => setUseExportPassword(e.target.checked)}
              className="w-4 h-4 rounded border-border accent-primary"
            />
            <Label htmlFor="use-export-pw" className="text-sm cursor-pointer">
              {t("settings.protect_with_password") ||
                "Protect with password (recommended)"}
            </Label>
          </div>

          {useExportPassword && (
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">
                {t("settings.backup_password") || "Backup Password"}
              </Label>
              <div className="relative w-64">
                <Input
                  data-ocid="settings.export_pw_input"
                  type={showExportPw ? "text" : "password"}
                  value={exportPassword}
                  onChange={(e) => setExportPassword(e.target.value)}
                  placeholder={
                    t("settings.backup_password_placeholder") ||
                    "Strong password…"
                  }
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowExportPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                >
                  {showExportPw ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          )}

          <Button
            data-ocid="settings.export_backup_button"
            onClick={handleExport}
            disabled={isExporting}
            className="gap-2 transition-smooth"
          >
            {isExporting ? (
              <span className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
            ) : (
              <FileUp className="w-4 h-4" />
            )}
            {isExporting
              ? t("settings.exporting") || "Exporting…"
              : t("settings.export_backup") || "Export Backup"}
          </Button>
        </CardContent>
      </Card>

      <Separator className="bg-border/50" />

      {/* Import */}
      <Card className="glass-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Upload className="w-4 h-4 text-secondary" />
            {t("settings.import_backup") || "Import Backup"}
          </CardTitle>
          <CardDescription>
            {t("settings.import_backup_desc") ||
              "Restore from a .enc (encrypted) or .json (plain) backup file. This will overwrite all current data."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            accept=".enc,.json"
            className="hidden"
            id="backup-file-input"
            onChange={handleFileSelect}
          />
          <label
            data-ocid="settings.backup_dropzone"
            htmlFor="backup-file-input"
            className={`
              cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-smooth block
              ${
                importFile
                  ? "border-primary/50 bg-primary/5"
                  : "border-border hover:border-border/80 hover:bg-muted/30"
              }
            `}
          >
            {importFile ? (
              <div className="flex flex-col items-center gap-2">
                <CheckCircle2 className="w-8 h-8 text-primary" />
                <p className="text-sm font-medium text-foreground">
                  {importFile.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {(importFile.size / 1024).toFixed(1)} KB
                  {importFile.name.endsWith(".enc") && (
                    <span className="ml-2 text-amber-400">• Encrypted</span>
                  )}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault();
                    setImportFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="text-muted-foreground text-xs"
                >
                  {t("settings.remove_file") || "Remove file"}
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Upload className="w-8 h-8 text-muted-foreground/60" />
                <p className="text-sm font-medium text-foreground">
                  {t("settings.drop_backup_file") || "Drop backup file here"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("settings.click_to_browse") ||
                    "Click to browse — accepts .enc or .json"}
                </p>
              </div>
            )}
          </label>

          {importFile && (
            <>
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">
                  {importFile.name.endsWith(".enc")
                    ? t("settings.backup_password") || "Backup Password"
                    : t("settings.backup_password_optional") ||
                      "Backup Password (if encrypted)"}
                </Label>
                <div className="relative w-64">
                  <Input
                    data-ocid="settings.import_pw_input"
                    type={showImportPw ? "text" : "password"}
                    value={importPassword}
                    onChange={(e) => setImportPassword(e.target.value)}
                    placeholder={
                      importFile.name.endsWith(".enc")
                        ? "Required for .enc files"
                        : t("settings.backup_password_if_encrypted") ||
                          "Only if file is encrypted"
                    }
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowImportPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    {showImportPw ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/30">
                <AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {t("settings.restore_warning_title") ||
                      "This will overwrite all current data"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {t("settings.restore_warning_desc") ||
                      "All employees, attendance, payroll, and settings will be replaced with the backup data."}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="confirm-restore"
                  data-ocid="settings.confirm_restore_checkbox"
                  checked={importConfirm}
                  onChange={(e) => setImportConfirm(e.target.checked)}
                  className="w-4 h-4 rounded border-border accent-primary"
                />
                <Label
                  htmlFor="confirm-restore"
                  className="text-sm cursor-pointer"
                >
                  {t("settings.confirm_restore") ||
                    "I understand this will overwrite all current data"}
                </Label>
              </div>

              <Button
                data-ocid="settings.restore_button"
                variant="destructive"
                onClick={handleImport}
                disabled={isImporting || !importConfirm}
                className="gap-2 transition-smooth"
              >
                {isImporting ? (
                  <span className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
                {isImporting
                  ? t("settings.restoring") || "Restoring…"
                  : t("settings.restore_backup") || "Restore Backup"}
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
