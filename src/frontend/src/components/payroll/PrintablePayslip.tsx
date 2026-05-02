import type { Employee, PayrollRecord } from "@/types";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

interface PrintablePayslipProps {
  record: PayrollRecord;
  employee?: Employee;
}

export function PrintablePayslip({ record, employee }: PrintablePayslipProps) {
  const monthName = MONTHS[record.month - 1];
  const totalAllowances = record.allowances.reduce((s, a) => s + a.amount, 0);
  const totalDeductions =
    record.deductions.reduce((s, d) => s + d.amount, 0) + record.tax;
  const fullName = employee
    ? `${employee.firstName} ${employee.lastName}`
    : record.employeeId;

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        maxWidth: "794px",
        margin: "0 auto",
        padding: "40px",
        color: "#1a1a1a",
        background: "#ffffff",
        fontSize: "13px",
        lineHeight: "1.5",
      }}
    >
      {/* Header */}
      <div
        style={{
          borderBottom: "2px solid #2563eb",
          paddingBottom: "20px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "24px",
                fontWeight: "bold",
                color: "#2563eb",
                margin: 0,
              }}
            >
              WorkSphere
            </h1>
            <p
              style={{ color: "#6b7280", margin: "4px 0 0", fontSize: "12px" }}
            >
              HR & Payroll Management System
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <h2 style={{ fontSize: "18px", fontWeight: "bold", margin: 0 }}>
              PAYSLIP
            </h2>
            <p
              style={{ color: "#6b7280", margin: "4px 0 0", fontSize: "12px" }}
            >
              {monthName} {record.year}
            </p>
          </div>
        </div>
      </div>

      {/* Employee Details */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          marginBottom: "24px",
        }}
      >
        <div>
          <h3
            style={{
              fontSize: "13px",
              fontWeight: "bold",
              marginBottom: "8px",
              color: "#374151",
            }}
          >
            EMPLOYEE DETAILS
          </h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <PrintRow label="Name" value={fullName} />
              <PrintRow
                label="Employee ID"
                value={employee?.employeeId ?? "—"}
              />
              <PrintRow
                label="Department"
                value={employee?.department ?? "—"}
              />
              <PrintRow
                label="Designation"
                value={employee?.designation ?? "—"}
              />
              <PrintRow label="Join Date" value={employee?.joinDate ?? "—"} />
            </tbody>
          </table>
        </div>
        <div>
          <h3
            style={{
              fontSize: "13px",
              fontWeight: "bold",
              marginBottom: "8px",
              color: "#374151",
            }}
          >
            BANK DETAILS
          </h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <PrintRow label="Bank" value="HDFC Bank" />
              <PrintRow label="Account No." value="XXXX XXXX XXXX 1234" />
              <PrintRow label="IFSC Code" value="HDFC0001234" />
              <PrintRow label="Payment Mode" value="NEFT" />
              <PrintRow label="Payment Date" value={record.paidAt ?? "—"} />
            </tbody>
          </table>
        </div>
      </div>

      {/* Earnings & Deductions */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
          marginBottom: "16px",
        }}
      >
        {/* Earnings */}
        <div>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1px solid #e5e7eb",
            }}
          >
            <thead>
              <tr style={{ background: "#eff6ff" }}>
                <th
                  style={{
                    padding: "8px 12px",
                    textAlign: "left",
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#1e40af",
                  }}
                >
                  EARNINGS
                </th>
                <th
                  style={{
                    padding: "8px 12px",
                    textAlign: "right",
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#1e40af",
                  }}
                >
                  AMOUNT
                </th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderTop: "1px solid #e5e7eb" }}>
                <td style={{ padding: "6px 12px" }}>Basic Salary</td>
                <td
                  style={{
                    padding: "6px 12px",
                    textAlign: "right",
                    fontFamily: "monospace",
                  }}
                >
                  {fmt(record.basicSalary)}
                </td>
              </tr>
              {record.allowances.map((a) => (
                <tr
                  key={`print-earn-${a.type}`}
                  style={{ borderTop: "1px solid #f3f4f6" }}
                >
                  <td style={{ padding: "6px 12px" }}>{a.type}</td>
                  <td
                    style={{
                      padding: "6px 12px",
                      textAlign: "right",
                      fontFamily: "monospace",
                    }}
                  >
                    {fmt(a.amount)}
                  </td>
                </tr>
              ))}
              <tr
                style={{
                  borderTop: "2px solid #e5e7eb",
                  background: "#f9fafb",
                  fontWeight: "bold",
                }}
              >
                <td style={{ padding: "8px 12px" }}>Total Earnings</td>
                <td
                  style={{
                    padding: "8px 12px",
                    textAlign: "right",
                    fontFamily: "monospace",
                  }}
                >
                  {fmt(record.basicSalary + totalAllowances)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Deductions */}
        <div>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1px solid #e5e7eb",
            }}
          >
            <thead>
              <tr style={{ background: "#fff1f2" }}>
                <th
                  style={{
                    padding: "8px 12px",
                    textAlign: "left",
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#be123c",
                  }}
                >
                  DEDUCTIONS
                </th>
                <th
                  style={{
                    padding: "8px 12px",
                    textAlign: "right",
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#be123c",
                  }}
                >
                  AMOUNT
                </th>
              </tr>
            </thead>
            <tbody>
              {record.deductions.map((d) => (
                <tr
                  key={`print-ded-${d.type}`}
                  style={{ borderTop: "1px solid #f3f4f6" }}
                >
                  <td style={{ padding: "6px 12px" }}>{d.type}</td>
                  <td
                    style={{
                      padding: "6px 12px",
                      textAlign: "right",
                      fontFamily: "monospace",
                    }}
                  >
                    {fmt(d.amount)}
                  </td>
                </tr>
              ))}
              {record.tax > 0 && (
                <tr style={{ borderTop: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "6px 12px" }}>Income Tax (TDS)</td>
                  <td
                    style={{
                      padding: "6px 12px",
                      textAlign: "right",
                      fontFamily: "monospace",
                    }}
                  >
                    {fmt(record.tax)}
                  </td>
                </tr>
              )}
              <tr
                style={{
                  borderTop: "2px solid #e5e7eb",
                  background: "#f9fafb",
                  fontWeight: "bold",
                }}
              >
                <td style={{ padding: "8px 12px" }}>Total Deductions</td>
                <td
                  style={{
                    padding: "8px 12px",
                    textAlign: "right",
                    fontFamily: "monospace",
                  }}
                >
                  {fmt(totalDeductions)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Net Pay */}
      <div
        style={{
          background: "#eff6ff",
          border: "2px solid #2563eb",
          borderRadius: "8px",
          padding: "16px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <div>
          <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
            NET PAY FOR {monthName.toUpperCase()} {record.year}
          </p>
          <p
            style={{
              margin: "4px 0 0",
              fontSize: "24px",
              fontWeight: "bold",
              color: "#1e40af",
              fontFamily: "monospace",
            }}
          >
            {fmt(record.netSalary)}
          </p>
        </div>
        <div style={{ textAlign: "right", fontSize: "12px", color: "#6b7280" }}>
          <p style={{ margin: 0 }}>Gross Salary: {fmt(record.grossSalary)}</p>
          <p style={{ margin: "2px 0 0" }}>
            Total Deductions: {fmt(totalDeductions)}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: "1px solid #e5e7eb",
          paddingTop: "16px",
          display: "flex",
          justifyContent: "space-between",
          fontSize: "11px",
          color: "#9ca3af",
        }}
      >
        <p style={{ margin: 0 }}>
          This is a computer-generated payslip and does not require a physical
          signature.
        </p>
        <p style={{ margin: 0 }}>
          Generated by WorkSphere · {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

function PrintRow({ label, value }: { label: string; value: string }) {
  return (
    <tr>
      <td style={{ padding: "3px 0", color: "#6b7280", width: "45%" }}>
        {label}
      </td>
      <td style={{ padding: "3px 0", fontWeight: 500 }}>{value}</td>
    </tr>
  );
}
