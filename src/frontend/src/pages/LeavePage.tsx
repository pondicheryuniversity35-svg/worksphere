import { useLeaveRequests } from "@/api/leave-api";
import { ApplyLeaveModal } from "@/components/leave/ApplyLeaveModal";
import { LeaveBalanceTable } from "@/components/leave/LeaveBalanceTable";
import { LeaveCalendar } from "@/components/leave/LeaveCalendar";
import { LeaveRequestsTable } from "@/components/leave/LeaveRequestsTable";
import { LeaveTypesManager } from "@/components/leave/LeaveTypesManager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "@/hooks/use-translation";
import { useIsAdmin } from "@/store/auth-store";
import {
  CalendarDays,
  ClipboardList,
  PlusCircle,
  Settings2,
  Wallet,
} from "lucide-react";
import { useState } from "react";

export function LeavePage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const [applyOpen, setApplyOpen] = useState(false);
  const { data: requests } = useLeaveRequests();

  const pendingCount =
    requests?.filter((r) => r.status === "pending").length ?? 0;

  const statItems = [
    {
      id: "pending",
      label: t("leave.stats.pending") || "Pending Requests",
      value: pendingCount,
      color: "text-amber-400",
    },
    {
      id: "approved",
      label: t("leave.stats.approved") || "Approved This Month",
      value: requests?.filter((r) => r.status === "approved").length ?? 0,
      color: "text-emerald-400",
    },
    {
      id: "rejected",
      label: t("leave.stats.rejected") || "Rejected",
      value: requests?.filter((r) => r.status === "rejected").length ?? 0,
      color: "text-rose-400",
    },
    {
      id: "total",
      label: t("leave.stats.total") || "Total Requests",
      value: requests?.length ?? 0,
      color: "text-primary",
    },
  ];

  return (
    <div
      className="flex flex-col gap-6 p-6 min-h-screen"
      data-ocid="leave.page"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            {t("leave.title") || "Leave Management"}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {t("leave.subtitle") || "Track, apply and approve employee leaves"}
          </p>
        </div>
        <Button
          onClick={() => setApplyOpen(true)}
          className="gap-2 shrink-0"
          data-ocid="leave.apply_button"
        >
          <PlusCircle className="h-4 w-4" />
          {t("leave.apply") || "Apply Leave"}
        </Button>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {statItems.map((stat) => (
          <div key={stat.id} className="glass-card rounded-xl p-4">
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className={`text-2xl font-bold font-display mt-1 ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="requests" className="w-full">
        <TabsList className="glass-card border border-border/50 h-auto p-1 gap-1 w-full sm:w-auto">
          <TabsTrigger
            value="requests"
            className="gap-2 text-xs sm:text-sm"
            data-ocid="leave.requests.tab"
          >
            <ClipboardList className="h-4 w-4" />
            {t("leave.tabs.requests") || "Requests"}
            {pendingCount > 0 && (
              <Badge variant="secondary" className="ml-1 text-xs h-5 px-1.5">
                {pendingCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger
            value="balance"
            className="gap-2 text-xs sm:text-sm"
            data-ocid="leave.balance.tab"
          >
            <Wallet className="h-4 w-4" />
            {t("leave.tabs.balance") || "Balance"}
          </TabsTrigger>
          <TabsTrigger
            value="calendar"
            className="gap-2 text-xs sm:text-sm"
            data-ocid="leave.calendar.tab"
          >
            <CalendarDays className="h-4 w-4" />
            {t("leave.tabs.calendar") || "Calendar"}
          </TabsTrigger>
          {isAdmin && (
            <TabsTrigger
              value="types"
              className="gap-2 text-xs sm:text-sm"
              data-ocid="leave.types.tab"
            >
              <Settings2 className="h-4 w-4" />
              {t("leave.tabs.types") || "Leave Types"}
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="requests" className="mt-4">
          <LeaveRequestsTable />
        </TabsContent>
        <TabsContent value="balance" className="mt-4">
          <LeaveBalanceTable />
        </TabsContent>
        <TabsContent value="calendar" className="mt-4">
          <LeaveCalendar />
        </TabsContent>
        {isAdmin && (
          <TabsContent value="types" className="mt-4">
            <LeaveTypesManager />
          </TabsContent>
        )}
      </Tabs>

      <ApplyLeaveModal open={applyOpen} onOpenChange={setApplyOpen} />
    </div>
  );
}
