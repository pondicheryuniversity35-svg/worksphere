import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type { Document } from "@/types";
import {
  Calendar,
  Download,
  FileText,
  Image,
  Info,
  User,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { CATEGORY_CONFIG } from "./DocumentCard";

function isImageFile(fileName: string): boolean {
  return /\.(jpg|jpeg|png|gif|webp|svg|bmp|ico)$/i.test(fileName);
}

function isPdfFile(fileName: string): boolean {
  return /\.pdf$/i.test(fileName);
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface DocumentPreviewModalProps {
  doc: Document | null;
  employeeName?: string;
  open: boolean;
  onClose: () => void;
}

export function DocumentPreviewModal({
  doc,
  employeeName,
  open,
  onClose,
}: DocumentPreviewModalProps) {
  const { t } = useTranslation();

  if (!doc) return null;

  const category = CATEGORY_CONFIG[doc.category] ?? CATEGORY_CONFIG.other;
  const isImage = isImageFile(doc.fileName);
  const isPdf = isPdfFile(doc.fileName);

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = doc.fileUrl;
    a.download = doc.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success(t("documents.downloadStarted") || "Download started");
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="sm:max-w-3xl max-h-[90vh] flex flex-col glass-surface border-border/50 p-0 overflow-hidden"
        data-ocid="documents.preview.dialog"
      >
        {/* Header */}
        <DialogHeader className="flex flex-row items-start justify-between p-5 pb-3 border-b border-border/50 gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              {isImage ? (
                <Image className="h-5 w-5 text-primary" />
              ) : (
                <FileText className="h-5 w-5 text-primary" />
              )}
            </div>
            <div className="min-w-0">
              <DialogTitle className="text-base font-display font-semibold text-foreground truncate">
                {doc.title}
              </DialogTitle>
              <p className="text-xs text-muted-foreground mt-0.5 truncate">
                {doc.fileName} · {formatFileSize(doc.fileSize)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 h-8 text-xs"
              onClick={handleDownload}
              data-ocid="documents.preview.download_button"
            >
              <Download className="h-3.5 w-3.5" />
              {t("common.download") || "Download"}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={onClose}
              data-ocid="documents.preview.close_button"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Preview area */}
        <div className="flex-1 overflow-auto min-h-0">
          {isPdf ? (
            <iframe
              src={`${doc.fileUrl}#toolbar=1&navpanes=0`}
              title={doc.title}
              className="w-full h-full min-h-[420px] bg-muted/20"
              data-ocid="documents.preview.canvas_target"
            />
          ) : isImage ? (
            <div className="flex items-center justify-center p-6 bg-muted/10 min-h-[300px]">
              <img
                src={doc.fileUrl}
                alt={doc.title}
                className="max-w-full max-h-[500px] rounded-lg shadow-md object-contain"
                data-ocid="documents.preview.canvas_target"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-10 text-center gap-4 min-h-[240px]">
              <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {t("documents.previewUnavailable") || "Preview not available"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {t("documents.previewHint") ||
                    "Download the file to view its contents."}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={handleDownload}
                data-ocid="documents.preview.download_button"
              >
                <Download className="h-4 w-4" />
                {t("common.download") || "Download File"}
              </Button>
            </div>
          )}
        </div>

        {/* Metadata footer */}
        <div className="border-t border-border/50 p-4">
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5" />
              <Badge
                variant="outline"
                className={cn("text-xs border px-2 py-0", category.className)}
              >
                {category.label}
              </Badge>
            </div>
            <Separator orientation="vertical" className="h-4 self-center" />
            <div className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              <span>{employeeName ?? "Company-wide"}</span>
            </div>
            <Separator orientation="vertical" className="h-4 self-center" />
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                Uploaded {new Date(doc.createdAt).toLocaleDateString()}
              </span>
            </div>
            {doc.expiryDate && (
              <>
                <Separator orientation="vertical" className="h-4 self-center" />
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-amber-400" />
                  <span className="text-amber-400">
                    Expires {new Date(doc.expiryDate).toLocaleDateString()}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
