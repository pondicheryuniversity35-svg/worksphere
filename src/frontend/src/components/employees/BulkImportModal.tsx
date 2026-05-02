import { useCreateEmployee } from "@/api/employee-api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type {
  Employee,
  EmploymentStatus,
  EmploymentType,
  Gender,
} from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

interface BulkImportModalProps {
  open: boolean;
  onClose: () => void;
  departments: string[];
}

interface ParsedRow {
  row: number;
  data: Partial<Employee>;
  errors: string[];
}

type RowImportStatus = "pending" | "importing" | "success" | "error";

interface RowProgress {
  row: number;
  name: string;
  status: RowImportStatus;
  errorMessage?: string;
}

const CSV_TEMPLATE_HEADERS =
  "firstName,lastName,email,phone,department,designation,employmentType,status,gender,dateOfBirth,joinDate,salary";
const CSV_TEMPLATE_EXAMPLE =
  "John,Doe,john.doe@company.com,+91 99999 00001,Engineering,Software Engineer,full_time,active,male,1990-01-15,2024-01-01,80000";

function downloadTemplate() {
  const csv = [CSV_TEMPLATE_HEADERS, CSV_TEMPLATE_EXAMPLE].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "employee_import_template.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function parseCSV(text: string): ParsedRow[] {
  const lines = text.trim().split("\n");
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const VALID_EMP_TYPES: EmploymentType[] = [
    "full_time",
    "part_time",
    "contract",
    "intern",
  ];
  const VALID_STATUSES: EmploymentStatus[] = [
    "active",
    "inactive",
    "on_leave",
    "terminated",
  ];
  const VALID_GENDERS: Gender[] = [
    "male",
    "female",
    "other",
    "prefer_not_to_say",
  ];

  return lines.slice(1).map((line, idx) => {
    const values = line.split(",").map((v) => v.trim());
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      obj[h] = values[i] ?? "";
    });
    const errors: string[] = [];

    if (!obj.firstname) errors.push("First name required");
    if (!obj.lastname) errors.push("Last name required");
    if (!obj.email || !obj.email.includes("@"))
      errors.push("Valid email required");
    if (
      obj.employmenttype &&
      !VALID_EMP_TYPES.includes(obj.employmenttype as EmploymentType)
    )
      errors.push(`Invalid employment type: ${obj.employmenttype}`);
    if (obj.status && !VALID_STATUSES.includes(obj.status as EmploymentStatus))
      errors.push(`Invalid status: ${obj.status}`);
    if (obj.gender && !VALID_GENDERS.includes(obj.gender as Gender))
      errors.push(`Invalid gender: ${obj.gender}`);
    if (obj.salary && Number.isNaN(Number(obj.salary)))
      errors.push("Salary must be a number");

    return {
      row: idx + 2,
      data: {
        id: `import-${idx}`,
        firstName: obj.firstname,
        lastName: obj.lastname,
        email: obj.email,
        phone: obj.phone,
        department: obj.department,
        designation: obj.designation,
        employmentType: (obj.employmenttype as EmploymentType) || "full_time",
        status: (obj.status as EmploymentStatus) || "active",
        gender: (obj.gender as Gender) || "prefer_not_to_say",
        dateOfBirth: obj.dateofbirth,
        joinDate: obj.joindate,
        salary: Number(obj.salary) || 0,
        skills: [],
        employeeId: `EMP${String(Date.now()).slice(-5)}${idx}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Employee,
      errors,
    };
  });
}

const STATUS_ICON: Record<RowImportStatus, React.ReactNode> = {
  pending: <Clock className="h-4 w-4 text-muted-foreground" />,
  importing: <Loader2 className="h-4 w-4 text-primary animate-spin" />,
  success: <CheckCircle2 className="h-4 w-4 text-emerald-400" />,
  error: <AlertCircle className="h-4 w-4 text-destructive" />,
};

const STATUS_LABEL: Record<
  RowImportStatus,
  { text: string; className: string }
> = {
  pending: { text: "Pending", className: "text-muted-foreground" },
  importing: { text: "Importing…", className: "text-primary" },
  success: { text: "Imported", className: "text-emerald-400" },
  error: { text: "Failed", className: "text-destructive" },
};

export function BulkImportModal({
  open,
  onClose,
  departments: _departments,
}: BulkImportModalProps) {
  const { t } = useTranslation();
  const fileRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [rows, setRows] = useState<ParsedRow[] | null>(null);
  const [fileName, setFileName] = useState("");
  const [progress, setProgress] = useState<RowProgress[] | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [summary, setSummary] = useState<{
    imported: number;
    failed: number;
  } | null>(null);
  const createEmployee = useCreateEmployee();
  const queryClient = useQueryClient();

  function processFile(file: File) {
    if (!file.name.endsWith(".csv")) {
      toast.error("Please upload a CSV file");
      return;
    }
    setFileName(file.name);
    setProgress(null);
    setSummary(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const parsed = parseCSV(text);
      setRows(parsed);
    };
    reader.readAsText(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }

  async function handleConfirmImport() {
    if (!rows) return;
    const valid = rows.filter((r) => r.errors.length === 0);
    if (valid.length === 0) return;

    // Initialize progress table for all rows
    const initialProgress: RowProgress[] = rows.map((r) => ({
      row: r.row,
      name: `${r.data.firstName ?? ""} ${r.data.lastName ?? ""}`.trim(),
      status: r.errors.length > 0 ? "error" : "pending",
      errorMessage: r.errors.length > 0 ? r.errors.join("; ") : undefined,
    }));
    setProgress(initialProgress);
    setIsImporting(true);

    let imported = 0;
    let failed = 0;

    for (const row of valid) {
      const rowIdx = rows.indexOf(row);

      // Mark as importing
      setProgress((prev) =>
        prev
          ? prev.map((p, i) =>
              i === rowIdx ? { ...p, status: "importing" } : p,
            )
          : prev,
      );

      try {
        await createEmployee.mutateAsync(row.data);
        imported++;
        setProgress((prev) =>
          prev
            ? prev.map((p, i) =>
                i === rowIdx ? { ...p, status: "success" } : p,
              )
            : prev,
        );
      } catch (err) {
        failed++;
        const errMsg = err instanceof Error ? err.message : "Import failed";
        setProgress((prev) =>
          prev
            ? prev.map((p, i) =>
                i === rowIdx
                  ? { ...p, status: "error", errorMessage: errMsg }
                  : p,
              )
            : prev,
        );
      }
    }

    setIsImporting(false);
    setSummary({ imported, failed });
    queryClient.invalidateQueries({ queryKey: ["employees"] });
    queryClient.invalidateQueries({ queryKey: ["departments"] });

    if (imported > 0) {
      toast.success(
        `${imported} employee${imported !== 1 ? "s" : ""} imported successfully`,
      );
    }
    if (failed > 0) {
      toast.error(`${failed} row${failed !== 1 ? "s" : ""} failed to import`);
    }
  }

  function handleReset() {
    setRows(null);
    setFileName("");
    setProgress(null);
    setSummary(null);
    setIsImporting(false);
  }

  const validCount = rows?.filter((r) => r.errors.length === 0).length ?? 0;
  const errorCount = rows?.filter((r) => r.errors.length > 0).length ?? 0;

  // Show progress table if importing or done
  const showProgress = progress !== null;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && !isImporting && onClose()}>
      <DialogContent
        className="max-w-3xl max-h-[90vh] flex flex-col"
        data-ocid="employees.import_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-primary" />
            {t("employees.bulkImport") || "Bulk Import Employees"}
          </DialogTitle>
        </DialogHeader>

        {/* Template download */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50">
          <div>
            <p className="text-sm font-medium text-foreground">
              Need a template?
            </p>
            <p className="text-xs text-muted-foreground">
              Download and fill in the CSV template
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={downloadTemplate}
            className="gap-2"
            data-ocid="employees.import.download_template"
          >
            <Download className="h-4 w-4" />
            Download Template
          </Button>
        </div>

        {/* Upload zone — only if no rows loaded yet */}
        {!rows && !showProgress && (
          <div
            className={cn(
              "flex flex-col items-center justify-center gap-4 p-10 rounded-xl border-2 border-dashed transition-colors cursor-pointer",
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/40 hover:bg-muted/20",
            )}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
            data-ocid="employees.import.dropzone"
          >
            <div className="p-4 rounded-2xl bg-muted/50">
              <Upload className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                Drop your CSV file here
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                or click to browse
              </p>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={handleFileChange}
              data-ocid="employees.import.upload_button"
            />
          </div>
        )}

        {/* Preview/Progress Table */}
        {(rows || showProgress) && (
          <>
            {/* Stats row */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileSpreadsheet className="h-4 w-4" />
                <span className="font-medium text-foreground truncate max-w-[200px]">
                  {fileName}
                </span>
              </div>
              {!showProgress && (
                <>
                  <Badge
                    variant="outline"
                    className="bg-emerald-500/15 text-emerald-400 border-emerald-500/20 gap-1"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {validCount} valid
                  </Badge>
                  {errorCount > 0 && (
                    <Badge
                      variant="outline"
                      className="bg-destructive/15 text-destructive border-destructive/20 gap-1"
                    >
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errorCount} errors
                    </Badge>
                  )}
                </>
              )}
              {summary && (
                <>
                  <Badge
                    variant="outline"
                    className="bg-emerald-500/15 text-emerald-400 border-emerald-500/20 gap-1"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {summary.imported} imported
                  </Badge>
                  {summary.failed > 0 && (
                    <Badge
                      variant="outline"
                      className="bg-destructive/15 text-destructive border-destructive/20 gap-1"
                    >
                      <AlertCircle className="h-3.5 w-3.5" />
                      {summary.failed} failed
                    </Badge>
                  )}
                </>
              )}
              {!isImporting && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleReset}
                  className="ml-auto gap-1"
                  data-ocid="employees.import.reset_button"
                >
                  <X className="h-3.5 w-3.5" />
                  Reset
                </Button>
              )}
            </div>

            {/* Progress/Preview Table */}
            <div className="flex-1 overflow-auto scrollbar-thin rounded-xl border border-border/50">
              <table className="w-full min-w-[640px] text-sm">
                <thead className="sticky top-0 bg-card border-b border-border/50">
                  <tr>
                    {["Row", "Name", "Email", "Department", "Join Date"].map(
                      (h) => (
                        <th
                          key={h}
                          className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground"
                        >
                          {h}
                        </th>
                      ),
                    )}
                    <th className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground">
                      {showProgress ? "Import Status" : "Validation"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {showProgress
                    ? progress!.map((p) => (
                        <tr
                          key={`prog-${p.row}`}
                          className={cn(
                            "transition-colors",
                            p.status === "success"
                              ? "bg-emerald-500/5"
                              : p.status === "error"
                                ? "bg-destructive/5"
                                : p.status === "importing"
                                  ? "bg-primary/5"
                                  : "",
                          )}
                          data-ocid={`employees.import.progress_row.${p.row}`}
                        >
                          <td className="px-3 py-2 text-xs text-muted-foreground">
                            {p.row}
                          </td>
                          <td className="px-3 py-2 font-medium">{p.name}</td>
                          <td className="px-3 py-2 text-muted-foreground">—</td>
                          <td className="px-3 py-2 text-muted-foreground">—</td>
                          <td className="px-3 py-2 text-muted-foreground">—</td>
                          <td className="px-3 py-2">
                            <div className="flex items-center gap-2">
                              {STATUS_ICON[p.status]}
                              <span
                                className={cn(
                                  "text-xs font-medium",
                                  STATUS_LABEL[p.status].className,
                                )}
                              >
                                {STATUS_LABEL[p.status].text}
                              </span>
                              {p.status === "error" && p.errorMessage && (
                                <span
                                  className="text-xs text-destructive truncate max-w-[180px]"
                                  title={p.errorMessage}
                                >
                                  — {p.errorMessage}
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    : rows!.map((row) => (
                        <tr
                          key={`row-${row.row}`}
                          className={cn(
                            row.errors.length > 0
                              ? "bg-destructive/5"
                              : "hover:bg-muted/20",
                          )}
                          data-ocid={`employees.import.preview_row.${row.row}`}
                        >
                          <td className="px-3 py-2 text-xs text-muted-foreground">
                            {row.row}
                          </td>
                          <td className="px-3 py-2">
                            {row.data.firstName} {row.data.lastName}
                          </td>
                          <td className="px-3 py-2 text-muted-foreground truncate max-w-[150px]">
                            {row.data.email}
                          </td>
                          <td className="px-3 py-2 text-muted-foreground">
                            {row.data.department || "—"}
                          </td>
                          <td className="px-3 py-2 text-muted-foreground">
                            {row.data.joinDate || "—"}
                          </td>
                          <td className="px-3 py-2">
                            {row.errors.length === 0 ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                            ) : (
                              <div className="flex items-start gap-1.5">
                                <AlertCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                                <div className="text-xs text-destructive space-y-0.5">
                                  {row.errors.map((err) => (
                                    <div key={err}>{err}</div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isImporting}
            data-ocid="employees.import.cancel_button"
          >
            {summary ? "Close" : "Cancel"}
          </Button>
          {!summary && (
            <Button
              onClick={handleConfirmImport}
              disabled={!rows || validCount === 0 || isImporting}
              data-ocid="employees.import.confirm_button"
            >
              {isImporting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Importing…
                </span>
              ) : (
                `Import ${validCount} Employee${validCount !== 1 ? "s" : ""}`
              )}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
