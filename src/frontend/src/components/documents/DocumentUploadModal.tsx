import { useUploadDocument } from "@/api/document-api";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type { DocumentCategory, Employee } from "@/types";
import { CloudUpload, FileText, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

const CATEGORIES: { value: DocumentCategory; label: string }[] = [
  { value: "contract", label: "Contract" },
  { value: "id_proof", label: "ID Proof" },
  { value: "certificate", label: "Certificate" },
  { value: "policy", label: "Policy" },
  { value: "offer_letter", label: "Offer Letter" },
  { value: "payslip", label: "Payslip" },
  { value: "other", label: "Other" },
];

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ALLOWED_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/jpg",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

interface DocumentUploadModalProps {
  open: boolean;
  onClose: () => void;
  employees: Employee[];
}

export function DocumentUploadModal({
  open,
  onClose,
  employees,
}: DocumentUploadModalProps) {
  const { t } = useTranslation();
  const uploadMutation = useUploadDocument();

  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [category, setCategory] = useState<DocumentCategory>("other");
  const [employeeId, setEmployeeId] = useState<string>("");
  const [description, setDescription] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((f: File) => {
    if (!ALLOWED_TYPES.includes(f.type)) {
      setFileError("Invalid file type. Allowed: PDF, Word, Excel, Images.");
      return;
    }
    if (f.size > MAX_FILE_SIZE) {
      setFileError("File exceeds 50MB limit.");
      return;
    }
    setFileError(null);
    setFile(f);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragging(false);
      const f = e.dataTransfer.files[0];
      if (f) handleFile(f);
    },
    [handleFile],
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || fileError) return;

    // Simulate upload progress
    let prog = 0;
    const interval = setInterval(() => {
      prog += 10;
      setProgress(prog);
      if (prog >= 90) clearInterval(interval);
    }, 150);

    try {
      await uploadMutation.mutateAsync({
        name: file.name.replace(/\.[^/.]+$/, ""),
        description: "",
        category,
        employeeId: employeeId || undefined,
        expiryDate: expiryDate || undefined,
        file,
      });

      clearInterval(interval);
      setProgress(100);
      setTimeout(() => {
        toast.success(
          t("documents.uploadSuccess") || "Document uploaded successfully",
        );
        handleClose();
      }, 400);
    } catch {
      clearInterval(interval);
      setProgress(0);
      toast.error(
        t("documents.uploadError") || "Upload failed. Please try again.",
      );
    }
  };

  const handleClose = () => {
    setFile(null);
    setFileError(null);
    setCategory("other");
    setEmployeeId("");
    setDescription("");
    setExpiryDate("");
    setProgress(0);
    onClose();
  };

  const isUploading = uploadMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent
        className="sm:max-w-lg glass-surface border-border/50"
        data-ocid="documents.upload.dialog"
      >
        <DialogHeader>
          <DialogTitle className="text-foreground font-display">
            {t("documents.uploadTitle") || "Upload Document"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Drop Zone */}
          <div
            data-ocid="documents.upload.dropzone"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={cn(
              "relative border-2 border-dashed rounded-xl p-6 text-center transition-smooth",
              dragging
                ? "border-primary bg-primary/5 scale-[1.01]"
                : "border-border/60 hover:border-primary/40 hover:bg-muted/30",
              file && "border-green-500/40 bg-green-500/5",
            )}
          >
            <input
              ref={fileInputRef}
              id="doc-file-input"
              type="file"
              accept={ALLOWED_TYPES.join(",")}
              onChange={handleFileInput}
              className="hidden"
              data-ocid="documents.upload.input"
            />
            {file ? (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/15 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-green-400" />
                  </div>
                  <div className="text-left min-w-0">
                    <p className="text-sm font-medium text-foreground truncate max-w-48">
                      {file.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 flex-shrink-0"
                  onClick={() => {
                    setFile(null);
                    setFileError(null);
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <label
                htmlFor="doc-file-input"
                className="block space-y-2 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                  <CloudUpload className="h-6 w-6 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">
                  {t("documents.dragDropHint") ||
                    "Drag & drop or click to browse"}
                </p>
                <p className="text-xs text-muted-foreground">
                  PDF, Word, Excel, Images · Max 50MB
                </p>
              </label>
            )}
          </div>

          {fileError && (
            <p
              className="text-xs text-destructive"
              data-ocid="documents.upload.field_error"
            >
              {fileError}
            </p>
          )}

          {/* Upload Progress */}
          {isUploading && progress > 0 && (
            <div
              className="space-y-1.5"
              data-ocid="documents.upload.loading_state"
            >
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Uploading…</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-1.5" />
            </div>
          )}

          {/* Category */}
          <div className="space-y-1.5">
            <Label htmlFor="category" className="text-sm">
              {t("documents.category") || "Category"} *
            </Label>
            <Select
              value={category}
              onValueChange={(v) => setCategory(v as DocumentCategory)}
            >
              <SelectTrigger
                id="category"
                data-ocid="documents.upload.category.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Assign to Employee */}
          <div className="space-y-1.5">
            <Label htmlFor="employee" className="text-sm">
              {t("documents.assignEmployee") || "Assign to Employee"}{" "}
              <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Select value={employeeId} onValueChange={setEmployeeId}>
              <SelectTrigger
                id="employee"
                data-ocid="documents.upload.employee.select"
              >
                <SelectValue placeholder="Company-wide document" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Company-wide</SelectItem>
                {employees.map((e) => (
                  <SelectItem key={e.id} value={e.id}>
                    {e.firstName} {e.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="description" className="text-sm">
              {t("documents.description") || "Description"}{" "}
              <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of this document…"
              rows={2}
              className="resize-none"
              data-ocid="documents.upload.description.textarea"
            />
          </div>

          {/* Expiry Date */}
          <div className="space-y-1.5">
            <Label htmlFor="expiry" className="text-sm">
              {t("documents.expiryDate") || "Expiry Date"}{" "}
              <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="expiry"
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              data-ocid="documents.upload.expiry.input"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              disabled={isUploading}
              data-ocid="documents.upload.cancel_button"
            >
              {t("common.cancel") || "Cancel"}
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={!file || !!fileError || isUploading}
              data-ocid="documents.upload.submit_button"
            >
              {isUploading
                ? t("documents.uploading") || "Uploading…"
                : t("documents.upload") || "Upload Document"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
