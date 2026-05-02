// ─── Salary Distribution Web Worker ─────────────────────────────────────────

interface Employee {
  salary: number;
}

interface DistributionBucket {
  range: string;
  count: number;
}

interface CalcDistributionMessage {
  type: "CALC_DISTRIBUTION";
  employees: Employee[];
}

const BUCKETS: { label: string; min: number; max: number }[] = [
  { label: "< 30k", min: 0, max: 30000 },
  { label: "30k – 60k", min: 30000, max: 60000 },
  { label: "60k – 90k", min: 60000, max: 90000 },
  { label: "90k – 120k", min: 90000, max: 120000 },
  { label: "120k+", min: 120000, max: Number.POSITIVE_INFINITY },
];

self.onmessage = (e: MessageEvent<CalcDistributionMessage>) => {
  if (e.data.type !== "CALC_DISTRIBUTION") return;

  const { employees } = e.data;
  const result: DistributionBucket[] = BUCKETS.map(({ label, min, max }) => ({
    range: label,
    count: employees.filter((emp) => emp.salary >= min && emp.salary < max)
      .length,
  }));

  self.postMessage({ type: "DISTRIBUTION_RESULT", data: result });
};
