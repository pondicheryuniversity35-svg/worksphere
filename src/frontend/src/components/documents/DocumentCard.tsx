import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { Document, DocumentCategory } from "@/types";
import {
  AlertTriangle,
  Clock,
  Download,
  Eye,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  FileX2,
  History,
  Image,
  MoreVertical,
  Trash2,
  User,
} from "lucide-react";

// ─── Category Config ──────────────────────────────────────────────────────────

export const CATEGORY_CONFIG: Record<
  DocumentCategory,
  { label: string; className: string }
> = {
  contract: {
    label: "Contract",
    className: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  },
  id_proof: {
    label: "ID Proof",
    className: "bg-teal-500/15 text-teal-400 border-teal-500/20",
  },
  certificate: {
    label: "Certificate",
    className: "bg-green-500/15 text-green-400 border-green-500/20",
  },
  policy: {
    label: "Policy",
    className: "bg-purple-500/15 text-purple-400 border-purple-500/20",
  },
  offer_letter: {
    label: "Offer Letter",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  },
  payslip: {
    label: "Payslip",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  },
  other: {
    label: "Other",
    className: "bg-muted text-muted-foreground border-border",
  },
};

const FILE_ICONS: Record<string, React.ElementType> = {
  pdf: FileText,
  doc: FileText,
  docx: FileText,
  xls: FileSpreadsheet,
  xlsx: FileSpreadsheet,
  csv: FileSpreadsheet,
  jpg: Image,
  jpeg: Image,
  png: Image,
  gif: Image,
  webp: Image,
  default: FileCheck2,
};

function getFileIcon(fileName: string): React.ElementType {
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "default";
  return FILE_ICONS[ext] ?? FILE_ICONS.default;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getDaysUntilExpiry(expiryDate: string): number {
  const expiry = new Date(expiryDate);
  const now = new Date();
  return Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

// ─── Component ────────────────────────────────────────────────────────────────

interface DocumentCardProps {
  doc: Document;
  employeeName?: string;
  isAdmin: boolean;
  index: number;
  onPreview: (doc: Document) => void;
  onDownload: (doc: Document) => void;
  onDelete: (doc: Document) => void;
  onVersionHistory: (doc: Document) => void;
}

export function DocumentCard({
  doc,
  employeeName,
  isAdmin,
  index,
  onPreview,
  onDownload,
  onDelete,
  onVersionHistory,
}: DocumentCardProps) {
  const FileIcon = getFileIcon(doc.fileName);
  const category = CATEGORY_CONFIG[doc.category] ?? CATEGORY_CONFIG.other;
  const daysUntilExpiry = doc.expiryDate
    ? getDaysUntilExpiry(doc.expiryDate)
    : null;
  const isExpiringSoon = daysUntilExpiry !== null && daysUntilExpiry <= 30;
  const isExpired = daysUntilExpiry !== null && daysUntilExpiry < 0;

  const expiryLabel = isExpired
    ? "Expired"
    : daysUntilExpiry === 0
      ? "Expires today"
      : daysUntilExpiry === 1
        ? "Expires tomorrow"
        : daysUntilExpiry !== null
          ? `${daysUntilExpiry}d left`
          : null;

  return (
    <article
      data-ocid={`documents.item.${index}`}
      className={cn(
        "glass-card rounded-xl p-4 flex flex-col gap-3 transition-smooth",
        isExpiringSoon && !isExpired && "border-amber-500/30",
        isExpired && "border-destructive/30 opacity-75",
      )}
    >
      {/* Header: icon + title + actions */}
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-primary/10">
          <FileIcon className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm text-foreground truncate leading-snug">
            {doc.title}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5 truncate">
            {doc.fileName}
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 flex-shrink-0"
              data-ocid={`documents.item.${index}.open_modal_button`}
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem
              onClick={() => onPreview(doc)}
              data-ocid={`documents.item.${index}.preview_button`}
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onVersionHistory(doc)}
              data-ocid={`documents.item.${index}.history_button`}
            >
              <History className="h-4 w-4 mr-2" />
              Version History
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDownload(doc)}
              data-ocid={`documents.item.${index}.download_button`}
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </DropdownMenuItem>
            {isAdmin && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => onDelete(doc)}
                  className="text-destructive focus:text-destructive"
                  data-ocid={`documents.item.${index}.delete_button`}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Category badge */}
      <div className="flex items-center gap-2 flex-wrap">
        <Badge
          variant="outline"
          className={cn(
            "text-xs px-2 py-0.5 font-medium border",
            category.className,
          )}
        >
          {category.label}
        </Badge>
        {isExpiringSoon && !isExpired && (
          <Badge
            variant="outline"
            className="text-xs px-2 py-0.5 font-medium border bg-amber-500/15 text-amber-400 border-amber-500/20 gap-1"
          >
            <AlertTriangle className="h-3 w-3" />
            {expiryLabel}
          </Badge>
        )}
        {isExpired && (
          <Badge
            variant="outline"
            className="text-xs px-2 py-0.5 font-medium border bg-destructive/15 text-destructive border-destructive/20 gap-1"
          >
            <FileX2 className="h-3 w-3" />
            Expired
          </Badge>
        )}
      </div>

      {/* Meta row */}
      <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
        <div className="flex items-center gap-1 min-w-0">
          <User className="h-3 w-3 flex-shrink-0" />
          <span className="truncate">{employeeName ?? "Company-wide"}</span>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0 ml-2">
          <span>{formatFileSize(doc.fileSize)}</span>
          <span>·</span>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2 pt-1 border-t border-border/50">
        <Button
          variant="ghost"
          size="sm"
          className="flex-1 h-7 text-xs gap-1.5"
          onClick={() => onPreview(doc)}
          data-ocid={`documents.item.${index}.preview_button`}
        >
          <Eye className="h-3.5 w-3.5" />
          Preview
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="flex-1 h-7 text-xs gap-1.5"
          onClick={() => onVersionHistory(doc)}
          data-ocid={`documents.item.${index}.version_button`}
        >
          <History className="h-3.5 w-3.5" />
          History
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="flex-1 h-7 text-xs gap-1.5"
          onClick={() => onDownload(doc)}
          data-ocid={`documents.item.${index}.download_button`}
        >
          <Download className="h-3.5 w-3.5" />
          Download
        </Button>
      </div>
    </article>
  );
}
