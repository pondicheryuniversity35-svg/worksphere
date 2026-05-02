// ─── Auth & User ───────────────────────────────────────────────────────────────

export type UserRole = "admin" | "viewer";
// ─── Viewer Account ────────────────────────────────────────────────────────────

export interface ViewerAccount {
  id: string;
  name: string;
  email: string;
  department: string | null;
  role: "viewer";
}

export interface ViewerInfo {
  id: string;
  name: string;
  email: string;
  department?: string;
}

export type AuthStatus =
  | "idle"
  | "loading"
  | "authenticated"
  | "unauthenticated";

export interface GroupPermissions {
  employees: boolean;
  attendance: boolean;
  leave: boolean;
  payroll: boolean;
  performance: boolean;
  tasks: boolean;
  documents: boolean;
  dashboard: boolean;
}

export interface ViewerGroup {
  id: string;
  name: string;
  description: string;
  memberIds: string[];
  permissions: GroupPermissions;
  createdAt: string;
}

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  groupId?: string;
  groupName?: string;
  department?: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// ─── Employee ─────────────────────────────────────────────────────────────────

export type EmploymentStatus =
  | "active"
  | "inactive"
  | "on_leave"
  | "terminated";

export interface BenchRecord {
  employeeId: string;
  benchDate: string; // ISO date string
  reason?: string | null;
}

export interface BenchedEmployee {
  employee: Employee;
  bench: BenchRecord;
}
export type EmploymentType = "full_time" | "part_time" | "contract" | "intern";
export type Gender = "male" | "female" | "other" | "prefer_not_to_say";

export interface Employee {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  employmentType: EmploymentType;
  status: EmploymentStatus;
  gender: Gender;
  dateOfBirth: string;
  joinDate: string;
  salary: number;
  managerId?: string;
  avatar?: string;
  address?: string;
  emergencyContact?: EmergencyContact;
  skills: string[];
  createdAt: string;
  updatedAt: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface Department {
  id: bigint;
  name: string;
  description?: string;
  createdAt: bigint;
}

// ─── Attendance ────────────────────────────────────────────────────────────────

export type AttendanceStatus =
  | "present"
  | "absent"
  | "late"
  | "half_day"
  | "holiday"
  | "weekend";

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  status: AttendanceStatus;
  workHours: number;
  overtime: number;
  notes?: string;
}

export interface AttendanceSummary {
  employeeId: string;
  month: number;
  year: number;
  totalDays: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  halfDays: number;
  holidays: number;
  totalWorkHours: number;
  overtimeHours: number;
}

// ─── Leave ─────────────────────────────────────────────────────────────────────

export type LeaveType =
  | "annual"
  | "sick"
  | "personal"
  | "maternity"
  | "paternity"
  | "unpaid"
  | "emergency";
export type LeaveStatus = "pending" | "approved" | "rejected" | "cancelled";

export interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  approvedBy?: string;
  approvedAt?: string;
  rejectionReason?: string;
  createdAt: string;
}

export interface LeaveBalance {
  employeeId: string;
  year: number;
  annual: number;
  sick: number;
  personal: number;
  used: Record<LeaveType, number>;
}

// ─── Payroll ───────────────────────────────────────────────────────────────────

export type PayrollStatus = "draft" | "processed" | "paid";

export interface PayrollRecord {
  id: string;
  employeeId: string;
  month: number;
  year: number;
  basicSalary: number;
  allowances: PayrollAllowance[];
  deductions: PayrollDeduction[];
  grossSalary: number;
  netSalary: number;
  tax: number;
  status: PayrollStatus;
  processedAt?: string;
  paidAt?: string;
}

export interface PayrollAllowance {
  type: string;
  amount: number;
}

export interface PayrollDeduction {
  type: string;
  amount: number;
}

export interface SalaryStructure {
  employeeId: string;
  basicSalary: number;
  houseRentAllowance: number;
  transportAllowance: number;
  medicalAllowance: number;
  providentFund: number;
  professionalTax: number;
}

// ─── Performance ──────────────────────────────────────────────────────────────

export type ReviewStatus = "scheduled" | "in_progress" | "completed";
export type RatingScale = 1 | 2 | 3 | 4 | 5;

export interface PerformanceReview {
  id: string;
  employeeId: string;
  reviewerId: string;
  reviewCycle: string;
  period: string;
  overallRating: RatingScale;
  categories: ReviewCategory[];
  strengths: string[];
  improvements: string[];
  goals: PerformanceGoal[];
  status: ReviewStatus;
  comments?: string;
  employeeComments?: string;
  createdAt: string;
  completedAt?: string;
}

export interface ReviewCategory {
  name: string;
  rating: RatingScale;
  comments?: string;
}

export interface PerformanceGoal {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  progress: number;
  status: "not_started" | "in_progress" | "completed" | "overdue";
}

// ─── Tasks ─────────────────────────────────────────────────────────────────────

export type TaskStatus = "todo" | "in_progress" | "review" | "done";
export type TaskPriority = "low" | "medium" | "high" | "critical";

export interface Task {
  id: string;
  title: string;
  description?: string;
  assigneeId: string;
  creatorId: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  tags: string[];
  attachments: string[];
  comments: TaskComment[];
  createdAt: string;
  updatedAt: string;
}

export interface TaskComment {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
}

// ─── Documents ────────────────────────────────────────────────────────────────

export type DocumentCategory =
  | "contract"
  | "policy"
  | "certificate"
  | "offer_letter"
  | "id_proof"
  | "payslip"
  | "other";
export type DocumentStatus = "active" | "expired" | "archived";

export interface Document {
  id: string;
  title: string;
  category: DocumentCategory;
  employeeId?: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  status: DocumentStatus;
  expiryDate?: string;
  uploadedBy: string;
  createdAt: string;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  totalDepartments: number;
  /** Number of employees with attendance status 'present' for today */
  presentToday: number;
  /** Number of employees currently on approved leave today */
  onLeaveToday: number;
  /** Pending leave requests count this month */
  pendingLeaveRequests: number;
  /** Open / overdue task count */
  openTasks: number;
  /** Number of payroll records processed this month */
  payrollProcessed: number;
  /** Documents expiring within the next 30 days */
  expiringDocumentsCount: number;
}

export interface DepartmentHeadcount {
  department: string;
  count: number;
  color: string;
}

export interface AttendanceTrend {
  date: string;
  present: number;
  absent: number;
  late: number;
}

export interface ActivityLogEntry {
  id: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  entityId?: string;
  entityName?: string;
  timestamp: string;
  ipAddress?: string;
}

// ─── Settings ─────────────────────────────────────────────────────────────────

export type Language = "en" | "hi" | "ta" | "fr" | "es";
export type Theme = "light" | "dark" | "system";

export interface AppSettings {
  language: Language;
  theme: Theme;
  sessionTimeoutMinutes: number;
  maxLoginAttempts: number;
  companyName: string;
  companyLogo?: string;
  timezone: string;
  dateFormat: string;
  currency: string;
  fiscalYearStart: number;
}

// ─── Pagination & Filters ─────────────────────────────────────────────────────

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface EmployeeFilters {
  search?: string;
  department?: string;
  status?: EmploymentStatus;
  employmentType?: EmploymentType;
}

export interface AttendanceFilters {
  employeeId?: string;
  startDate?: string;
  endDate?: string;
  status?: AttendanceStatus;
}
