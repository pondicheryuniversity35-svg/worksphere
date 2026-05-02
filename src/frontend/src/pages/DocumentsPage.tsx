import { useDeleteDocument, useDocuments } from "@/api/document-api";
import { useEmployees } from "@/api/employee-api";
import { DocumentCard } from "@/components/documents/DocumentCard";
import { DocumentPreviewModal } from "@/components/documents/DocumentPreviewModal";
import { DocumentUploadModal } from "@/components/documents/DocumentUploadModal";
import { DocumentVersionHistory } from "@/components/documents/DocumentVersionHistory";
import { ExpiryAlertPanel } from "@/components/documents/ExpiryAlertPanel";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "@/hooks/use-translation";
import { useIsAdmin } from "@/store/auth-store";
import type { Document, DocumentCategory } from "@/types";
import { AlertTriangle, FolderOpen, Search, Upload } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

type TabValue = "all" | "employee" | "company" | "expiring";

function getDaysUntilExpiry(expiryDate: string): number {
  const expiry = new Date(expiryDate);
  const now = new Date();
  return Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

const CATEGORY_OPTIONS: { value: DocumentCategory | "all"; label: string }[] = [
  { value: "all", label: "All Categories" },
  { value: "contract", label: "Contract" },
  { value: "id_proof", label: "ID Proof" },
  { value: "certificate", label: "Certificate" },
  { value: "policy", label: "Policy" },
  { value: "offer_letter", label: "Offer Letter" },
  { value: "payslip", label: "Payslip" },
  { value: "other", label: "Other" },
];

export function DocumentsPage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();

  const { data: documents = [], isLoading: docsLoading } = useDocuments();
  const { data: employeeData, isLoading: empsLoading } = useEmployees();
  const employees = employeeData?.data ?? [];
  const deleteMutation = useDeleteDocument();

  const [activeTab, setActiveTab] = useState<TabValue>("all");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<
    DocumentCategory | "all"
  >("all");
  const [employeeFilter, setEmployeeFilter] = useState<string>("all");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<Document | null>(null);
  const [versionDoc, setVersionDoc] = useState<Document | null>(null);
  const [expiryPanelOpen, setExpiryPanelOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Document | null>(null);

  const expiringCount = useMemo(
    () =>
      documents.filter(
        (d) => d.expiryDate && getDaysUntilExpiry(d.expiryDate) <= 30,
      ).length,
    [documents],
  );

  const filteredDocuments = useMemo(() => {
    let data = [...documents];

    // Tab filter
    if (activeTab === "employee") data = data.filter((d) => !!d.employeeId);
    if (activeTab === "company") data = data.filter((d) => !d.employeeId);
    if (activeTab === "expiring")
      data = data.filter(
        (d) => d.expiryDate && getDaysUntilExpiry(d.expiryDate) <= 30,
      );

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter((d) => {
        const empName = employees
          .find((e) => e.id === d.employeeId)
          ?.firstName.toLowerCase();
        return (
          d.title.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          empName?.includes(q)
        );
      });
    }

    // Category
    if (categoryFilter !== "all") {
      data = data.filter((d) => d.category === categoryFilter);
    }

    // Employee
    if (employeeFilter !== "all") {
      data = data.filter((d) => d.employeeId === employeeFilter);
    }

    return data;
  }, [documents, activeTab, search, categoryFilter, employeeFilter, employees]);

  const getEmployeeName = (empId?: string): string | undefined => {
    if (!empId) return undefined;
    const emp = employees.find((e) => e.id === empId);
    return emp ? `${emp.firstName} ${emp.lastName}` : undefined;
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteMutation.mutateAsync(deleteTarget.id);
      toast.success(t("documents.deleteSuccess") || "Document deleted");
    } catch {
      toast.error(t("documents.deleteError") || "Failed to delete document");
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleDownload = (doc: Document) => {
    const a = document.createElement("a");
    a.href = doc.fileUrl;
    a.download = doc.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success(t("documents.downloadStarted") || "Download started");
  };

  const isLoading = docsLoading || empsLoading;

  return (
    <div className="flex flex-col gap-6 p-6" data-ocid="documents.page">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/15 flex items-center justify-center">
            <FolderOpen className="h-5 w-5 text-rose-400" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-foreground">
              {t("documents.title") || "Documents"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {documents.length} document{documents.length !== 1 ? "s" : ""} ·{" "}
              {t("documents.subtitle") || "Manage files and records"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {expiringCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-amber-500/30 text-amber-400 hover:bg-amber-500/10"
              onClick={() => setExpiryPanelOpen(true)}
              data-ocid="documents.expiry.open_modal_button"
            >
              <AlertTriangle className="h-4 w-4" />
              {expiringCount} Expiring
            </Button>
          )}
          {isAdmin && (
            <Button
              size="sm"
              className="gap-2"
              onClick={() => setUploadOpen(true)}
              data-ocid="documents.upload.open_modal_button"
            >
              <Upload className="h-4 w-4" />
              {t("documents.upload") || "Upload Document"}
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as TabValue)}
      >
        <TabsList className="glass-card border border-border/50 h-9 p-1">
          <TabsTrigger
            value="all"
            className="text-xs h-7 px-3"
            data-ocid="documents.tab.all"
          >
            {t("documents.tabs.all") || "All Documents"}
            <Badge
              variant="secondary"
              className="ml-1.5 text-xs px-1.5 py-0 h-4"
            >
              {documents.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger
            value="employee"
            className="text-xs h-7 px-3"
            data-ocid="documents.tab.employee"
          >
            {t("documents.tabs.employee") || "Employee Docs"}
          </TabsTrigger>
          <TabsTrigger
            value="company"
            className="text-xs h-7 px-3"
            data-ocid="documents.tab.company"
          >
            {t("documents.tabs.company") || "Company Docs"}
          </TabsTrigger>
          <TabsTrigger
            value="expiring"
            className="text-xs h-7 px-3"
            data-ocid="documents.tab.expiring"
          >
            {t("documents.tabs.expiring") || "Expiring Soon"}
            {expiringCount > 0 && (
              <Badge
                variant="outline"
                className="ml-1.5 text-xs px-1.5 py-0 h-4 bg-amber-500/15 text-amber-400 border-amber-500/20"
              >
                {expiringCount}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder={t("documents.search") || "Search documents…"}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 bg-muted/30 border-border/60 text-sm"
            data-ocid="documents.search_input"
          />
        </div>
        <Select
          value={categoryFilter}
          onValueChange={(v) =>
            setCategoryFilter(v as DocumentCategory | "all")
          }
        >
          <SelectTrigger
            className="w-[160px] h-9 text-sm"
            data-ocid="documents.filter.category.select"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CATEGORY_OPTIONS.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={employeeFilter} onValueChange={setEmployeeFilter}>
          <SelectTrigger
            className="w-[180px] h-9 text-sm"
            data-ocid="documents.filter.employee.select"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Employees</SelectItem>
            {employees.map((e) => (
              <SelectItem key={e.id} value={e.id}>
                {e.firstName} {e.lastName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Content */}
      {isLoading ? (
        <LoadingSkeleton
          variant="card"
          rows={6}
          data-ocid="documents.loading_state"
        />
      ) : filteredDocuments.length === 0 ? (
        <EmptyState
          variant={
            search || categoryFilter !== "all" || employeeFilter !== "all"
              ? "search"
              : "documents"
          }
          onAction={isAdmin ? () => setUploadOpen(true) : undefined}
          actionLabel={
            isAdmin ? t("documents.upload") || "Upload Document" : undefined
          }
          data-ocid="documents.empty_state"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredDocuments.map((doc, idx) => (
            <DocumentCard
              key={doc.id}
              doc={doc}
              employeeName={getEmployeeName(doc.employeeId)}
              isAdmin={!!isAdmin}
              index={idx + 1}
              onPreview={setPreviewDoc}
              onDownload={handleDownload}
              onDelete={setDeleteTarget}
              onVersionHistory={setVersionDoc}
            />
          ))}
        </div>
      )}

      {/* Modals & Panels */}
      {isAdmin && (
        <DocumentUploadModal
          open={uploadOpen}
          onClose={() => setUploadOpen(false)}
          employees={employees}
        />
      )}

      <DocumentPreviewModal
        doc={previewDoc}
        employeeName={getEmployeeName(previewDoc?.employeeId)}
        open={!!previewDoc}
        onClose={() => setPreviewDoc(null)}
      />

      <DocumentVersionHistory
        doc={versionDoc}
        open={!!versionDoc}
        onClose={() => setVersionDoc(null)}
      />

      <ExpiryAlertPanel
        open={expiryPanelOpen}
        onClose={() => setExpiryPanelOpen(false)}
        documents={documents}
        employees={employees}
        onViewDocument={setPreviewDoc}
      />

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
      >
        <AlertDialogContent
          className="glass-surface border-border/50"
          data-ocid="documents.delete.dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("documents.deleteTitle") || "Delete Document"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("documents.deleteConfirm") ||
                "Are you sure you want to delete"}{" "}
              <strong className="text-foreground">
                "{deleteTarget?.title}"
              </strong>
              ?{" "}
              {t("documents.deleteWarning") || "This action cannot be undone."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="documents.delete.cancel_button">
              {t("common.cancel") || "Cancel"}
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleDelete}
              data-ocid="documents.delete.confirm_button"
            >
              {deleteMutation.isPending
                ? t("common.deleting") || "Deleting…"
                : t("common.delete") || "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
