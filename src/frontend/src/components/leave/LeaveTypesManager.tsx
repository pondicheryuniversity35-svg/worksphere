import { useCreateLeaveType, useLeaveTypes } from "@/api/leave-api";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import { ListX, PlusCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type BackendLeaveType = {
  id: bigint;
  name: string;
  annualQuota: bigint;
  description: string;
  isActive: boolean;
  isPaid: boolean;
};

const EMPTY_FORM = { name: "", quota: 10, paid: true };

export function LeaveTypesManager() {
  const { t } = useTranslation();
  const { data: backendTypes, isLoading } = useLeaveTypes();
  const createLeaveType = useCreateLeaveType();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const types = (backendTypes ?? []) as BackendLeaveType[];

  function openAdd() {
    setFormData(EMPTY_FORM);
    setDialogOpen(true);
  }

  function handleSave() {
    if (!formData.name.trim()) {
      toast.error("Name is required.");
      return;
    }
    createLeaveType.mutate(
      { name: formData.name.trim(), annualQuota: formData.quota },
      {
        onSuccess: () => {
          toast.success("Leave type added");
          setDialogOpen(false);
        },
        onError: (e) =>
          toast.error(e instanceof Error ? e.message : "Failed to create"),
      },
    );
  }

  return (
    <div className="space-y-4" data-ocid="leave.types.section">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {t("leave.types.description") ||
            "Configure leave type quotas and policies."}
        </p>
        <Button
          size="sm"
          onClick={openAdd}
          className="gap-2"
          data-ocid="leave.types.add_button"
        >
          <PlusCircle className="h-4 w-4" />
          {t("leave.types.add") || "Add Type"}
        </Button>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        {isLoading ? (
          <LoadingSkeleton variant="table" rows={5} />
        ) : types.length === 0 ? (
          <div
            data-ocid="leave.types.empty_state"
            className="flex flex-col items-center justify-center py-12 gap-3"
          >
            <ListX className="h-10 w-10 text-muted-foreground/40" />
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                No leave types yet
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Add leave types to let employees apply for leave.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={openAdd}
              data-ocid="leave.types.empty_add_button"
            >
              <PlusCircle className="h-3.5 w-3.5 mr-1.5" />
              Add First Leave Type
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm min-w-[500px]">
              <thead>
                <tr className="border-b border-border/60">
                  {[
                    { id: "type-col", label: "Type" },
                    { id: "quota-col", label: "Annual Quota" },
                    { id: "status-col", label: "Status" },
                  ].map((col) => (
                    <th
                      key={col.id}
                      className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {types.map((lt, idx) => (
                  <tr
                    key={String(lt.id)}
                    data-ocid={`leave.types.item.${idx + 1}`}
                    className="border-b border-border/30 hover:bg-muted/20 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="h-3 w-3 rounded-full bg-primary/60 shrink-0" />
                        <span className="font-medium text-foreground">
                          {lt.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center font-mono font-semibold text-foreground">
                      {Number(lt.annualQuota) > 0
                        ? `${Number(lt.annualQuota)}d`
                        : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "text-xs font-medium px-2 py-0.5 rounded-full border",
                          lt.isActive
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-muted text-muted-foreground border-border",
                        )}
                      >
                        {lt.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent data-ocid="leave.types.dialog">
          <DialogHeader>
            <DialogTitle>
              {t("leave.types.add_title") || "Add Leave Type"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-1">
            <div className="space-y-1.5">
              <Label>{t("leave.types.name") || "Name"} *</Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
                placeholder="e.g. Annual Leave"
                data-ocid="leave.types.name_input"
              />
            </div>

            <div className="space-y-1.5">
              <Label>{t("leave.types.quota") || "Annual Quota (days)"}</Label>
              <Input
                type="number"
                min={0}
                value={formData.quota}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    quota: Number(e.target.value),
                  }))
                }
                data-ocid="leave.types.quota_input"
              />
            </div>

            <div className="flex items-center gap-3">
              <Switch
                id="paid-switch"
                checked={formData.paid}
                onCheckedChange={(v) => setFormData((p) => ({ ...p, paid: v }))}
                data-ocid="leave.types.paid_switch"
              />
              <Label htmlFor="paid-switch" className="cursor-pointer">
                {t("leave.types.is_paid") || "Paid Leave"}
              </Label>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="leave.types.cancel_button"
            >
              {t("common.cancel") || "Cancel"}
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={createLeaveType.isPending}
              data-ocid="leave.types.save_button"
            >
              {createLeaveType.isPending
                ? "Saving…"
                : t("common.add") || "Add Type"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
