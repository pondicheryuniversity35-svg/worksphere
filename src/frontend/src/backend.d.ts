import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface DocumentVersion {
    asset: ExternalBlob;
    version: bigint;
    documentId: DocumentId;
    uploadedAt: Timestamp;
    uploadedBy: UserId;
}
export interface Document {
    id: DocumentId;
    asset: ExternalBlob;
    expiryDate?: DateText;
    name: string;
    description: string;
    version: bigint;
    employeeId?: EmployeeId;
    category: DocumentCategory;
    uploadedAt: Timestamp;
    uploadedBy: UserId;
}
export type DepartmentId = bigint;
export interface BenchRecord {
    employeeId: EmployeeId;
    benchDate: bigint;
    reason?: string;
}
export interface TaskInput {
    status: TaskStatus;
    title: string;
    description: string;
    deadline?: DateText;
    assigneeIds: Array<UserId>;
    priority: TaskPriority;
}
export type EmployeeId = bigint;
export type DateText = string;
export interface TaskCommentInput {
    content: string;
    taskId: TaskId;
}
export interface AttendanceRecord {
    id: bigint;
    status: AttendanceStatus;
    arrivalTime?: string;
    date: DateText;
    isLate: boolean;
    employeeId: EmployeeId;
    notes?: string;
}
export interface ReviewCycleInput {
    endDate: DateText;
    name: string;
    reviewType: ReviewType;
    startDate: DateText;
}
export interface DashboardStats {
    totalEmployees: bigint;
    overdueTasksCount: bigint;
    expiringDocumentsCount: bigint;
    totalDepartments: bigint;
    activeEmployees: bigint;
    inactiveEmployees: bigint;
    leavesThisMonth: bigint;
    attendanceRateToday: bigint;
    pendingPayrollCount: bigint;
}
export interface ActivityLogEntry {
    id: bigint;
    actionType: ActionType;
    description: string;
    objectId?: string;
    timestamp: Timestamp;
    actorPrincipal: UserId;
}
export interface ViewerInfo {
    id: string;
    name: string;
    email: string;
    department?: string;
}
export type LeaveRequestId = bigint;
export type UserId = Principal;
export interface Department {
    id: DepartmentId;
    name: string;
    createdAt: Timestamp;
    description?: string;
}
export interface BackupData {
    exportedAt: Timestamp;
    version: string;
    payload: string;
}
export type TaskId = bigint;
export interface LeaveBalance {
    annualQuota: bigint;
    remainingDays: bigint;
    leaveTypeId: LeaveTypeId;
    employeeId: EmployeeId;
    leaveTypeName: string;
    usedDays: bigint;
}
export interface LeaveType {
    id: LeaveTypeId;
    annualQuota: bigint;
    name: string;
}
export type Timestamp = bigint;
export interface PayslipDetail {
    employeeName: string;
    structure: SalaryStructure;
    designation: string;
    department: string;
    record: PayrollRecord;
}
export interface ViewerAccountInput {
    id: string;
    name: string;
    email: string;
    hashedPassword: Uint8Array;
}
export interface Task {
    id: TaskId;
    status: TaskStatus;
    completedAt?: Timestamp;
    title: string;
    createdAt: Timestamp;
    description: string;
    deadline?: DateText;
    assigneeIds: Array<UserId>;
    priority: TaskPriority;
    completionNotes?: string;
}
export interface ActivityLogFilter {
    toTimestamp?: Timestamp;
    fromTimestamp?: Timestamp;
    actionType?: ActionType;
    actorPrincipal?: UserId;
}
export type ActionType = {
    __kind__: "markAttendance";
    markAttendance: null;
} | {
    __kind__: "updateTask";
    updateTask: null;
} | {
    __kind__: "updateReview";
    updateReview: null;
} | {
    __kind__: "assignRole";
    assignRole: null;
} | {
    __kind__: "createReviewCycle";
    createReviewCycle: null;
} | {
    __kind__: "finalizePayroll";
    finalizePayroll: null;
} | {
    __kind__: "createReview";
    createReview: null;
} | {
    __kind__: "other";
    other: string;
} | {
    __kind__: "submitLeave";
    submitLeave: null;
} | {
    __kind__: "createTask";
    createTask: null;
} | {
    __kind__: "updatePassword";
    updatePassword: null;
} | {
    __kind__: "updatePin";
    updatePin: null;
} | {
    __kind__: "deleteTask";
    deleteTask: null;
} | {
    __kind__: "rejectLeave";
    rejectLeave: null;
} | {
    __kind__: "approveLeave";
    approveLeave: null;
} | {
    __kind__: "updateEmployee";
    updateEmployee: null;
} | {
    __kind__: "updateSettings";
    updateSettings: null;
} | {
    __kind__: "generatePayroll";
    generatePayroll: null;
} | {
    __kind__: "uploadDocument";
    uploadDocument: null;
} | {
    __kind__: "createEmployee";
    createEmployee: null;
} | {
    __kind__: "restoreBackup";
    restoreBackup: null;
} | {
    __kind__: "deleteEmployee";
    deleteEmployee: null;
} | {
    __kind__: "deleteDocument";
    deleteDocument: null;
};
export interface MonthlySummary {
    month: MonthText;
    leaveCount: bigint;
    presentCount: bigint;
    employeeId: EmployeeId;
    attendancePercent: bigint;
    absentCount: bigint;
    halfDayCount: bigint;
}
export type LeaveTypeId = bigint;
export interface EmployeePublicInfo {
    id: EmployeeId;
    status: EmployeeStatus;
    name: string;
    department: string;
    isBenched: boolean;
}
export type PayrollId = bigint;
export interface DocumentInput {
    asset: ExternalBlob;
    expiryDate?: DateText;
    name: string;
    description: string;
    employeeId?: EmployeeId;
    category: DocumentCategory;
}
export interface LeaveRequestInput {
    endDate: DateText;
    days: bigint;
    leaveTypeId: LeaveTypeId;
    employeeId: EmployeeId;
    startDate: DateText;
    reason: string;
}
export interface TaskComment {
    id: bigint;
    content: string;
    userId: UserId;
    taskId: TaskId;
    timestamp: Timestamp;
}
export interface PerformanceReviewInput {
    status: ReviewStatus;
    competencyScores: Array<CompetencyScore>;
    overallScore: bigint;
    feedback: string;
    employeeId: EmployeeId;
    cycleId: ReviewCycleId;
}
export interface LeaveRequest {
    id: LeaveRequestId;
    status: LeaveStatus;
    appliedAt: Timestamp;
    endDate: DateText;
    days: bigint;
    leaveTypeId: LeaveTypeId;
    approvalNote?: string;
    employeeId: EmployeeId;
    startDate: DateText;
    reason: string;
}
export type PerformanceReviewId = bigint;
export type DocumentId = bigint;
export interface Employee {
    id: EmployeeId;
    status: EmployeeStatus;
    salary: bigint;
    bankAccount: string;
    hireDate: DateText;
    name: string;
    designation: string;
    email: string;
    profileImageAsset?: ExternalBlob;
    address: string;
    phone: string;
    department: string;
}
export interface ReviewCycle {
    id: ReviewCycleId;
    endDate: DateText;
    name: string;
    reviewType: ReviewType;
    startDate: DateText;
}
export type ReviewCycleId = bigint;
export interface PerformanceReview {
    id: PerformanceReviewId;
    status: ReviewStatus;
    competencyScores: Array<CompetencyScore>;
    overallScore: bigint;
    createdAt: Timestamp;
    feedback: string;
    reviewerId: UserId;
    updatedAt: Timestamp;
    employeeId: EmployeeId;
    cycleId: ReviewCycleId;
}
export interface PayrollRecord {
    id: PayrollId;
    status: PayrollStatus;
    month: MonthText;
    totalDeductions: bigint;
    generatedAt: Timestamp;
    netSalary: bigint;
    employeeId: EmployeeId;
    grossSalary: bigint;
}
export interface CompetencyScore {
    name: string;
    score: bigint;
}
export type MonthText = string;
export interface EmployeeFilter {
    status?: EmployeeStatus;
    includeBenched: boolean;
    name?: string;
    email?: string;
    department?: string;
}
export interface AttendanceInput {
    status: AttendanceStatus;
    arrivalTime?: string;
    date: DateText;
    employeeId: EmployeeId;
    notes?: string;
}
export interface SalaryStructure {
    da: bigint;
    hra: bigint;
    otherAllowances: bigint;
    base: bigint;
    loanDeduction: bigint;
    insuranceDeduction: bigint;
    employeeId: EmployeeId;
    taxDeduction: bigint;
    otherDeductions: bigint;
}
export type OpResult = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export interface DepartmentInput {
    name: string;
    description?: string;
}
export interface EmployeeInput {
    status: EmployeeStatus;
    salary: bigint;
    bankAccount: string;
    hireDate: DateText;
    name: string;
    designation: string;
    email: string;
    profileImageAsset?: ExternalBlob;
    address: string;
    phone: string;
    department: string;
}
export enum AttendanceStatus {
    halfDay = "halfDay",
    present = "present",
    leave = "leave",
    absent = "absent"
}
export enum DocumentCategory {
    certificate = "certificate",
    other = "other",
    contract = "contract",
    idProof = "idProof",
    taxForm = "taxForm",
    policy = "policy"
}
export enum EmployeeStatus {
    active = "active",
    inactive = "inactive"
}
export enum LeaveStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum PayrollStatus {
    finalized = "finalized",
    draft = "draft"
}
export enum ReviewStatus {
    completed = "completed",
    draft = "draft"
}
export enum ReviewType {
    probation = "probation",
    annual = "annual",
    midYear = "midYear",
    quarterly = "quarterly"
}
export enum TaskPriority {
    low = "low",
    high = "high",
    urgent = "urgent",
    medium = "medium"
}
export enum TaskStatus {
    done = "done",
    toDo = "toDo",
    inProgress = "inProgress"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addTaskComment(input: TaskCommentInput): Promise<bigint>;
    approveLeaveRequest(requestId: LeaveRequestId, note: string | null): Promise<boolean>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignViewerDepartment(viewerId: string, department: string | null): Promise<OpResult>;
    authenticateViewer(email: string, hashedPassword: Uint8Array): Promise<ViewerInfo | null>;
    benchEmployee(id: EmployeeId, reason: string | null): Promise<OpResult>;
    bulkImportEmployees(inputs: Array<EmployeeInput>): Promise<bigint>;
    cleanupBenchedEmployees(): Promise<bigint>;
    createDepartment(input: DepartmentInput): Promise<OpResult>;
    createEmployee(input: EmployeeInput): Promise<EmployeeId>;
    createLeaveType(name: string, annualQuota: bigint): Promise<LeaveTypeId>;
    createPerformanceReview(input: PerformanceReviewInput): Promise<PerformanceReviewId>;
    createReviewCycle(input: ReviewCycleInput): Promise<ReviewCycleId>;
    createTask(input: TaskInput): Promise<TaskId>;
    deleteDepartment(id: DepartmentId): Promise<OpResult>;
    deleteDocument(id: DocumentId): Promise<boolean>;
    deleteEmployee(id: EmployeeId): Promise<boolean>;
    deleteTask(id: TaskId): Promise<boolean>;
    deleteViewerAccount(viewerId: string): Promise<OpResult>;
    exportAttendance(): Promise<Array<AttendanceRecord>>;
    exportBackup(): Promise<BackupData>;
    exportDocuments(): Promise<Array<Document>>;
    exportLeaveRequests(): Promise<Array<LeaveRequest>>;
    exportPayroll(): Promise<Array<PayrollRecord>>;
    exportPerformanceReviews(): Promise<Array<PerformanceReview>>;
    exportTasks(): Promise<Array<Task>>;
    finalizePayrollMonth(month: MonthText): Promise<bigint>;
    generateMonthlyPayroll(month: MonthText): Promise<bigint>;
    getAttendanceByDate(date: DateText): Promise<Array<AttendanceRecord>>;
    getAttendanceByDateRange(employeeId: EmployeeId, fromDate: DateText, toDate: DateText): Promise<Array<AttendanceRecord>>;
    getAttendanceByEmployee(employeeId: EmployeeId): Promise<Array<AttendanceRecord>>;
    getAttendanceMonthlySummary(employeeId: EmployeeId, month: MonthText): Promise<MonthlySummary>;
    getCallerUserRole(): Promise<UserRole>;
    getCompanyWideDocuments(): Promise<Array<Document>>;
    getDashboardStats(today: DateText, thisMonth: MonthText): Promise<DashboardStats>;
    getDepartment(id: DepartmentId): Promise<Department | null>;
    getDepartmentEmployeeCounts(): Promise<Array<[DepartmentId, bigint]>>;
    getDocumentVersions(documentId: DocumentId): Promise<Array<DocumentVersion>>;
    getDocumentsByCategory(category: DocumentCategory): Promise<Array<Document>>;
    getDocumentsByEmployee(employeeId: EmployeeId): Promise<Array<Document>>;
    getEmployee(id: EmployeeId): Promise<Employee | null>;
    getExpiringSoonDocuments(today: DateText, withinDays: bigint): Promise<Array<Document>>;
    getLeaveBalance(employeeId: EmployeeId): Promise<Array<LeaveBalance>>;
    getLeaveRequestsByEmployee(employeeId: EmployeeId): Promise<Array<LeaveRequest>>;
    getOverdueTasks(today: DateText): Promise<Array<Task>>;
    getPayrollByMonth(month: MonthText): Promise<Array<PayrollRecord>>;
    getPayslip(employeeId: EmployeeId, month: MonthText): Promise<PayslipDetail | null>;
    getPendingLeaveRequests(): Promise<Array<LeaveRequest>>;
    getReviewsByCycle(cycleId: ReviewCycleId): Promise<Array<PerformanceReview>>;
    getReviewsByEmployee(employeeId: EmployeeId): Promise<Array<PerformanceReview>>;
    getSalaryHistory(employeeId: EmployeeId): Promise<Array<PayrollRecord>>;
    getSalaryStructure(employeeId: EmployeeId): Promise<SalaryStructure | null>;
    getTask(id: TaskId): Promise<Task | null>;
    getTaskComments(taskId: TaskId): Promise<Array<TaskComment>>;
    getTasksByAssignee(userId: UserId): Promise<Array<Task>>;
    getTasksByStatus(status: TaskStatus): Promise<Array<Task>>;
    getViewersByDepartment(departmentId: string): Promise<Array<ViewerInfo>>;
    importBackup(backup: BackupData): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    listBenchedEmployees(): Promise<Array<[Employee, BenchRecord]>>;
    listBenchedEmployeesPublic(): Promise<Array<EmployeePublicInfo>>;
    listDepartments(): Promise<Array<Department>>;
    listEmployees(): Promise<Array<Employee>>;
    listLeaveTypes(): Promise<Array<LeaveType>>;
    listReviewCycles(): Promise<Array<ReviewCycle>>;
    listTasks(): Promise<Array<Task>>;
    listViewerAccounts(): Promise<Array<ViewerInfo>>;
    markAttendance(input: AttendanceInput): Promise<bigint>;
    queryActivityLog(filter: ActivityLogFilter): Promise<Array<ActivityLogEntry>>;
    rejectLeaveRequest(requestId: LeaveRequestId, note: string | null): Promise<boolean>;
    restoreEmployee(id: EmployeeId): Promise<boolean>;
    savePin(hashedPin: Uint8Array): Promise<void>;
    saveSalaryStructure(s: SalaryStructure): Promise<void>;
    searchEmployees(filter: EmployeeFilter): Promise<Array<Employee>>;
    submitLeaveRequest(input: LeaveRequestInput): Promise<LeaveRequestId>;
    updateDepartment(id: DepartmentId, input: DepartmentInput): Promise<OpResult>;
    updateEmployee(id: EmployeeId, input: EmployeeInput): Promise<boolean>;
    updatePerformanceReview(id: PerformanceReviewId, input: PerformanceReviewInput): Promise<boolean>;
    updateTask(id: TaskId, input: TaskInput): Promise<boolean>;
    updateTaskStatus(id: TaskId, status: TaskStatus, completionNotes: string | null): Promise<boolean>;
    uploadDocument(input: DocumentInput): Promise<DocumentId>;
    upsertViewerAccount(input: ViewerAccountInput): Promise<OpResult>;
    verifyPin(hashedPin: Uint8Array): Promise<boolean>;
}
