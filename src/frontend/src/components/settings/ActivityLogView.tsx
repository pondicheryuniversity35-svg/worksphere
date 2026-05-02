import { useActivityLog } from "@/api/dashboard-api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTranslation } from "@/hooks/use-translation";
import type { ActivityLogEntry } from "@/types";
import { Download, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

type ActionType = "All" | "Create" | "Update" | "Delete" | "Approve" | "Login";

const ACTION_BADGE_CLASSES: Record<ActionType, string> = {
  All: "",
  Create: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Update: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  Delete: "bg-red-500/15 text-red-400 border-red-500/30",
  Approve: "bg-teal-500/15 text-teal-400 border-teal-500/30",
  Login: "bg-muted text-muted-foreground border-border",
};

function detectActionType(action: string): ActionType {
  const lower = action.toLowerCase();
  if (
    lower.includes("create") ||
    lower.includes("added") ||
    lower.includes("upload")
  )
    return "Create";
  if (
    lower.includes("update") ||
    lower.includes("edit") ||
    lower.includes("modif")
  )
    return "Update";
  if (lower.includes("delete") || lower.includes("remov")) return "Delete";
  if (lower.includes("approv")) return "Approve";
  if (lower.includes("login") || lower.includes("sign")) return "Login";
  return "Update";
}

function formatTimestamp(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function exportToCSV(entries: ActivityLogEntry[]) {
  const header = ["Timestamp", "User", "Action", "Module", "Entity"].join(",");
  const rows = entries.map((e) =>
    [
      formatTimestamp(e.timestamp),
      e.userName,
      e.action,
      e.module,
      e.entityName ?? "",
    ]
      .map((v) => `"${v}"`)
      .join(","),
  );
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `activity-log-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

const ACTION_TYPES: ActionType[] = [
  "All",
  "Create",
  "Update",
  "Delete",
  "Approve",
  "Login",
];

export function ActivityLogView() {
  const { t } = useTranslation();
  const { data: logs, isLoading } = useActivityLog();

  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState<ActionType>("All");
  const [userFilter, setUserFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const uniqueUsers = useMemo(() => {
    if (!logs) return [];
    return [...new Set(logs.map((l) => l.userName))];
  }, [logs]);

  const filtered = useMemo(() => {
    if (!logs) return [];
    return logs.filter((entry) => {
      const matchSearch =
        !search ||
        entry.action.toLowerCase().includes(search.toLowerCase()) ||
        entry.userName.toLowerCase().includes(search.toLowerCase()) ||
        (entry.entityName ?? "").toLowerCase().includes(search.toLowerCase());
      const matchAction =
        actionFilter === "All" ||
        detectActionType(entry.action) === actionFilter;
      const matchUser = userFilter === "all" || entry.userName === userFilter;
      const ts = new Date(entry.timestamp);
      const matchFrom = !dateFrom || ts >= new Date(dateFrom);
      const matchTo = !dateTo || ts <= new Date(`${dateTo}T23:59:59`);
      return matchSearch && matchAction && matchUser && matchFrom && matchTo;
    });
  }, [logs, search, actionFilter, userFilter, dateFrom, dateTo]);

  return (
    <div data-ocid="settings.activity_section" className="space-y-4 max-w-5xl">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="font-display font-semibold text-foreground text-xl">
            {t("settings.activity_log")}
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            {t("settings.activity_log_desc")}
          </p>
        </div>
        <Button
          data-ocid="settings.export_csv_button"
          variant="outline"
          size="sm"
          onClick={() => filtered && exportToCSV(filtered)}
          className="gap-2 transition-smooth"
        >
          <Download className="w-4 h-4" />
          {t("settings.export_csv")}
        </Button>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <SlidersHorizontal className="w-4 h-4" />
          {t("common.filters")}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="col-span-2 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              data-ocid="settings.activity_search_input"
              placeholder={t("settings.search_activity")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select
            value={actionFilter}
            onValueChange={(v) => setActionFilter(v as ActionType)}
          >
            <SelectTrigger data-ocid="settings.action_filter_select">
              <SelectValue placeholder={t("settings.action_type")} />
            </SelectTrigger>
            <SelectContent>
              {ACTION_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type === "All" ? t("common.all") : type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={userFilter} onValueChange={setUserFilter}>
            <SelectTrigger data-ocid="settings.user_filter_select">
              <SelectValue placeholder={t("common.user")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("common.all_users")}</SelectItem>
              {uniqueUsers.map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">
              {t("common.from_date")}
            </Label>
            <Input
              data-ocid="settings.date_from_input"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="text-sm"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">
              {t("common.to_date")}
            </Label>
            <Input
              data-ocid="settings.date_to_input"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="text-sm"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card rounded-xl overflow-hidden border border-border/50">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50 bg-muted/30">
                <TableHead className="text-xs font-semibold text-muted-foreground w-44">
                  {t("common.timestamp")}
                </TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground">
                  {t("common.user")}
                </TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground">
                  {t("settings.action_type")}
                </TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground">
                  {t("common.module")}
                </TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground">
                  {t("settings.object")}
                </TableHead>
                <TableHead className="text-xs font-semibold text-muted-foreground">
                  {t("common.description")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                ["r1", "r2", "r3", "r4", "r5"].map((rowKey) => (
                  <TableRow key={rowKey} className="border-border/30">
                    {["c1", "c2", "c3", "c4", "c5", "c6"].map((colKey) => (
                      <TableCell key={colKey}>
                        <Skeleton className="h-4 w-full" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-12 text-center">
                    <div
                      data-ocid="settings.activity_empty_state"
                      className="flex flex-col items-center gap-2"
                    >
                      <Search className="w-8 h-8 text-muted-foreground/40" />
                      <p className="text-muted-foreground text-sm">
                        {t("settings.no_activity")}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((entry, idx) => {
                  const actionType = detectActionType(entry.action);
                  return (
                    <TableRow
                      key={entry.id}
                      data-ocid={`settings.activity_log.item.${idx + 1}`}
                      className="border-border/30 hover:bg-muted/20 transition-smooth"
                    >
                      <TableCell className="text-xs text-muted-foreground font-mono whitespace-nowrap">
                        {formatTimestamp(entry.timestamp)}
                      </TableCell>
                      <TableCell className="text-sm font-medium text-foreground">
                        {entry.userName}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`text-[11px] px-2 border ${ACTION_BADGE_CLASSES[actionType]}`}
                        >
                          {actionType}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {entry.module}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[120px] truncate">
                        {entry.entityName ?? "—"}
                      </TableCell>
                      <TableCell className="text-sm text-foreground max-w-[200px] truncate">
                        {entry.action}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
        {filtered.length > 0 && (
          <div className="px-4 py-2.5 border-t border-border/30 bg-muted/20 text-xs text-muted-foreground">
            {t("settings.showing_entries", {
              count: String(filtered.length),
              total: String(logs?.length ?? 0),
            })}
          </div>
        )}
      </div>
    </div>
  );
}
