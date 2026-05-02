import { MonthlyPayrollTable } from "@/components/payroll/MonthlyPayrollTable";
import { PayslipHistory } from "@/components/payroll/PayslipHistory";
import { SalaryStructureForm } from "@/components/payroll/SalaryStructureForm";
import { SalaryTrendsChart } from "@/components/payroll/SalaryTrendsChart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "@/hooks/use-translation";
import { BarChart3, DollarSign, FileText, Settings2 } from "lucide-react";

export function PayrollPage() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl accent-payroll">
          <DollarSign className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            {t("payroll.title") || "Payroll Management"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t("payroll.subtitle") ||
              "Process salaries, manage structures & view payslip history"}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="monthly" className="flex flex-col gap-4">
        <TabsList className="glass-card border border-border/50 p-1 h-auto w-full sm:w-auto">
          <TabsTrigger
            value="monthly"
            className="gap-2 text-xs sm:text-sm"
            data-ocid="payroll.monthly_tab"
          >
            <DollarSign className="h-4 w-4" />
            {t("payroll.monthlyPayroll") || "Monthly Payroll"}
          </TabsTrigger>
          <TabsTrigger
            value="structures"
            className="gap-2 text-xs sm:text-sm"
            data-ocid="payroll.structures_tab"
          >
            <Settings2 className="h-4 w-4" />
            {t("payroll.salaryStructures") || "Salary Structures"}
          </TabsTrigger>
          <TabsTrigger
            value="history"
            className="gap-2 text-xs sm:text-sm"
            data-ocid="payroll.history_tab"
          >
            <FileText className="h-4 w-4" />
            {t("payroll.payslipHistory") || "Payslip History"}
          </TabsTrigger>
          <TabsTrigger
            value="trends"
            className="gap-2 text-xs sm:text-sm"
            data-ocid="payroll.trends_tab"
          >
            <BarChart3 className="h-4 w-4" />
            {t("payroll.salaryTrends") || "Salary Trends"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="monthly">
          <MonthlyPayrollTable />
        </TabsContent>
        <TabsContent value="structures">
          <SalaryStructureForm />
        </TabsContent>
        <TabsContent value="history">
          <PayslipHistory />
        </TabsContent>
        <TabsContent value="trends">
          <SalaryTrendsChart />
        </TabsContent>
      </Tabs>
    </div>
  );
}
