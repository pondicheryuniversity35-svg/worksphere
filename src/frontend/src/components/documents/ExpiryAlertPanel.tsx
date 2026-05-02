import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import type { Document, Employee } from "@/types";
import { AlertTriangle, Calendar, Clock, FileText } from "lucide-react";

function getDaysUntilExpiry(expiryDate: string): number {
  const expiry = new Date(expiryDate);
  const now = new Date();
  return Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function urgencyConfig(days: number): {
  label: string;
  badgeClass: string;
  barWidth: string;
} {
  if (days < 0)
    return {
      label: "Expired",
      badgeClass: "bg-destructive/15 text-destructive border-destructive/20",
      barWidth: "w-full",
    };
  if (days === 0)
    return {
      label: "Expires today",
      badgeClass: "bg-red-500/15 text-red-400 border-red-500/20",
      barWidth: "w-full",
    };
  if (days <= 7)
    return {
      label: `${days}d left`,
      badgeClass: "bg-red-500/15 text-red-400 border-red-500/20",
      barWidth: "w-4/5",
    };
  if (days <= 14)
    return {
      label: `${days}d left`,
      badgeClass: "bg-orange-500/15 text-orange-400 border-orange-500/20",
      barWidth: "w-3/5",
    };
  return {
    label: `${days}d left`,
    badgeClass: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    barWidth: "w-2/5",
  };
}

interface ExpiryAlertPanelProps {
  open: boolean;
  onClose: () => void;
  documents: Document[];
  employees: Employee[];
  onViewDocument: (doc: Document) => void;
}

export function ExpiryAlertPanel({
  open,
  onClose,
  documents,
  employees,
  onViewDocument,
}: ExpiryAlertPanelProps) {
  const { t } = useTranslation();

  const expiringDocs = documents
    .filter((doc) => doc.expiryDate)
    .map((doc) => ({
      doc,
      days: getDaysUntilExpiry(doc.expiryDate!),
    }))
    .filter(({ days }) => days <= 30)
    .sort((a, b) => a.days - b.days);

  const getEmployeeName = (empId?: string): string | undefined => {
    if (!empId) return undefined;
    const emp = employees.find((e) => e.id === empId);
    return emp ? `${emp.firstName} ${emp.lastName}` : undefined;
  };

  const criticalCount = expiringDocs.filter(({ days }) => days <= 7).length;
  const warningCount = expiringDocs.filter(
    ({ days }) => days > 7 && days <= 30,
  ).length;

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:w-[440px] glass-surface border-l border-border/50 flex flex-col"
        data-ocid="documents.expiry.sheet"
      >
        <SheetHeader className="pb-4 border-b border-border/50">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/15 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <SheetTitle className="text-sm font-display font-semibold text-foreground">
                {t("documents.expiryAlerts") || "Expiry Alerts"}
              </SheetTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                {expiringDocs.length} document
                {expiringDocs.length !== 1 ? "s" : ""} expiring soon
              </p>
            </div>
          </div>

          {/* Summary badges */}
          {expiringDocs.length > 0 && (
            <div className="flex gap-2 mt-2">
              {criticalCount > 0 && (
                <Badge
                  variant="outline"
                  className="text-xs bg-destructive/15 text-destructive border-destructive/20"
                >
                  {criticalCount} critical (≤7 days)
                </Badge>
              )}
              {warningCount > 0 && (
                <Badge
                  variant="outline"
                  className="text-xs bg-amber-500/15 text-amber-400 border-amber-500/20"
                >
                  {warningCount} warning (≤30 days)
                </Badge>
              )}
            </div>
          )}
        </SheetHeader>

        <div className="flex-1 overflow-y-auto scrollbar-thin py-4">
          {expiringDocs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 py-16 text-center">
              <div className="w-14 h-14 rounded-2xl bg-green-500/15 flex items-center justify-center">
                <Calendar className="h-7 w-7 text-green-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {t("documents.noExpiringSoon") ||
                    "All documents are up to date"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  No documents expiring in the next 30 days
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {expiringDocs.map(({ doc, days }, idx) => {
                const config = urgencyConfig(days);
                const employeeName = getEmployeeName(doc.employeeId);

                return (
                  <div
                    key={doc.id}
                    data-ocid={`documents.expiry.item.${idx + 1}`}
                    className="glass-card rounded-xl p-4 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {doc.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {employeeName ?? "Company-wide"}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-xs border px-2 py-0.5 font-medium flex-shrink-0",
                          config.badgeClass,
                        )}
                      >
                        {config.label}
                      </Badge>
                    </div>

                    {/* Urgency bar */}
                    <div className="h-1 bg-muted/40 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full bg-amber-400 transition-smooth",
                          days <= 7
                            ? "bg-destructive"
                            : days <= 14
                              ? "bg-orange-400"
                              : "bg-amber-400",
                          config.barWidth,
                        )}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>
                          Expires{" "}
                          {new Date(doc.expiryDate!).toLocaleDateString()}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-xs px-2 text-primary hover:text-primary"
                        onClick={() => {
                          onViewDocument(doc);
                          onClose();
                        }}
                        data-ocid={`documents.expiry.item.${idx + 1}.link`}
                      >
                        View →
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
