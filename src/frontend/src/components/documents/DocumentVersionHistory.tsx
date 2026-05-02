import { useDocumentVersions } from "@/api/document-api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "@/hooks/use-translation";
import type { Document } from "@/types";
import { Clock, Download, FileText, GitBranch, User } from "lucide-react";
import { toast } from "sonner";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface DocumentVersionHistoryProps {
  doc: Document | null;
  open: boolean;
  onClose: () => void;
}

export function DocumentVersionHistory({
  doc,
  open,
  onClose,
}: DocumentVersionHistoryProps) {
  const { t } = useTranslation();
  const { data: versions = [], isLoading } = useDocumentVersions(doc?.id ?? "");

  if (!doc) return null;

  const handleDownloadVersion = (versionLabel: string) => {
    // Trigger download using the current file URL since versions share the same asset
    const a = document.createElement("a");
    a.href = doc.fileUrl;
    a.download = doc.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success(`Downloading ${doc.fileName} (${versionLabel})`);
  };

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:w-[420px] glass-surface border-l border-border/50 flex flex-col"
        data-ocid="documents.version.sheet"
      >
        <SheetHeader className="pb-4 border-b border-border/50">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <GitBranch className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <SheetTitle className="text-sm font-display font-semibold text-foreground leading-snug">
                {t("documents.versionHistory") || "Version History"}
              </SheetTitle>
              <p className="text-xs text-muted-foreground mt-0.5 truncate">
                {doc.title}
              </p>
            </div>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto scrollbar-thin py-4 space-y-3">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton has no stable key
              <Skeleton key={i} className="h-24 w-full rounded-xl" />
            ))
          ) : versions.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 py-16 text-center">
              <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center">
                <GitBranch className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">
                {t("documents.noVersions") || "No version history available"}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("documents.noVersionsHint") ||
                  "Versions are tracked each time a document is replaced."}
              </p>
            </div>
          ) : (
            versions.map((version, idx) => {
              // biome-ignore lint/suspicious/noArrayIndexKey: versions have no client-side stable id
              const versionKey = `v-${idx}`;
              const isCurrent = idx === 0;
              const label = isCurrent ? "Current" : `v${versions.length - idx}`;
              const uploadedAt =
                "uploadedAt" in version
                  ? String(
                      (version as unknown as Record<string, unknown>)
                        .uploadedAt,
                    )
                  : null;
              const dateStr = uploadedAt
                ? new Date(
                    Number(uploadedAt) > 1e12
                      ? Number(uploadedAt) / 1_000_000
                      : Number(uploadedAt),
                  ).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })
                : doc.createdAt.slice(0, 10);
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              void uploadedAt;

              return (
                <div
                  key={versionKey}
                  data-ocid={`documents.version.item.${idx + 1}`}
                  className={`glass-card rounded-xl p-4 space-y-3 transition-smooth ${
                    isCurrent ? "border-primary/30" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-muted/60 flex items-center justify-center">
                        <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {label}
                      </span>
                    </div>
                    {isCurrent && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-primary/15 text-primary border-primary/20"
                      >
                        Current
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-1.5 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <User className="h-3 w-3" />
                      <span>Uploaded by admin</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      <span>{dateStr}</span>
                    </div>
                    {doc.fileSize > 0 && (
                      <div className="flex items-center gap-1.5">
                        <FileText className="h-3 w-3" />
                        <span>{formatFileSize(doc.fileSize)}</span>
                      </div>
                    )}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full h-7 text-xs gap-1.5"
                    onClick={() => handleDownloadVersion(label)}
                    data-ocid={`documents.version.item.${idx + 1}.download_button`}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download {label}
                  </Button>
                </div>
              );
            })
          )}
        </div>

        <div className="pt-4 border-t border-border/50">
          <p className="text-xs text-muted-foreground text-center">
            {versions.length} version{versions.length !== 1 ? "s" : ""} ·{" "}
            {t("documents.versionNote") ||
              "Contact admin to restore a previous version"}
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
