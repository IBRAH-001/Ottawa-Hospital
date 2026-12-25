"use strict";

const today = new Date();
const isoDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
const shiftDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return isoDate(date);
};
const dateLabel = (date, options = { month: "short", day: "numeric" }) =>
  new Intl.DateTimeFormat("en", options).format(new Date(`${date}T12:00:00`));
const dateFromIso = (value) => new Date(`${value}T12:00:00`);
const initials = (name) => name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

const staff = [
  { id: "D-104", name: "Dr. Maya Patel", role: "Cardiologist", department: "Cardiology", color: "avatar-blue", available: true },
  { id: "D-108", name: "Dr. Ethan Brooks", role: "Primary Care", department: "Family Medicine", color: "avatar-green", available: true },
  { id: "D-112", name: "Dr. Sofia Chen", role: "Pediatrician", department: "Pediatrics", color: "avatar-pink", available: true },
  { id: "D-116", name: "Dr. Noah Williams", role: "Orthopedic Surgeon", department: "Orthopedics", color: "avatar-amber", available: false },
  { id: "N-203", name: "Nurse Olivia James", role: "Registered Nurse", department: "Emergency", color: "avatar-teal", available: true },
  { id: "N-207", name: "Nurse Liam Garcia", role: "Registered Nurse", department: "Family Medicine", color: "avatar-lilac", available: true }
];
const patients = [
  { id: "PT-1001", name: "Ava Thompson", dob: "1988-04-18", phone: "(555) 014-2281", email: "ava.thompson@example.test", lastVisit: shiftDate(-2), color: "avatar-pink" },
  { id: "PT-1002", name: "Noah Williams", dob: "1975-11-02", phone: "(555) 013-7042", email: "noah.williams@example.test", lastVisit: shiftDate(-8), color: "avatar-blue" },
  { id: "PT-1003", name: "Isabella Martinez", dob: "1994-07-26", phone: "(555) 018-3941", email: "isabella.martinez@example.test", lastVisit: shiftDate(-15), color: "avatar-amber" },
  { id: "PT-1004", name: "Liam Johnson", dob: "2012-02-14", phone: "(555) 010-6683", email: "liam.johnson@example.test", lastVisit: shiftDate(-1), color: "avatar-green" },
  { id: "PT-1005", name: "Sophia Davis", dob: "1963-09-09", phone: "(555) 017-4920", email: "sophia.davis@example.test", lastVisit: shiftDate(-21), color: "avatar-lilac" },
  { id: "PT-1006", name: "Mason Wilson", dob: "2001-12-30", phone: "(555) 011-8367", email: "mason.wilson@example.test", lastVisit: shiftDate(-5), color: "avatar-teal" },
  { id: "PT-1007", name: "Amelia Brown", dob: "1982-06-11", phone: "(555) 015-2749", email: "amelia.brown@example.test", lastVisit: shiftDate(-32), color: "avatar-purple" }
];
const appointmentSeeds = [
  { patientId: "PT-1001", staffId: "D-104", dateOffset: 0, time: "09:00", type: "Follow-up", status: "Checked in" },
  { patientId: "PT-1003", staffId: "D-108", dateOffset: 0, time: "09:30", type: "Consultation", status: "Scheduled" },
  { patientId: "PT-1004", staffId: "D-112", dateOffset: 0, time: "10:15", type: "Wellness visit", status: "Scheduled" },
  { patientId: "PT-1002", staffId: "D-104", dateOffset: 0, time: "11:00", type: "Follow-up", status: "Scheduled" },
  { patientId: "PT-1006", staffId: "D-116", dateOffset: 0, time: "13:30", type: "Consultation", status: "Scheduled" },
  { patientId: "PT-1005", staffId: "D-108", dateOffset: 1, time: "08:45", type: "Wellness visit", status: "Scheduled" },
  { patientId: "PT-1007", staffId: "D-112", dateOffset: 1, time: "10:00", type: "Consultation", status: "Scheduled" },
  { patientId: "PT-1001", staffId: "D-104", dateOffset: 2, time: "14:00", type: "Follow-up", status: "Scheduled" }
];
let appointments = appointmentSeeds.map((item, index) => ({
  ...item,
  id: `AP-${2401 + index}`,
  date: shiftDate(item.dateOffset),
  durationMinutes: 30,
  token: index + 1,
  bookingMethod: "Online",
  reminder: "None"
}));
let appointmentCalendarDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
let appointmentCalendarView = "week";
let appointmentSlotMinutes = 30;
let appointmentDoctorFilter = "";
let appointmentDepartmentFilter = "";
let moduleCalendarView = "week";
let portalCalendarPatientId = patients[0].id;
let moduleCalendarDepartmentFilter = "";
let moduleCalendarRoomFilter = "";
let expandedCalendarReturnPoint = null;
let activities = [
  { icon: "＋", kind: "blue", text: "<strong>New patient registered</strong>", detail: "Ava Thompson · PT-1001", time: "Today, 8:42 AM" },
  { icon: "✓", kind: "green", text: "<strong>Appointment checked in</strong>", detail: "Ava Thompson · Cardiology", time: "Today, 9:02 AM" },
  { icon: "◷", kind: "orange", text: "<strong>Appointment scheduled</strong>", detail: "Mason Wilson · Orthopedics", time: "Yesterday, 4:18 PM" },
  { icon: "▤", kind: "violet", text: "<strong>Patient profile updated</strong>", detail: "Noah Williams · Contact details", time: "Yesterday, 2:36 PM" }
];
const edRooms = ["Bay 01", "Bay 02", "Bay 03", "Bay 04"];
const demoArrival = (id, name, concern, arrivalBy, priority, status, minutesAgo, room = "") => ({
  id,
  name,
  concern,
  arrivalBy,
  priority,
  status,
  room,
  arrivedAt: new Date(Date.now() - minutesAgo * 60_000)
});
let edArrivals = [
  demoArrival("ED-5011", "Casey Morgan", "Fictional demo concern", "Walk-in", "Priority 2", "Admitted", 24),
  demoArrival("ED-5012", "Taylor Reed", "Fictional demo concern", "Ambulance", "Priority 1", "Triage", 15, "Bay 02"),
  demoArrival("ED-5013", "Jamie Parker", "Fictional demo concern", "Walk-in", "Priority 4", "Waiting", 9),
  demoArrival("ED-5014", "Alex Rivera", "Fictional demo concern", "Walk-in", "Priority 3", "Waiting", 4)
];
const inpatientBeds = [
  { id: "Ward A-01", unit: "Medical" },
  { id: "Ward A-02", unit: "Medical" },
  { id: "Ward A-03", unit: "Medical" },
  { id: "Ward B-01", unit: "Surgical" },
  { id: "Ward B-02", unit: "Surgical" },
  { id: "Ward B-03", unit: "Surgical" }
];
let admissions = [
  { id: "ADM-8200", patientId: "PT-1007", patientName: "Amelia Brown", source: "Patient directory", sourceId: "PT-1007", service: "Medical", bed: "", status: "Discharged", admittedAt: new Date(Date.now() - 30 * 60 * 60_000), dischargedAt: new Date(Date.now() - 6 * 60 * 60_000) },
  { id: "ADM-8201", patientId: "PT-1005", patientName: "Sophia Davis", source: "Patient directory", sourceId: "PT-1005", service: "Medical", bed: "Ward A-01", status: "Admitted", admittedAt: new Date(Date.now() - 7 * 60 * 60_000) },
  { id: "ADM-8202", patientId: "ED-5011", patientName: "Casey Morgan", source: "Emergency department", sourceId: "ED-5011", service: "Medical", bed: "Ward A-02", status: "Admitted", admittedAt: new Date(Date.now() - 4 * 60 * 60_000) },
  { id: "ADM-8203", patientId: "PT-1002", patientName: "Noah Williams", source: "Patient directory", sourceId: "PT-1002", service: "Surgical", bed: "Ward B-01", status: "Transfer pending", admittedAt: new Date(Date.now() - 2 * 60 * 60_000) }
];
const admissionStatuses = ["Admitted", "Transfer pending", "Discharged"];
const nursingStatuses = ["Open", "In progress", "Completed", "Cancelled"];
let nursingTasks = [
  { id: "NUR-9001", admissionId: "ADM-8201", patientName: "Sophia Davis", task: "Routine observation round (demo)", nurseId: "N-203", status: "Open", createdAt: new Date(Date.now() - 45 * 60_000) },
  { id: "NUR-9002", admissionId: "ADM-8202", patientName: "Casey Morgan", task: "Comfort check (demo)", nurseId: "N-207", status: "In progress", createdAt: new Date(Date.now() - 28 * 60_000) },
  { id: "NUR-9003", admissionId: "ADM-8203", patientName: "Noah Williams", task: "Shift handover check (demo)", nurseId: "N-203", status: "Completed", createdAt: new Date(Date.now() - 70 * 60_000) }
];
let handoverMessages = [
  { id: "HO-9301", fromId: "N-203", toId: "N-207", message: "Demo handover complete; fictional ward tasks reviewed.", createdAt: new Date(Date.now() - 32 * 60_000) }
];
const labStatuses = ["Ordered", "Collected", "Processing", "Complete", "Cancelled"];
let labOrders = [
  { id: "LAB-7101", sampleId: "SMP-LAB-7101", patientId: "PT-1001", test: "Complete blood count (demo)", specimen: "Blood sample", requester: "Dr. Maya Patel", status: "Processing", result: "", scheduledAt: shiftDate(1), scheduledTime: "08:30", orderedAt: new Date(Date.now() - 36 * 60_000) },
  { id: "LAB-7102", sampleId: "SMP-LAB-7102", patientId: "PT-1003", test: "Basic metabolic panel (demo)", specimen: "Blood sample", requester: "Dr. Ethan Brooks", status: "Ordered", result: "", scheduledAt: shiftDate(2), scheduledTime: "09:30", orderedAt: new Date(Date.now() - 22 * 60_000) },
  { id: "LAB-7103", sampleId: "SMP-LAB-7103", patientId: "PT-1004", test: "Urinalysis (demo)", specimen: "Urine sample", requester: "Dr. Sofia Chen", status: "Collected", result: "", scheduledAt: shiftDate(0), scheduledTime: "10:30", orderedAt: new Date(Date.now() - 18 * 60_000) },
  { id: "LAB-7104", sampleId: "SMP-LAB-7104", patientId: "PT-1002", test: "Lipid panel (demo)", specimen: "Blood sample", requester: "Dr. Maya Patel", status: "Complete", result: "Fictional result placeholder.", scheduledAt: shiftDate(0), scheduledTime: "11:00", orderedAt: new Date(Date.now() - 95 * 60_000) }
];
const moduleCatalog = [
  {
    id: "records", group: "Clinical care", icon: "▤", title: "Medical records", description: "Session-only history, allergy, diagnosis, procedure, and immunization notes.",
    prefix: "MR", notice: "Fictional record-keeping examples only. Do not use these notes for diagnosis or treatment.",
    fields: [
      { id: "patientId", label: "Patient", source: "patients", required: true },
      { id: "recordType", label: "Record type", type: "select", options: ["History", "Allergy", "Diagnosis", "Past procedure", "Immunization", "Consent record"], required: true },
      { id: "summary", label: "Fictional summary", type: "textarea", required: true, full: true },
      { id: "recordedBy", label: "Recorded by", source: "staff", required: true },
      { id: "date", label: "Date", type: "date", required: true }
    ],
    rows: [{ patientId: "PT-1001", recordType: "History", summary: "Fictional demo history placeholder; not clinical guidance.", recordedBy: "D-108", date: shiftDate(0) }]
  },
  {
    id: "availability", group: "Clinical care", icon: "◷", title: "Doctor calendars & availability", description: "Manage weekday clinic hours and availability for demo appointment booking.",
    prefix: "CAL", notice: "Availability is a fictional weekly schedule. It does not connect to provider calendars or send reminders.",
    fields: [
      { id: "staffId", label: "Doctor", source: "doctors", required: true },
      { id: "weekday", label: "Weekday", type: "select", options: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], required: true },
      { id: "startTime", label: "Start time", type: "time", required: true },
      { id: "endTime", label: "End time", type: "time", required: true },
      { id: "status", label: "Availability", type: "select", options: ["Available", "Unavailable"], required: true }
    ],
    statusField: "status",
    rows: staff.filter((person) => person.id.startsWith("D-")).flatMap((person) =>
      ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((weekday) => ({
        staffId: person.id,
        weekday,
        startTime: "08:00",
        endTime: "17:00",
        status: person.available ? "Available" : "Unavailable"
      }))
    )
  },
  {
    id: "opd", group: "Clinical care", icon: "✚", title: "OPD consultations", description: "Outpatient consultation notes, demo prescriptions, and follow-up dates.",
    prefix: "OPD", notice: "Notes and prescription text are fictional. This workflow does not issue a valid prescription or provide care guidance.",
    fields: [
      { id: "patientId", label: "Patient", source: "patients", required: true },
      { id: "providerId", label: "Provider", source: "staff", required: true },
      { id: "consultation", label: "Demo consultation note", type: "textarea", required: true, full: true },
      { id: "prescription", label: "Demo prescription summary", type: "textarea", full: true },
      { id: "followUp", label: "Follow-up date", type: "date" },
      { id: "status", label: "Status", type: "select", options: ["Draft", "Completed", "Follow-up scheduled"], required: true }
    ],
    statusField: "status",
    rows: [{ patientId: "PT-1003", providerId: "D-108", consultation: "Fictional consultation placeholder.", prescription: "No medication directions; demo only.", followUp: shiftDate(14), status: "Completed" }]
  },
  {
    id: "nursing-records", group: "Clinical care", icon: "✓", title: "Nursing notes & vitals", description: "Record fictional observation values, nursing notes, and care-plan tasks.",
    prefix: "NR", notice: "All measurements and notes must be fictional. This demo does not interpret observations or generate care instructions.",
    fields: [
      { id: "patientId", label: "Patient", source: "patients", required: true },
      { id: "entryType", label: "Entry type", type: "select", options: ["Vitals (demo)", "Nursing note", "Care-plan task"], required: true },
      { id: "observations", label: "Fictional values or note", type: "textarea", required: true, full: true },
      { id: "nurseId", label: "Nurse", source: "nurses", required: true },
      { id: "date", label: "Date", type: "date", required: true }
    ],
    rows: [{ patientId: "PT-1005", entryType: "Care-plan task", observations: "Routine demo observation; not a care instruction.", nurseId: "N-203", date: shiftDate(0) }]
  },
  {
    id: "icu", group: "Clinical care", icon: "✚", title: "Critical care monitoring", description: "Track fictional ICU bed assignments, monitor checks, and non-clinical workflow alerts.",
    prefix: "ICU", notice: "Monitoring data and alerts are simulated only. This screen does not monitor devices, calculate risk, or support critical-care decisions.",
    fields: [
      { id: "patientId", label: "Patient", source: "patients", required: true },
      { id: "bed", label: "Demo ICU bed", type: "select", options: ["ICU-01", "ICU-02", "ICU-03", "ICU-04"], required: true },
      { id: "monitor", label: "Monitor check", type: "select", options: ["Not checked", "Checked (demo)", "Service review requested"], required: true },
      { id: "workflowAlert", label: "Workflow alert", type: "select", options: ["None", "Review task (demo)", "Equipment check (demo)"], required: true },
      { id: "note", label: "Fictional workflow note", type: "textarea", full: true },
      { id: "status", label: "Bed status", type: "select", options: ["Occupied (demo)", "Available (demo)", "Cleaning (demo)"], required: true }
    ],
    statusField: "status",
    rows: [{ patientId: "PT-1005", bed: "ICU-01", monitor: "Checked (demo)", workflowAlert: "Equipment check (demo)", note: "Fictional example; not a clinical observation.", status: "Occupied (demo)" }]
  },
  {
    id: "theatre", group: "Clinical care", icon: "▣", title: "Operation theatre", description: "Schedule fictional procedures, surgeons, theatre rooms, and checklist status.",
    prefix: "OT", notice: "Surgery and checklist examples are simulations only, not operative planning or clinical documentation.",
    fields: [
      { id: "patientId", label: "Patient", source: "patients", required: true },
      { id: "procedure", label: "Demo procedure", required: true },
      { id: "surgeonId", label: "Surgeon", source: "surgeons", required: true },
      { id: "room", label: "Theatre room", type: "select", options: ["Theatre 1", "Theatre 2", "Theatre 3"], required: true },
      { id: "scheduledAt", label: "Surgery date", type: "date", required: true },
      { id: "startTime", label: "Start time", type: "time", required: true },
      { id: "durationMinutes", label: "Procedure duration", type: "select", options: ["30", "60", "90", "120"], required: true },
      { id: "turnaroundMinutes", label: "Room turnaround", type: "select", options: ["15", "30", "45", "60"], required: true },
      { id: "team", label: "Demo theatre team", required: true },
      { id: "preOp", label: "Pre-op checklist note", type: "textarea", full: true },
      { id: "anesthesia", label: "Anesthesia note", type: "textarea", full: true },
      { id: "postOp", label: "Post-op note", type: "textarea", full: true },
      { id: "status", label: "Checklist status", type: "select", options: ["Scheduled", "Pre-op demo", "In progress", "Post-op demo", "Complete", "Cancelled"], required: true }
    ],
    statusField: "status",
    rows: [{ patientId: "PT-1002", procedure: "Fictional procedure", surgeonId: "D-116", room: "Theatre 1", scheduledAt: shiftDate(3), startTime: "09:00", durationMinutes: "60", turnaroundMinutes: "30", team: "Demo team A", status: "Scheduled" }]
  },
  {
    id: "radiology", group: "Diagnostic services", icon: "⌕", title: "Radiology", description: "Track demo imaging orders and fictional radiologist reports.",
    prefix: "RAD", notice: "No images are stored or interpreted. Reports are fictional placeholders and must not be used for diagnosis or treatment.",
    fields: [
      { id: "patientId", label: "Patient", source: "patients", required: true },
      { id: "study", label: "Demo imaging study", required: true },
      { id: "modality", label: "Modality", type: "select", options: ["X-ray (demo)", "Ultrasound (demo)", "CT (demo)", "MRI (demo)"], required: true },
      { id: "scheduledAt", label: "Scheduled date", type: "date", required: true },
      { id: "scheduledTime", label: "Scheduled time", type: "time", required: true },
      { id: "requestedBy", label: "Requested by", source: "staff", required: true },
      { id: "report", label: "Fictional report summary", type: "textarea", full: true },
      { id: "status", label: "Status", type: "select", options: ["Ordered", "Scheduled", "In progress", "Report ready", "Cancelled"], required: true }
    ],
    statusField: "status",
    rows: [{ patientId: "PT-1001", study: "Demo imaging study", modality: "X-ray (demo)", scheduledAt: shiftDate(2), scheduledTime: "11:00", requestedBy: "D-104", report: "Fictional report placeholder.", status: "Scheduled" }]
  },
  {
    id: "pharmacy", group: "Diagnostic services", icon: "✚", title: "Pharmacy & prescriptions", description: "Track demo medicine stock, batches, expiry dates, and dispensing status.",
    prefix: "RX", notice: "Medication names, stock, and dispensing are fictional. No prescription is issued; no drug interaction checks are performed.",
    fields: [
      { id: "medicine", label: "Demo medicine", required: true },
      { id: "batch", label: "Batch number", required: true },
      { id: "quantity", label: "Units in stock", type: "number", min: "0", required: true },
      { id: "expires", label: "Expiry date", type: "date", required: true },
      { id: "supplier", label: "Demo supplier", required: true },
      { id: "status", label: "Stock / dispensing status", type: "select", options: ["In stock", "Low stock", "Expiring soon", "Dispensed", "Expired", "On hold"], required: true }
    ],
    statusField: "status",
    rows: [{ medicine: "Demo medication A", batch: "DEMO-2401", quantity: "24", expires: shiftDate(180), supplier: "Example supplier", status: "In stock" }]
  },
  {
    id: "blood-bank", group: "Diagnostic services", icon: "◉", title: "Blood bank", description: "Track fictional donor references, component stock, cross-match requests, and issue status.",
    prefix: "BB", notice: "Inventory and matching details are fictional simulations. Never use this screen to manage real blood products or transfusions.",
    fields: [
      { id: "donorRef", label: "Fictional donor reference", required: true },
      { id: "bloodGroup", label: "Blood group", type: "select", options: ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"], required: true },
      { id: "component", label: "Component", type: "select", options: ["Red cells (demo)", "Plasma (demo)", "Platelets (demo)"], required: true },
      { id: "units", label: "Units", type: "number", min: "0", required: true },
      { id: "expires", label: "Expiry date", type: "date", required: true },
      { id: "status", label: "Status", type: "select", options: ["Available", "Cross-match requested", "Issued (demo)", "Quarantined", "Expired"], required: true }
    ],
    statusField: "status",
    rows: [{ donorRef: "DONOR-DEMO-01", bloodGroup: "O+", component: "Red cells (demo)", units: "2", expires: shiftDate(21), status: "Available" }]
  },
  {
    id: "billing", group: "Finance", icon: "$", title: "Billing & payments", description: "Create demo invoices, record payment methods, deposits, and refunds.",
    prefix: "INV", notice: "Amounts are illustrative only. This demo does not process payments, issue receipts, or create financial obligations.",
    fields: [
      { id: "patientId", label: "Patient", source: "patients", required: true },
      { id: "transactionType", label: "Transaction type", type: "select", options: ["OPD", "IPD", "Package", "Service", "Accounts payable", "Accounts receivable", "Expense"], required: true },
      { id: "service", label: "Service / package / description", required: true },
      { id: "department", label: "Department", required: true },
      { id: "amount", label: "Demo amount", type: "number", min: "0", step: "0.01", required: true },
      { id: "paymentMethod", label: "Payment method", type: "select", options: ["Unpaid", "Cash (demo)", "Card (demo)", "Insurance (demo)", "Deposit (demo)", "Refund (demo)"], required: true },
      { id: "status", label: "Invoice status", type: "select", options: ["Draft", "Pending", "Partially paid", "Paid (demo)", "Refunded (demo)", "Claimed"], required: true }
    ],
    statusField: "status",
    rows: [{ patientId: "PT-1001", transactionType: "OPD", service: "Outpatient visit (demo)", department: "Cardiology", amount: "125.00", paymentMethod: "Unpaid", status: "Pending" }]
  },
  {
    id: "insurance", group: "Finance", icon: "▧", title: "Insurance claims", description: "Track fictional insurers, pre-authorization, claims, and review status.",
    prefix: "CLM", notice: "Insurer names and claims are fictitious. No eligibility check or claim is sent to an insurer.",
    fields: [
      { id: "patientId", label: "Patient", source: "patients", required: true },
      { id: "insurer", label: "Demo insurer", required: true },
      { id: "claimRef", label: "Claim reference", required: true },
      { id: "amount", label: "Demo claim amount", type: "number", min: "0", step: "0.01", required: true },
      { id: "authorization", label: "Pre-authorization", type: "select", options: ["Not requested", "Requested", "Approved (demo)", "Denied (demo)"], required: true },
      { id: "status", label: "Claim status", type: "select", options: ["Draft", "Submitted (demo)", "Under review", "Approved (demo)", "Denied (demo)", "Paid (demo)"], required: true }
    ],
    statusField: "status",
    rows: [{ patientId: "PT-1001", insurer: "Example Health Plan", claimRef: "CLAIM-DEMO-01", amount: "125.00", authorization: "Approved (demo)", status: "Under review" }]
  },
  {
    id: "reports", group: "Finance", icon: "▥", title: "Reports & analytics", description: "Create exportable report snapshots for appointments, admissions, beds, and revenue demos.",
    prefix: "RPT", notice: "Report values are derived from fictional session data and are not operational or financial advice.",
    fields: [
      { id: "reportType", label: "Report", type: "select", options: ["Appointments", "Admissions & occupancy", "Revenue (demo)", "Department activity", "Custom snapshot"], required: true },
      { id: "period", label: "Reporting period", type: "select", options: ["Today", "This week", "This month", "Custom"], required: true },
      { id: "preparedBy", label: "Prepared by", source: "staff", required: true },
      { id: "summary", label: "Notes", type: "textarea", full: true },
      { id: "status", label: "Status", type: "select", options: ["Ready to export", "Draft"], required: true }
    ],
    statusField: "status",
    rows: [{ reportType: "Appointments", period: "Today", preparedBy: "D-108", summary: "Fictional session snapshot; refresh to reset.", status: "Ready to export" }]
  },
  {
    id: "staffing", group: "People & resources", icon: "♙", title: "Staff, shifts & payroll", description: "Manage staff details, credentials, shifts, attendance, leave, and payroll status.",
    prefix: "HR", notice: "Staff and payroll examples are fictional. This workspace does not verify credentials or process payroll.",
    fields: [
      { id: "staffId", label: "Staff member", source: "staff", required: true },
      { id: "department", label: "Department", required: true },
      { id: "shift", label: "Shift", type: "select", options: ["Day", "Evening", "Night", "On call", "Leave"], required: true },
      { id: "shiftDate", label: "Shift date", type: "date", required: true },
      { id: "startTime", label: "Shift start", type: "time", required: true },
      { id: "endTime", label: "Shift end", type: "time", required: true },
      { id: "attendance", label: "Attendance / leave", type: "select", options: ["Scheduled", "Present (demo)", "Absent (demo)", "Leave requested", "Leave approved (demo)"], required: true },
      { id: "credentialExpiry", label: "Credential / license review date", type: "date" },
      { id: "payroll", label: "Payroll", type: "select", options: ["Pending", "Reviewed (demo)", "Processed (demo)"], required: true }
    ],
    rows: [
      { staffId: "D-104", department: "Cardiology", shift: "Day", shiftDate: shiftDate(0), startTime: "08:00", endTime: "16:00", attendance: "Present (demo)", credentialExpiry: shiftDate(90), payroll: "Pending" },
      { staffId: "N-203", department: "Emergency", shift: "Evening", shiftDate: shiftDate(0), startTime: "16:00", endTime: "23:00", attendance: "Scheduled", credentialExpiry: shiftDate(120), payroll: "Pending" },
      { staffId: "N-207", department: "Family Medicine", shift: "On call", shiftDate: shiftDate(1), startTime: "08:00", endTime: "20:00", attendance: "Scheduled", credentialExpiry: shiftDate(90), payroll: "Pending" },
      { staffId: "D-112", department: "Pediatrics", shift: "Leave", shiftDate: shiftDate(2), startTime: "08:00", endTime: "17:00", attendance: "Leave approved (demo)", credentialExpiry: shiftDate(180), payroll: "Pending" }
    ]
  },
  {
    id: "inventory", group: "People & resources", icon: "▤", title: "Inventory & procurement", description: "Track medical supplies, reorder thresholds, purchase requests, and vendors.",
    prefix: "PO", notice: "Quantities and procurement records are fictional; no purchase orders are submitted.",
    fields: [
      { id: "item", label: "Supply / equipment", required: true },
      { id: "category", label: "Category", type: "select", options: ["Medical supply", "Protective equipment", "Equipment", "Office"], required: true },
      { id: "onHand", label: "On hand", type: "number", min: "0", required: true },
      { id: "reorderAt", label: "Reorder at", type: "number", min: "0", required: true },
      { id: "vendor", label: "Demo vendor", required: true },
      { id: "status", label: "Order status", type: "select", options: ["In stock", "Reorder needed", "Requested (demo)", "Ordered (demo)", "Received (demo)"], required: true }
    ],
    statusField: "status",
    rows: [{ item: "Demo examination gloves", category: "Medical supply", onHand: "42", reorderAt: "20", vendor: "Example Medical Supply", status: "In stock" }]
  },
  {
    id: "assets", group: "People & resources", icon: "⚙", title: "Assets & equipment", description: "Schedule fictional maintenance and calibration reviews and track service history.",
    prefix: "AST", notice: "Equipment schedules and calibration records are examples only; no device status is verified.",
    fields: [
      { id: "asset", label: "Asset", required: true },
      { id: "location", label: "Location", required: true },
      { id: "maintenanceDate", label: "Next maintenance", type: "date", required: true },
      { id: "calibrationDate", label: "Calibration review", type: "date" },
      { id: "serviceNote", label: "Demo service note", type: "textarea", full: true },
      { id: "status", label: "Status", type: "select", options: ["In service (demo)", "Maintenance due", "Under maintenance", "Retired (demo)"], required: true }
    ],
    statusField: "status",
    rows: [{ asset: "Demo monitor A-01", location: "Ward A", maintenanceDate: shiftDate(30), calibrationDate: shiftDate(45), serviceNote: "Example maintenance entry.", status: "In service (demo)" }]
  },
  {
    id: "facilities", group: "People & resources", icon: "⌂", title: "Facilities, laundry & dietary", description: "Assign housekeeping and laundry tasks and track fictional meal-service requests.",
    prefix: "FAC", notice: "Facility and meal requests are demo workflow examples. Do not enter patient-specific dietary instructions.",
    fields: [
      { id: "taskType", label: "Task type", type: "select", options: ["Housekeeping", "Laundry", "Dietary service"], required: true },
      { id: "location", label: "Area / location", required: true },
      { id: "task", label: "Demo task", type: "textarea", required: true, full: true },
      { id: "assignedTo", label: "Assigned staff", source: "staff", required: true },
      { id: "dueDate", label: "Due date", type: "date", required: true },
      { id: "status", label: "Status", type: "select", options: ["Open", "In progress", "Complete", "Cancelled"], required: true }
    ],
    statusField: "status",
    rows: [{ taskType: "Housekeeping", location: "Outpatient waiting area", task: "Routine demo clean", assignedTo: "N-207", dueDate: shiftDate(0), status: "Open" }]
  },
  {
    id: "waste", group: "People & resources", icon: "♲", title: "Biomedical waste", description: "Track fictional waste categories, collection points, and pickup completion.",
    prefix: "BMW", notice: "Waste records are illustrative only and do not replace local safety or disposal procedures.",
    fields: [
      { id: "category", label: "Waste category", type: "select", options: ["General (demo)", "Recyclable (demo)", "Biomedical (demo)", "Sharps container (demo)"], required: true },
      { id: "location", label: "Collection point", required: true },
      { id: "quantity", label: "Demo quantity", type: "number", min: "0", required: true },
      { id: "pickupDate", label: "Pickup date", type: "date", required: true },
      { id: "status", label: "Status", type: "select", options: ["Awaiting pickup", "Collected (demo)", "Review needed"], required: true }
    ],
    statusField: "status",
    rows: [{ category: "General (demo)", location: "Ward A collection point", quantity: "1", pickupDate: shiftDate(0), status: "Awaiting pickup" }]
  },
  {
    id: "holidays", group: "Administration", icon: "☆", title: "Hospital holidays", description: "Add fictional hospital closure dates to the scheduling calendar.",
    prefix: "HOL", notice: "Holiday records are session-only examples. They block new demo appointments and theatre bookings on the selected date.",
    fields: [
      { id: "name", label: "Holiday name", required: true },
      { id: "date", label: "Date", type: "date", required: true },
      { id: "department", label: "Department", type: "select", options: ["All departments", "Cardiology", "Emergency", "Family Medicine", "Pediatrics", "Surgery", "Radiology"], required: true },
      { id: "status", label: "Status", type: "select", options: ["Closed", "Open (demo)"], required: true }
    ],
    statusField: "status",
    rows: []
  },
  {
    id: "portal", group: "Patient services", icon: "▣", title: "Patient portal", description: "Prepare demo portal items for appointments, reports, prescriptions, and bills.",
    prefix: "PORT", notice: "This is not a patient login or secure portal. Release statuses are simulated and do not control access.",
    fields: [
      { id: "patientId", label: "Patient", source: "patients", required: true },
      { id: "itemType", label: "Portal item", type: "select", options: ["Appointment", "Follow-up", "Lab test", "Imaging scan", "Report (demo)", "Prescription (demo)", "Bill (demo)"], required: true },
      { id: "reference", label: "Demo reference", required: true },
      { id: "availableDate", label: "Available date", type: "date", required: true },
      { id: "status", label: "Portal status", type: "select", options: ["Draft", "Available (demo)", "Viewed (demo)", "Withdrawn"], required: true }
    ],
    statusField: "status",
    rows: [{ patientId: "PT-1001", itemType: "Appointment", reference: "AP-2401", availableDate: shiftDate(0), status: "Available (demo)" }]
  },
  {
    id: "feedback", group: "Patient services", icon: "♡", title: "Feedback & complaints", description: "Log fictional patient feedback, complaints, and follow-up status.",
    prefix: "FDB", notice: "Feedback entries are fictional and session-only. Do not include identifying or sensitive information.",
    fields: [
      { id: "patientId", label: "Patient (optional)", source: "patients" },
      { id: "topic", label: "Topic", type: "select", options: ["Appointment", "Facilities", "Billing", "Other"], required: true },
      { id: "message", label: "Fictional feedback", type: "textarea", required: true, full: true },
      { id: "status", label: "Follow-up status", type: "select", options: ["New", "Reviewing", "Resolved (demo)"], required: true }
    ],
    statusField: "status",
    rows: [{ patientId: "PT-1003", topic: "Facilities", message: "Fictional demo feedback example.", status: "New" }]
  },
  {
    id: "access", group: "Administration", icon: "♙", title: "Users & role permissions", description: "Review example staff roles and permission sets for the prototype.",
    prefix: "USR", notice: "Role assignments are illustrative only. This prototype has no login, identity verification, or access enforcement.",
    fields: [
      { id: "staffId", label: "Staff member", source: "staff", required: true },
      { id: "role", label: "Demo role", type: "select", options: ["Administrator", "Doctor", "Nurse", "Receptionist", "Pharmacist", "Laboratory staff"], required: true },
      { id: "permissions", label: "Example permissions", type: "textarea", required: true, full: true },
      { id: "status", label: "Account state", type: "select", options: ["Active (demo)", "Inactive (demo)"], required: true }
    ],
    rows: [{ staffId: "D-104", role: "Doctor", permissions: "View fictional patient records; create demo notes.", status: "Active (demo)" }]
  }
];
const moduleRecords = Object.fromEntries(moduleCatalog.map((module) => [
  module.id,
  { next: module.rows.length + 1, rows: module.rows.map((values, index) => ({ id: `${module.prefix}-${String(index + 1).padStart(4, "0")}`, values: { ...values } })) }
]));
let selectedModuleId = "";
let moduleSearchQuery = "";
let currentPage = "dashboard";
let sequence = 1008;
let edSequence = 5015;
let labSequence = 7105;
let admissionSequence = 8204;
let nursingSequence = 9004;
let handoverSequence = 9302;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const patientById = (id) => patients.find((patient) => patient.id === id);
const staffById = (id) => staff.find((person) => person.id === id);
const formatTime = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`;
};
const sortAppointments = (items) => [...items].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
const statusClass = (status) => `status-${status.toLowerCase().replace(/\s+/g, "-")}`;

function setDateLabels() {
  $("#today-label").textContent = new Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric" }).format(today);
  $("#date-greeting").textContent = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(today).toUpperCase();
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  const toggle = $("#theme-toggle");
  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.setAttribute("aria-label", `Enable ${isDark ? "light" : "dark"} mode`);
  toggle.title = `Switch to ${isDark ? "light" : "dark"} mode`;
  $(".theme-toggle-icon", toggle).textContent = isDark ? "☀" : "☾";
  $(".theme-toggle-label", toggle).textContent = isDark ? "Light mode" : "Dark mode";
  $('meta[name="theme-color"]').content = isDark ? "#080f1d" : "#f5f7fb";
}

function loadTheme() {
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("clarity-theme") === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Could not read the saved theme preference.", error);
  }
  applyTheme(savedTheme);
}

$("#theme-toggle").addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("clarity-theme", nextTheme);
  } catch (error) {
    console.error("Could not save the theme preference.", error);
  }
});

function appointmentRow(appointment, dashboard = false) {
  const patient = patientById(appointment.patientId);
  const provider = staffById(appointment.staffId);
  if (!patient || !provider) return "";
  const appointmentDate = appointment.date === isoDate(today) ? "Today" : dateLabel(appointment.date, { month: "short", day: "numeric" });
  return `<tr>
    <td>${dashboard ? escapeHtml(formatTime(appointment.time)) : `<strong>${escapeHtml(appointmentDate)}</strong><div class="patient-meta">${escapeHtml(formatTime(appointment.time))}</div>`}</td>
    <td><div class="patient-cell"><span class="avatar ${patient.color}">${escapeHtml(initials(patient.name))}</span><span><span class="patient-name">${escapeHtml(patient.name)}</span><span class="patient-meta">${dashboard ? escapeHtml(patient.id) : `Token ${escapeHtml(appointment.token ?? "—")} · ${escapeHtml(appointment.bookingMethod ?? "Online")}`}</span>${!dashboard && appointment.reminder && appointment.reminder !== "None" ? `<span class="patient-meta">Reminder: ${escapeHtml(appointment.reminder)} (demo)</span>` : ""}</span></div></td>
    <td><div class="provider-cell"><span class="avatar ${provider.color}">${escapeHtml(initials(provider.name))}</span><span>${escapeHtml(provider.name)}</span></div></td>
    ${dashboard
      ? `<td><span class="visit-tag">${escapeHtml(appointment.type)}</span></td><td><span class="status-pill ${statusClass(appointment.status)}">${escapeHtml(appointment.status)}</span></td>`
      : `<td>${escapeHtml(provider.department)}</td><td><span class="visit-tag">${escapeHtml(appointment.type)}</span></td><td><select class="appointment-status-select" data-appointment-status="${escapeHtml(appointment.id)}" aria-label="Change status for ${escapeHtml(patient.name)}">${["Scheduled", "Checked in", "Completed", "Cancelled", "No-show"].map((status) => `<option${status === appointment.status ? " selected" : ""}>${status}</option>`).join("")}</select></td>`
    }
  </tr>`;
}

function renderDashboard() {
  const todayAppointments = sortAppointments(appointments.filter((appointment) => appointment.date === isoDate(today)));
  const recentDischarges = admissions
    .filter((admission) => admission.status === "Discharged")
    .sort((a, b) => (b.dischargedAt?.getTime() ?? b.admittedAt.getTime()) - (a.dischargedAt?.getTime() ?? a.admittedAt.getTime()));
  $("#stat-patients").textContent = patients.length;
  $("#stat-appointments").textContent = todayAppointments.length;
  $("#stat-team").textContent = staff.length;
  $("#stat-pending").textContent = todayAppointments.filter((appointment) => appointment.status === "Scheduled").length;
  $("#patient-count").textContent = patients.length;
  $("#dashboard-appointments").innerHTML = todayAppointments.slice(0, 5).map((appointment) => appointmentRow(appointment, true)).join("");
  $("#dashboard-appointments-empty").classList.toggle("hidden", todayAppointments.length > 0);
  $("#dashboard-discharges").innerHTML = recentDischarges.slice(0, 5).map((admission) => `
    <tr>
      <td>${escapeHtml((admission.dischargedAt ?? admission.admittedAt).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}</td>
      <td><div class="patient-cell"><span class="avatar avatar-green">${escapeHtml(initials(admission.patientName))}</span><span><span class="patient-name">${escapeHtml(admission.patientName)}</span><span class="patient-meta">${escapeHtml(admission.patientId)}</span></span></div></td>
      <td>${escapeHtml(admission.service)}</td><td><span class="patient-id">${escapeHtml(admission.id)}</span></td><td><span class="status-pill status-completed">Discharged</span></td>
    </tr>`).join("");
  $("#dashboard-discharges-empty").classList.toggle("hidden", recentDischarges.length > 0);
  $("#dashboard-activity").innerHTML = activities.slice(0, 4).map((activity) => `
    <div class="activity-item"><span class="activity-icon activity-${activity.kind}">${activity.icon}</span><div class="activity-copy">${activity.text}<span>${activity.detail}</span><time class="activity-time">${activity.time}</time></div></div>
  `).join("");
  const counts = new Map();
  todayAppointments.forEach((appointment) => {
    const department = staffById(appointment.staffId)?.department;
    if (department) counts.set(department, (counts.get(department) || 0) + 1);
  });
  const departments = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...departments.map(([, count]) => count));
  $("#department-list").innerHTML = departments.length ? departments.map(([name, count]) => `
    <div class="department-row"><div class="department-line"><span>${escapeHtml(name)}</span><span>${count} visit${count === 1 ? "" : "s"}</span></div><div class="progress-track"><div class="progress-fill" style="width:${Math.round(count / max * 100)}%"></div></div></div>
  `).join("") : `<div class="empty-state"><span>No department visits today.</span></div>`;
  $("#team-highlight").innerHTML = staff.slice(0, 3).map((person) => `
    <div class="team-highlight"><span class="avatar ${person.color}">${escapeHtml(initials(person.name))}</span><span class="team-person"><strong>${escapeHtml(person.name)}</strong><small>${escapeHtml(person.role)}</small></span><span class="availability"><i></i>${person.available ? "Available" : "In surgery"}</span></div>
  `).join("");
}

function renderPatients(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = patients.filter((patient) => `${patient.name} ${patient.id} ${patient.phone}`.toLowerCase().includes(normalizedQuery));
  $("#patient-summary").textContent = `${patients.length} registered patient${patients.length === 1 ? "" : "s"}`;
  $("#patient-table").innerHTML = filtered.map((patient) => `
    <tr class="patient-row" data-patient-profile="${escapeHtml(patient.id)}" tabindex="0" aria-label="View ${escapeHtml(patient.name)} profile">
      <td><div class="patient-cell"><span class="avatar ${patient.color}">${escapeHtml(initials(patient.name))}</span><span><span class="patient-name">${escapeHtml(patient.name)}</span><span class="patient-meta">${escapeHtml(patient.email)}</span></span></div></td>
      <td><span class="patient-id">${escapeHtml(patient.id)}</span></td>
      <td>${escapeHtml(dateLabel(patient.dob, { year: "numeric", month: "short", day: "numeric" }))}</td><td>${escapeHtml(patient.phone)}</td><td>${escapeHtml(dateLabel(patient.lastVisit))}</td><td><span class="row-chevron">›</span></td>
    </tr>`).join("");
  $("#patients-empty").classList.toggle("hidden", filtered.length > 0);
}

function renderAppointments(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = sortAppointments(appointments).filter((appointment) => {
    const patient = patientById(appointment.patientId);
    const provider = staffById(appointment.staffId);
    return `${patient?.name ?? ""} ${provider?.name ?? ""} ${provider?.department ?? ""} ${appointment.type}`.toLowerCase().includes(normalizedQuery);
  });
  $("#appointment-summary").textContent = `${appointments.length} appointment${appointments.length === 1 ? "" : "s"} scheduled`;
  $("#appointment-table").innerHTML = filtered.map((appointment) => {
    const terminal = ["Completed", "Cancelled", "No-show"].includes(appointment.status);
    return appointmentRow(appointment).replace("</tr>", `<td><button class="calendar-event-action" type="button" data-appointment-edit="${escapeHtml(appointment.id)}"${terminal ? " disabled" : ""}>Reschedule</button></td></tr>`);
  }).join("");
  $("#appointments-empty").classList.toggle("hidden", filtered.length > 0);
  renderAppointmentCalendar();
}

function dateRangeForCalendar(date, view) {
  const start = new Date(date);
  if (view === "week") start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  if (view === "month") start.setDate(1);
  const end = new Date(start);
  if (view === "day") end.setDate(end.getDate() + 1);
  else if (view === "week") end.setDate(end.getDate() + 7);
  else end.setMonth(end.getMonth() + 1);
  return { start, end };
}

function renderCalendarGrid(container, date, view, events, eventMarkup, options = {}) {
  const { start, end } = dateRangeForCalendar(date, view);
  const days = [];
  for (const cursor = new Date(start); cursor < end; cursor.setDate(cursor.getDate() + 1)) days.push(new Date(cursor));
  if (view === "month") {
    const leading = (start.getDay() + 6) % 7;
    for (let index = 0; index < leading; index++) days.unshift(null);
    while (days.length % 7) days.push(null);
  }
  container.innerHTML = `<div class="calendar-day-headers">${(view === "month" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : days).map((day) => {
    if (typeof day === "string") return `<span>${day}</span>`;
    return `<span>${day ? escapeHtml(dateLabel(isoDate(day), { weekday: "short", month: "short", day: "numeric" })) : ""}</span>`;
  }).join("")}</div><div class="calendar-days ${view === "month" ? "calendar-month-days" : ""}">${days.map((day) => {
    if (!day) return `<div class="calendar-day calendar-day-outside"></div>`;
    const iso = isoDate(day);
    const dayEvents = events.filter((item) => item.date === iso);
    const holiday = options.holidays?.find((item) => item.date === iso);
    return `<section class="calendar-day${iso === isoDate(today) ? " calendar-day-today" : ""}${holiday ? " calendar-day-holiday" : ""}"><strong class="calendar-day-number">${escapeHtml(dateLabel(iso, { month: "short", day: "numeric" }))}</strong>${holiday ? `<span class="calendar-holiday-label">${escapeHtml(holiday.name)}</span>` : ""}${dayEvents.map(eventMarkup).join("")}</section>`;
  }).join("")}</div>`;
  const columns = view === "month" ? 7 : days.length;
  container.querySelector(".calendar-day-headers").style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
  container.querySelector(".calendar-days").style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
  return { start, end, days: days.filter(Boolean) };
}

function renderAppointmentCalendar() {
  const { start, end } = dateRangeForCalendar(appointmentCalendarDate, appointmentCalendarView);
  const selected = appointments.filter((appointment) => {
    const provider = staffById(appointment.staffId);
    return dateFromIso(appointment.date) >= start && dateFromIso(appointment.date) < end
      && (!appointmentDoctorFilter || appointment.staffId === appointmentDoctorFilter)
      && (!appointmentDepartmentFilter || provider?.department === appointmentDepartmentFilter);
  });
  const holidays = moduleRecords.holidays.rows.map((row) => row.values).filter((holiday) => holiday.status === "Closed");
  $("#calendar-range-label").textContent = appointmentCalendarView === "month"
    ? start.toLocaleDateString([], { month: "long", year: "numeric" })
    : appointmentCalendarView === "day"
      ? start.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" })
      : `${start.toLocaleDateString([], { month: "short", day: "numeric" })} – ${new Date(end.getTime() - 86400000).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}`;
  const doctor = staffById(appointmentDoctorFilter);
  $("#calendar-department-label").textContent = appointmentDepartmentFilter || doctor?.department || "All departments";
  const grid = $("#appointment-calendar-grid");
  const eventMarkup = (appointment) => {
    const patient = patientById(appointment.patientId);
    const provider = staffById(appointment.staffId);
    const statusClassName = appointment.status === "Completed" ? "completed" : appointment.status === "Cancelled" ? "cancelled" : appointment.status === "No-show" ? "noshow" : "booked";
    return `<button type="button" class="calendar-event calendar-event-${statusClassName}" data-appointment-edit="${escapeHtml(appointment.id)}"${["Completed", "Cancelled", "No-show"].includes(appointment.status) ? " disabled" : ""} aria-label="${escapeHtml(formatTime(appointment.time))} ${escapeHtml(patient?.name ?? "Patient")} ${escapeHtml(appointment.status)}"><strong>${escapeHtml(formatTime(appointment.time))} · ${escapeHtml(patient?.name ?? "Patient")}</strong><span>${escapeHtml(provider?.name ?? "")} · ${escapeHtml(appointment.type)}</span></button>`;
  };
  if (appointmentCalendarView !== "month") {
    const days = [];
    for (const cursor = new Date(start); cursor < end; cursor.setDate(cursor.getDate() + 1)) days.push(new Date(cursor));
    grid.innerHTML = `<div class="calendar-day-headers">${days.map((day) => `<span>${escapeHtml(dateLabel(isoDate(day), { weekday: "short", month: "short", day: "numeric" }))}</span>`).join("")}</div><div class="calendar-days">${days.map((day) => {
      const iso = isoDate(day);
      const selectedDepartment = appointmentDepartmentFilter || staffById(appointmentDoctorFilter)?.department;
      const holiday = holidays.find((item) => item.date === iso && (item.department === "All departments" || item.department === selectedDepartment));
      const dayEvents = selected.filter((item) => item.date === iso);
      const slots = Array.from({ length: 9 * 60 / appointmentSlotMinutes }, (_, index) => {
        const minutes = 8 * 60 + index * appointmentSlotMinutes;
        const time = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
        const slotEvents = dayEvents.filter((item) => item.time === time);
        return `<div class="calendar-slot"><time>${escapeHtml(formatTime(time))}</time><div>${slotEvents.map(eventMarkup).join("")}</div></div>`;
      }).join("");
      return `<section class="calendar-day${iso === isoDate(today) ? " calendar-day-today" : ""}${holiday ? " calendar-day-holiday" : ""}">${holiday ? `<span class="calendar-holiday-label">${escapeHtml(holiday.name)} · Closed</span>` : ""}${slots}</section>`;
    }).join("")}</div>`;
    grid.querySelector(".calendar-day-headers").style.gridTemplateColumns = `repeat(${days.length}, minmax(0, 1fr))`;
    grid.querySelector(".calendar-days").style.gridTemplateColumns = `repeat(${days.length}, minmax(0, 1fr))`;
  } else {
    renderCalendarGrid(grid, appointmentCalendarDate, appointmentCalendarView, selected, eventMarkup, { holidays });
  }
  $("#calendar-slot-length").value = String(appointmentSlotMinutes);
  $("#calendar-doctor-filter").innerHTML = `<option value="">All doctors</option>${staff.filter((person) => person.id.startsWith("D-")).map((person) => `<option value="${escapeHtml(person.id)}"${person.id === appointmentDoctorFilter ? " selected" : ""}>${escapeHtml(person.name)}</option>`).join("")}`;
  $("#calendar-department-filter").innerHTML = `<option value="">All departments</option>${[...new Set(staff.map((person) => person.department))].sort().map((department) => `<option${department === appointmentDepartmentFilter ? " selected" : ""}>${escapeHtml(department)}</option>`).join("")}`;
  $("#calendar-date-filter").value = isoDate(appointmentCalendarDate);
  document.querySelectorAll(".appointment-calendar [data-calendar-view]").forEach((button) => button.classList.toggle("active", button.dataset.calendarView === appointmentCalendarView));
}

function moduleCalendarEvents(moduleId) {
  const asEvents = (rows, dateField, titleField, kind, patientField = "patientId") => rows.flatMap((row) => {
    const values = row.values ?? row;
    if (!values[dateField] || (values.status && ["Cancelled", "Withdrawn", "Open (demo)"].includes(values.status))) return [];
    return [{
      date: values[dateField],
      time: values.startTime || values.scheduledTime || "",
      title: values[titleField] || kind,
      patientId: values[patientField],
      kind,
      status: values.status || "",
      department: values.department || staffById(values.providerId || values.surgeonId || values.staffId)?.department || "",
      details: values
    }];
  });
  if (moduleId === "theatre") return moduleRecords.theatre.rows.flatMap((row) => {
    const item = row.values;
    if (item.status === "Cancelled") return [];
    const surgery = { date: item.scheduledAt, time: item.startTime, title: `${item.procedure} · ${item.room}`, kind: "surgery", status: item.status, details: item };
    const start = Number(item.startTime.slice(0, 2)) * 60 + Number(item.startTime.slice(3, 5)) + Number(item.durationMinutes);
    const buffer = { date: item.scheduledAt, time: `${String(Math.floor(start / 60)).padStart(2, "0")}:${String(start % 60).padStart(2, "0")}`, title: `${item.room} turnaround`, kind: "turnaround", status: `${item.turnaroundMinutes} min`, details: item };
    return [surgery, buffer];
  });
  if (moduleId === "staffing") return asEvents(moduleRecords.staffing.rows, "shiftDate", "shift", "shift").map((item) => ({
    ...item,
    time: item.details.startTime,
    kind: item.details.shift === "Leave" || item.details.attendance.includes("Leave") ? "follow-up" : "shift",
    title: `${staffById(item.details.staffId)?.name ?? item.title} · ${item.title}`
  }));
  if (moduleId === "holidays") return asEvents(moduleRecords.holidays.rows, "date", "name", "holiday").filter((item) => item.details.status === "Closed");
  if (moduleId === "portal") {
    const patientId = portalCalendarPatientId;
    const portalRows = moduleRecords.opd.rows.map((row) => ({
      ...row,
      values: { ...row.values, scheduledDate: row.values.followUp, itemType: "Follow-up" }
    }));
    const imagingRows = moduleRecords.radiology.rows.map((row) => ({
      ...row,
      values: { ...row.values, calendarDate: row.values.scheduledAt, itemType: row.values.study }
    }));
    const labRows = labOrders.map((order) => ({ ...order, patientId: order.patientId, test: order.test, status: order.status }));
    return [
      ...appointments.filter((item) => item.patientId === patientId).map((item) => ({ date: item.date, time: item.time, title: `${item.type} · ${staffById(item.staffId)?.name ?? ""}`, kind: "appointment", status: item.status, reminder: item.reminder })),
      ...asEvents(portalRows.filter((row) => row.values.patientId === patientId), "scheduledDate", "itemType", "follow-up"),
      ...asEvents(labRows.filter((row) => row.patientId === patientId), "scheduledAt", "test", "lab").map((item) => ({ ...item, time: item.details.scheduledTime })),
      ...asEvents(imagingRows.filter((row) => row.values.patientId === patientId), "calendarDate", "itemType", "imaging").map((item) => ({ ...item, time: item.details.scheduledTime }))
    ];
  }
  return [];
}

function renderModuleCalendar(moduleId) {
  const calendarModules = ["theatre", "staffing", "portal", "holidays"];
  const panel = $("#module-calendar-panel");
  panel.classList.toggle("hidden", !calendarModules.includes(moduleId));
  if (!calendarModules.includes(moduleId)) return;

  const events = moduleCalendarEvents(moduleId);
  const { start, end } = dateRangeForCalendar(appointmentCalendarDate, moduleCalendarView);
  const selectedEvents = events.filter((item) => {
    const departmentMatches = !moduleCalendarDepartmentFilter || item.department === moduleCalendarDepartmentFilter
      || (item.kind === "holiday" && (item.details.department === "All departments" || item.details.department === moduleCalendarDepartmentFilter));
    const roomMatches = moduleId !== "theatre" || !moduleCalendarRoomFilter || item.details.room === moduleCalendarRoomFilter;
    return dateFromIso(item.date) >= start && dateFromIso(item.date) < end && departmentMatches && roomMatches;
  });
  const heading = moduleCalendarView === "month"
    ? start.toLocaleDateString([], { month: "long", year: "numeric" })
    : `${start.toLocaleDateString([], { month: "short", day: "numeric" })} – ${new Date(end.getTime() - 86400000).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}`;
  $("#module-calendar-heading").textContent = heading;
  $("#portal-patient-filter-wrap").classList.toggle("hidden", moduleId !== "portal");
  $("#calendar-module-department-wrap").classList.toggle("hidden", !["theatre", "staffing", "holidays"].includes(moduleId));
  $("#calendar-theatre-room-wrap").classList.toggle("hidden", moduleId !== "theatre");
  $("#portal-patient-filter").innerHTML = patients.map((patient) => `<option value="${escapeHtml(patient.id)}"${patient.id === portalCalendarPatientId ? " selected" : ""}>${escapeHtml(patient.name)} · ${escapeHtml(patient.id)}</option>`).join("");
  const departments = [...new Set(staff.map((person) => person.department).concat(["All departments"]))].sort();
  $("#calendar-module-department").innerHTML = `<option value="">All departments</option>${departments.map((item) => `<option value="${escapeHtml(item)}"${item === moduleCalendarDepartmentFilter ? " selected" : ""}>${escapeHtml(item)}</option>`).join("")}`;
  $("#calendar-theatre-room").value = moduleCalendarRoomFilter;
  $("#module-calendar-caption").textContent = moduleId === "portal"
    ? `Patient schedule · ${patientById(portalCalendarPatientId)?.name ?? ""} · reminders simulated only`
    : moduleCalendarDepartmentFilter || (moduleId === "theatre" ? "Room, surgeon and team schedule" : moduleId === "staffing" ? "Shift, leave, attendance and on-call roster" : "Hospital closures");
  const holidays = moduleRecords.holidays.rows.map((row) => row.values).filter((item) => item.status === "Closed");
  renderCalendarGrid($("#module-calendar-grid"), appointmentCalendarDate, moduleCalendarView, selectedEvents, (item) => {
    const cssKind = ["holiday", "turnaround"].includes(item.kind) ? "cancelled" : item.kind === "surgery" ? "surgery" : item.kind === "shift" ? "shift" : item.kind === "follow-up" ? "followup" : item.kind === "lab" || item.kind === "imaging" ? "shift" : "booked";
    const time = item.time ? `${formatTime(item.time)} · ` : "";
    const reminder = item.reminder && item.reminder !== "None" ? ` · Reminder ${item.reminder} (simulated)` : "";
    const details = item.kind === "surgery" ? ` · ${staffById(item.details.surgeonId)?.name ?? ""} · ${item.details.team}; turnaround ${item.details.turnaroundMinutes} min` : item.kind === "turnaround" ? ` · cleanup buffer ${item.status}` : "";
    return `<div class="calendar-event calendar-event-${cssKind}"><strong>${escapeHtml(time + item.title)}</strong><span>${escapeHtml((item.status || item.kind) + details + reminder)}</span></div>`;
  }, { holidays });
  document.querySelectorAll(".module-calendar-panel [data-calendar-view]").forEach((button) => button.classList.toggle("active", button.dataset.calendarView === moduleCalendarView));
  const legend = {
    theatre: [["surgery", "Surgery"], ["cancelled", "Turnaround / closed"]],
    staffing: [["shift", "Shift / on call"], ["followup", "Leave"]],
    portal: [["booked", "Appointment"], ["followup", "Follow-up"], ["shift", "Lab / imaging"]],
    holidays: [["cancelled", "Hospital closure"]]
  }[moduleId];
  $("#module-calendar-legend").innerHTML = legend.map(([kind, label]) => `<span class="legend-${kind}">${escapeHtml(label)}</span>`).join("");
}

function shiftCalendarDate(direction, view) {
  appointmentCalendarDate = new Date(appointmentCalendarDate);
  if (view === "day") appointmentCalendarDate.setDate(appointmentCalendarDate.getDate() + direction);
  else if (view === "week") appointmentCalendarDate.setDate(appointmentCalendarDate.getDate() + direction * 7);
  else appointmentCalendarDate.setMonth(appointmentCalendarDate.getMonth() + direction, 1);
  renderAppointmentCalendar();
  if (selectedModuleId) renderModuleCalendar(selectedModuleId);
}

function setCalendarExpanded(button, expanded) {
  const calendar = expanded
    ? document.querySelector(button.dataset.expandCalendar)
    : button.closest(".calendar-expanded");
  if (!calendar) return;
  calendar.classList.toggle("calendar-expanded", expanded);
  if (expanded) {
    expandedCalendarReturnPoint = document.createComment("calendar-position");
    calendar.before(expandedCalendarReturnPoint);
    document.body.append(calendar);
  } else if (expandedCalendarReturnPoint) {
    expandedCalendarReturnPoint.replaceWith(calendar);
    expandedCalendarReturnPoint = null;
  }
  button.setAttribute("aria-expanded", String(expanded));
  button.textContent = expanded ? "Close expanded calendar" : "Expand calendar";
  if (!expanded) button.focus();
}

function renderTeam() {
  $("#team-grid").innerHTML = staff.map((person) => `
    <article class="team-card"><div class="team-card-top"><span class="avatar ${person.color}">${escapeHtml(initials(person.name))}</span><div><h2>${escapeHtml(person.name)}</h2><p>${escapeHtml(person.role)}</p></div></div><div class="team-card-bottom"><span>Department</span><strong>${escapeHtml(person.department)}</strong></div><div class="team-card-bottom" style="margin-top:0;padding-top:10px;border-top:0"><span>Availability</span><span class="availability"><i style="${person.available ? "" : "background:#e3ae54"}"></i>${person.available ? "Available" : "In surgery"}</span></div></article>
  `).join("");
}

function renderEmergency(query = "") {
  const activeArrivals = edArrivals.filter((arrival) => !["Discharged", "Admitted"].includes(arrival.status));
  const occupiedRooms = new Map(activeArrivals.filter((arrival) => arrival.room).map((arrival) => [arrival.room, arrival]));
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = [...edArrivals]
    .sort((a, b) => a.arrivedAt - b.arrivedAt)
    .filter((arrival) => `${arrival.name} ${arrival.id} ${arrival.concern} ${arrival.arrivalBy}`.toLowerCase().includes(normalizedQuery));

  $("#ed-active-count").textContent = activeArrivals.length;
  $("#ed-waiting-count").textContent = activeArrivals.filter((arrival) => arrival.status === "Waiting").length;
  $("#ed-treatment-count").textContent = activeArrivals.filter((arrival) => arrival.status === "In treatment").length;
  $("#ed-rooms-count").textContent = edRooms.length - occupiedRooms.size;
  $("#ed-count").textContent = activeArrivals.length;
  $("#ed-queue").innerHTML = filtered.map((arrival) => `
    <tr>
      <td><strong>${escapeHtml(arrival.arrivedAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }))}</strong><div class="patient-meta">${escapeHtml(arrival.id)}</div></td>
      <td><div class="patient-cell"><span class="avatar avatar-blue">${escapeHtml(initials(arrival.name))}</span><span class="patient-name">${escapeHtml(arrival.name)}</span></div></td>
      <td>${escapeHtml(arrival.concern)}</td>
      <td>${escapeHtml(arrival.arrivalBy)}${arrival.transportReference ? `<div class="patient-meta">Ref · ${escapeHtml(arrival.transportReference)}</div>` : ""}</td>
      <td><select class="appointment-status-select ed-select" data-ed-priority="${escapeHtml(arrival.id)}" aria-label="Demo priority for ${escapeHtml(arrival.name)}"${["Discharged", "Admitted"].includes(arrival.status) ? " disabled" : ""}>${[1, 2, 3, 4, 5].map((priority) => `Priority ${priority}`).map((priority) => `<option${priority === arrival.priority ? " selected" : ""}>${priority}</option>`).join("")}</select></td>
      <td><select class="appointment-status-select ed-select" data-ed-status="${escapeHtml(arrival.id)}" aria-label="Demo status for ${escapeHtml(arrival.name)}"${["Discharged", "Admitted"].includes(arrival.status) ? " disabled" : ""}>${["Waiting", "Triage", "In treatment", "Admitted", "Discharged"].map((status) => `<option${status === arrival.status ? " selected" : ""}>${status}</option>`).join("")}</select>${arrival.status === "Admitted" ? `<span class="patient-meta">Admitted · ${escapeHtml(admissions.find((admission) => admission.sourceId === arrival.id)?.id ?? "")}</span>` : ""}</td>
      <td><select class="appointment-status-select ed-select" data-ed-room="${escapeHtml(arrival.id)}" aria-label="Demo room for ${escapeHtml(arrival.name)}"${["Discharged", "Admitted"].includes(arrival.status) ? " disabled" : ""}><option value="">Unassigned</option>${edRooms.map((room) => `<option value="${escapeHtml(room)}"${room === arrival.room ? " selected" : ""}${occupiedRooms.has(room) && occupiedRooms.get(room).id !== arrival.id ? " disabled" : ""}>${escapeHtml(room)}</option>`).join("")}</select></td>
    </tr>`).join("");
  $("#ed-empty").classList.toggle("hidden", filtered.length > 0);
  $("#ed-room-grid").innerHTML = edRooms.map((room) => {
    const occupant = occupiedRooms.get(room);
    return `<article class="ed-room-card ${occupant ? "occupied" : "available"}"><span class="ed-room-indicator"></span><div><strong>${escapeHtml(room)}</strong><small>${occupant ? `Assigned · ${escapeHtml(occupant.name)}` : "Available"}</small></div><span class="ed-room-state">${occupant ? "Occupied" : "Open"}</span></article>`;
  }).join("");
}

function renderAdmissions(query = "") {
  const activeAdmissions = admissions.filter((admission) => admission.status !== "Discharged");
  const occupiedBeds = new Map(activeAdmissions.filter((admission) => admission.bed).map((admission) => [admission.bed, admission]));
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = [...admissions]
    .sort((a, b) => b.admittedAt - a.admittedAt)
    .filter((admission) => `${admission.id} ${admission.patientName} ${admission.patientId} ${admission.source} ${admission.service}`.toLowerCase().includes(normalizedQuery));

  $("#admissions-active-count").textContent = activeAdmissions.length;
  $("#admissions-ed-count").textContent = activeAdmissions.filter((admission) => admission.source === "Emergency department").length;
  $("#admissions-transfer-count").textContent = activeAdmissions.filter((admission) => admission.status === "Transfer pending").length;
  $("#admissions-beds-count").textContent = inpatientBeds.length - occupiedBeds.size;
  $("#admission-count").textContent = activeAdmissions.length;
  $("#admissions-queue").innerHTML = filtered.map((admission) => `
    <tr>
      <td><strong>${escapeHtml(admission.id)}</strong><div class="patient-meta">${escapeHtml(admission.source)}</div></td>
      <td><div class="patient-cell"><span class="avatar avatar-blue">${escapeHtml(initials(admission.patientName))}</span><span><span class="patient-name">${escapeHtml(admission.patientName)}</span><span class="patient-meta">${escapeHtml(admission.patientId)}</span></span></div></td>
      <td>${escapeHtml(admission.admittedAt.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}</td>
      <td>${escapeHtml(admission.service)}</td>
      <td><select class="appointment-status-select admission-bed-select" data-admission-bed="${escapeHtml(admission.id)}" aria-label="Demo bed for ${escapeHtml(admission.patientName)}"${admission.status === "Discharged" ? " disabled" : ""}><option value="">Unassigned</option>${inpatientBeds.map((bed) => `<option value="${escapeHtml(bed.id)}"${bed.id === admission.bed ? " selected" : ""}${occupiedBeds.has(bed.id) && occupiedBeds.get(bed.id).id !== admission.id ? " disabled" : ""}>${escapeHtml(bed.id)}</option>`).join("")}</select></td>
      <td><select class="appointment-status-select admission-status-select" data-admission-status="${escapeHtml(admission.id)}" aria-label="Demo status for ${escapeHtml(admission.patientName)}"${admission.status === "Discharged" ? " disabled" : ""}>${admissionStatuses.map((status) => `<option${status === admission.status ? " selected" : ""}>${status}</option>`).join("")}</select></td>
    </tr>`).join("");
  $("#admissions-empty").classList.toggle("hidden", filtered.length > 0);
  $("#admissions-bed-grid").innerHTML = inpatientBeds.map((bed) => {
    const occupant = occupiedBeds.get(bed.id);
    return `<article class="admissions-bed-card ${occupant ? "occupied" : "available"}"><span class="admissions-bed-indicator"></span><div><strong>${escapeHtml(bed.id)}</strong><small>${escapeHtml(bed.unit)} · ${occupant ? `Assigned · ${escapeHtml(occupant.patientName)}` : "Available"}</small></div><span class="admissions-bed-state">${occupant ? "Occupied" : "Open"}</span></article>`;
  }).join("");
}

function renderNursing(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const activeAdmissions = admissions.filter((admission) => admission.status !== "Discharged");
  const filtered = [...nursingTasks]
    .sort((a, b) => b.createdAt - a.createdAt)
    .filter((task) => {
      const nurse = staffById(task.nurseId);
      const admission = admissions.find((item) => item.id === task.admissionId);
      return `${task.id} ${task.patientName} ${task.task} ${nurse?.name ?? ""} ${admission?.bed ?? ""} ${task.status}`.toLowerCase().includes(normalizedQuery);
    });

  $("#nursing-pending-count").textContent = nursingTasks.filter((task) => task.status === "Open").length;
  $("#nursing-progress-count").textContent = nursingTasks.filter((task) => task.status === "In progress").length;
  $("#nursing-complete-count").textContent = nursingTasks.filter((task) => task.status === "Completed").length;
  $("#nursing-inpatient-count").textContent = activeAdmissions.length;
  $("#nursing-open-count").textContent = nursingTasks.filter((task) => ["Open", "In progress"].includes(task.status)).length;
  $("#nursing-task-queue").innerHTML = filtered.map((task) => {
    const nurse = staffById(task.nurseId);
    const admission = admissions.find((item) => item.id === task.admissionId);
    const isTerminal = ["Completed", "Cancelled"].includes(task.status);
    return `<tr>
      <td><strong>${escapeHtml(task.task)}</strong><div class="patient-meta">${escapeHtml(task.id)} · ${escapeHtml(task.createdAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }))}</div></td>
      <td><div class="patient-cell"><span class="avatar avatar-blue">${escapeHtml(initials(task.patientName))}</span><span><span class="patient-name">${escapeHtml(task.patientName)}</span><span class="patient-meta">${escapeHtml(admission?.bed ?? "Admission closed")}</span></span></div></td>
      <td><div class="provider-cell"><span class="avatar ${nurse?.color ?? "avatar-teal"}">${escapeHtml(initials(nurse?.name ?? "Nurse"))}</span><span>${escapeHtml(nurse?.name ?? "Unassigned")}</span></div></td>
      <td><select class="appointment-status-select nursing-status-select" data-nursing-status="${escapeHtml(task.id)}" aria-label="Demo task status for ${escapeHtml(task.id)}"${isTerminal ? " disabled" : ""}>${nursingStatuses.map((status) => `<option${status === task.status ? " selected" : ""}>${status}</option>`).join("")}</select></td>
    </tr>`;
  }).join("");
  $("#nursing-tasks-empty").classList.toggle("hidden", filtered.length > 0);

  const nurses = staff.filter((person) => person.id.startsWith("N-"));
  for (const selectId of ["#handover-from", "#handover-to"]) {
    $(selectId).innerHTML = nurses.map((nurse) => `<option value="${escapeHtml(nurse.id)}">${escapeHtml(nurse.name)}</option>`).join("");
  }
  if ($("#handover-to").value === $("#handover-from").value && nurses.length > 1) {
    $("#handover-to").value = nurses[1].id;
  }
  $("#handover-list").innerHTML = [...handoverMessages].sort((a, b) => b.createdAt - a.createdAt).map((message) => `
    <article class="handover-item"><span class="activity-icon activity-violet">↔</span><div class="handover-copy"><strong>${escapeHtml(staffById(message.fromId)?.name ?? "Nurse")} → ${escapeHtml(staffById(message.toId)?.name ?? "Nurse")}</strong><p>${escapeHtml(message.message)}</p></div><time>${escapeHtml(message.createdAt.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}</time></article>
  `).join("");
  $("#handover-empty").classList.toggle("hidden", handoverMessages.length > 0);
}

function moduleOptions(field) {
  if (field.source === "patients") return patients.map((patient) => [patient.id, `${patient.name} · ${patient.id}`]);
  if (field.source === "staff") return staff.map((person) => [person.id, person.name]);
  if (field.source === "doctors") return staff.filter((person) => person.id.startsWith("D-")).map((person) => [person.id, person.name]);
  if (field.source === "nurses") return staff.filter((person) => person.id.startsWith("N-")).map((person) => [person.id, person.name]);
  if (field.source === "surgeons") return staff.filter((person) => person.role.toLowerCase().includes("surgeon")).map((person) => [person.id, person.name]);
  return (field.options ?? []).map((option) => [option, option]);
}

function moduleDisplayValue(field, value) {
  if (!value) return "—";
  if (field.source === "patients") return patientById(value)?.name ?? value;
  if (["staff", "doctors", "nurses", "surgeons"].includes(field.source)) return staffById(value)?.name ?? value;
  if (field.type === "date" && /^\d{4}-\d{2}-\d{2}$/.test(value)) return dateLabel(value, { year: "numeric", month: "short", day: "numeric" });
  return value;
}

function moduleRecordStatus(module, row) {
  const status = row.values[module.statusField];
  if (module.id === "pharmacy" && ["In stock", "Low stock", "Expiring soon"].includes(status)) {
    if (row.values.expires < isoDate(today)) return "Expired";
    if (row.values.expires <= shiftDate(30)) return "Expiring soon";
  }
  if (module.id === "inventory" && status === "In stock" && Number(row.values.onHand) <= Number(row.values.reorderAt)) {
    return "Reorder needed";
  }
  return status;
}

function renderModuleDirectory() {
  const groups = [...new Set(moduleCatalog.map((module) => module.group))];
  $("#module-directory").innerHTML = groups.map((group) => `
    <section class="module-group"><h2>${escapeHtml(group)}</h2><div class="module-card-grid">${moduleCatalog.filter((module) => module.group === group).map((module) => `
      <button class="module-card" type="button" data-action="open-module" data-module="${escapeHtml(module.id)}">
        <span class="module-card-icon" aria-hidden="true">${escapeHtml(module.icon)}</span><span class="module-card-copy"><strong>${escapeHtml(module.title)}</strong><small>${escapeHtml(module.description)}</small></span>
        <span class="module-card-count">${moduleRecords[module.id].rows.length} demo record${moduleRecords[module.id].rows.length === 1 ? "" : "s"}</span>
      </button>`).join("")}</div></section>
  `).join("");
}

function renderModuleWorkspace() {
  const module = moduleCatalog.find((item) => item.id === selectedModuleId);
  $("#module-directory").classList.toggle("hidden", Boolean(module));
  $("#module-workspace").classList.toggle("hidden", !module);
  if (!module) {
    renderModuleDirectory();
    $("#report-dashboard").classList.add("hidden");
    return;
  }

  const data = moduleRecords[module.id];
  const fields = module.fields;
  const query = moduleSearchQuery.trim().toLowerCase();
  const filtered = data.rows.filter((row) => {
    const searchable = [row.id, ...fields.map((field) => moduleDisplayValue(field, row.values[field.id]))].join(" ").toLowerCase();
    return searchable.includes(query);
  });
  $("#module-group").textContent = module.group.toUpperCase();
  $("#module-title").textContent = module.title;
  $("#module-description").textContent = module.description;
  $("#module-list-title").textContent = module.title;
  $("#module-summary").textContent = `${filtered.length} of ${data.rows.length} demo record${data.rows.length === 1 ? "" : "s"}`;
  $("#module-search").value = moduleSearchQuery;
  $("#module-notice").textContent = module.notice;
  $("#module-table-head").innerHTML = `<tr><th>REFERENCE</th>${fields.map((field) => `<th>${escapeHtml(field.label.toUpperCase())}</th>`).join("")}</tr>`;
  $("#module-table-body").innerHTML = filtered.map((row) => `<tr>
    <td><span class="patient-id">${escapeHtml(row.id)}</span></td>
    ${fields.map((field) => `<td>${field.id === module.statusField
      ? `<select class="appointment-status-select module-status-select" data-module-status="${escapeHtml(row.id)}" aria-label="Update ${escapeHtml(field.label)} for ${escapeHtml(row.id)}">${moduleOptions(field).map(([value, label]) => `<option value="${escapeHtml(value)}"${value === moduleRecordStatus(module, row) ? " selected" : ""}>${escapeHtml(label)}</option>`).join("")}</select>`
      : escapeHtml(moduleDisplayValue(field, row.values[field.id]))}</td>`).join("")}
  </tr>`).join("");
  $("#module-empty").classList.toggle("hidden", filtered.length > 0);
  $("[data-action='export-module']").disabled = filtered.length === 0;
  renderModuleCalendar(module.id);
  renderReportDashboard(module.id === "reports");
}

function renderReportDashboard(visible) {
  const dashboard = $("#report-dashboard");
  dashboard.classList.toggle("hidden", !visible);
  if (!visible) return;

  const todayAppointments = appointments.filter((appointment) => appointment.date === isoDate(today));
  const activeAdmissions = admissions.filter((admission) => admission.status !== "Discharged");
  const occupiedBeds = activeAdmissions.filter((admission) => admission.bed).length;
  const billedTotal = moduleRecords.billing.rows.reduce((total, record) => total + (Number(record.values.amount) || 0), 0);
  const activeArrivals = edArrivals.filter((arrival) => !["Discharged", "Admitted"].includes(arrival.status));
  const queueArrivals = activeArrivals.filter((arrival) => ["Waiting", "Triage", "In treatment"].includes(arrival.status));
  const averageWait = queueArrivals.length
    ? Math.round(queueArrivals.reduce((total, arrival) => total + Math.max(0, Date.now() - arrival.arrivedAt.getTime()) / 60_000, 0) / queueArrivals.length)
    : 0;
  const diagnosisEntries = moduleRecords.records.rows.filter((record) => record.values.recordType === "Diagnosis").length;
  const appointmentsByProvider = staff.filter((person) => person.id.startsWith("D-")).map((person) => ({
    name: person.name,
    count: todayAppointments.filter((appointment) => appointment.staffId === person.id).length
  })).filter((item) => item.count > 0).sort((a, b) => b.count - a.count);
  const appointmentsByDepartment = new Map();
  todayAppointments.forEach((appointment) => {
    const department = staffById(appointment.staffId)?.department;
    if (department) appointmentsByDepartment.set(department, (appointmentsByDepartment.get(department) || 0) + 1);
  });
  const departments = [...appointmentsByDepartment.entries()].sort((a, b) => b[1] - a[1]);
  const maxProviderCount = Math.max(1, ...appointmentsByProvider.map((item) => item.count));
  const maxDepartmentCount = Math.max(1, ...departments.map(([, count]) => count));

  dashboard.innerHTML = `
    <div class="report-metrics">
      <article class="report-metric"><span>Patients registered</span><strong>${patients.length}</strong></article>
      <article class="report-metric"><span>Appointments today</span><strong>${todayAppointments.length}</strong></article>
      <article class="report-metric"><span>Bed occupancy</span><strong>${occupiedBeds} / ${inpatientBeds.length}</strong><small>${Math.round(occupiedBeds / inpatientBeds.length * 100)}% of demo beds</small></article>
      <article class="report-metric"><span>Invoice total (demo)</span><strong>${billedTotal.toFixed(2)}</strong><small>Illustrative units only</small></article>
      <article class="report-metric"><span>ED queue elapsed (demo)</span><strong>${averageWait} min</strong><small>Average time since demo arrival</small></article>
      <article class="report-metric"><span>Diagnosis entries</span><strong>${diagnosisEntries}</strong><small>Fictional records only</small></article>
    </div>
    <div class="report-breakdown-grid">
      <section class="panel report-breakdown"><h3>Appointments by doctor</h3>${appointmentsByProvider.length ? appointmentsByProvider.map((item) => `<div class="department-row"><div class="department-line"><span>${escapeHtml(item.name)}</span><span>${item.count}</span></div><div class="progress-track"><div class="progress-fill" style="width:${Math.round(item.count / maxProviderCount * 100)}%"></div></div></div>`).join("") : `<p class="report-empty">No appointments scheduled today.</p>`}</section>
      <section class="panel report-breakdown"><h3>Appointments by department</h3>${departments.length ? departments.map(([name, count]) => `<div class="department-row"><div class="department-line"><span>${escapeHtml(name)}</span><span>${count}</span></div><div class="progress-track"><div class="progress-fill" style="width:${Math.round(count / maxDepartmentCount * 100)}%"></div></div></div>`).join("") : `<p class="report-empty">No department activity today.</p>`}</section>
    </div>`;
}

function openModuleRecordForm() {
  const module = moduleCatalog.find((item) => item.id === selectedModuleId);
  if (!module) return;
  const fieldsMarkup = module.fields.map((field) => {
    const fieldId = `module-field-${field.id}`;
    const required = field.required ? " required" : "";
    const fieldClass = field.full ? " full" : "";
    let control;
    if (field.type === "textarea") {
      control = `<textarea id="${fieldId}" name="${escapeHtml(field.id)}" maxlength="500" placeholder="Fictional demo entry"${required}></textarea>`;
    } else if (field.type === "select" || field.source) {
      const options = moduleOptions(field);
      control = `<select id="${fieldId}" name="${escapeHtml(field.id)}"${required}>${field.required ? "" : `<option value="">Not selected</option>`}${options.map(([value, label]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join("")}</select>`;
    } else {
      const type = ["date", "time", "number", "email", "tel"].includes(field.type) ? field.type : "text";
      const limits = `${field.min ? ` min="${escapeHtml(field.min)}"` : ""}${field.step ? ` step="${escapeHtml(field.step)}"` : ""}${type === "text" ? ' maxlength="160"' : ""}`;
      const defaultValue = field.type === "date" ? ` value="${isoDate(today)}"` : "";
      control = `<input id="${fieldId}" name="${escapeHtml(field.id)}" type="${type}"${limits}${defaultValue}${required} />`;
    }
    return `<div class="form-field${fieldClass}"><label for="${fieldId}">${escapeHtml(field.label)}${field.required ? " *" : ""}</label>${control}</div>`;
  }).join("");

  openModal(`<div class="modal-header"><div><h2>Add ${escapeHtml(module.title.toLowerCase())} record</h2><p>Create a fictional entry in this browser session.</p></div><button class="modal-close" aria-label="Close dialog">×</button></div>
    <form id="module-record-form"><div class="form-grid">${fieldsMarkup}</div>
      <div class="modal-notice">${escapeHtml(module.notice)}</div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-modal-cancel>Cancel</button><button type="submit" class="button button-primary">Save demo record</button></div></form>`);
  $("#module-record-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(module.fields.map((field) => [field.id, String(form.get(field.id) ?? "").trim()]));
    const emptyRequired = module.fields.some((field) => field.required && !values[field.id]);
    if (emptyRequired) {
      showToast("Complete all required fields before saving");
      return;
    }
    if (module.id === "availability") {
      if (values.startTime >= values.endTime) {
        showToast("The availability end time must be after its start time");
        return;
      }
      const overlaps = moduleRecords.availability.rows.some((row) => {
        const slot = row.values;
        return slot.staffId === values.staffId
          && slot.weekday === values.weekday
          && values.startTime < slot.endTime
          && slot.startTime < values.endTime;
      });
      if (overlaps) {
        showToast("This doctor already has an overlapping schedule for that weekday");
        return;
      }
    }
    if (module.id === "theatre") {
      const start = Number(values.startTime.slice(0, 2)) * 60 + Number(values.startTime.slice(3, 5));
      const duration = Number(values.durationMinutes);
      const turnaround = Number(values.turnaroundMinutes);
      const holiday = moduleRecords.holidays.rows.some((row) => row.values.date === values.scheduledAt && row.values.status === "Closed" && (row.values.department === "All departments" || row.values.department === staffById(values.surgeonId)?.department || row.values.department === "Surgery"));
      if (holiday) {
        showToast("The theatre is unavailable on this hospital holiday");
        return;
      }
      const overlap = moduleRecords.theatre.rows.some((row) => {
        const item = row.values;
        if (item.scheduledAt !== values.scheduledAt || item.status === "Cancelled") return false;
        const otherStart = Number(item.startTime.slice(0, 2)) * 60 + Number(item.startTime.slice(3, 5));
        const otherDuration = Number(item.durationMinutes);
        const roomCollision = item.room === values.room
          && start < otherStart + otherDuration + Number(item.turnaroundMinutes)
          && otherStart < start + duration + turnaround;
        const surgeonCollision = item.surgeonId === values.surgeonId
          && start < otherStart + otherDuration
          && otherStart < start + duration;
        return roomCollision || surgeonCollision;
      });
      if (overlap || start + duration + turnaround > 24 * 60) {
        showToast(overlap ? "The room or surgeon already has an overlapping theatre booking" : "Procedure and turnaround must fit within the day");
        return;
      }
    }
    if (module.id === "staffing") {
      if (values.endTime === values.startTime) {
        showToast("Shift start and end times cannot be identical");
        return;
      }
      const toAbsoluteMinutes = (date, time) => {
        const [year, month, day] = date.split("-").map(Number);
        const [hours, minutes] = time.split(":").map(Number);
        return Date.UTC(year, month - 1, day, hours, minutes) / 60_000;
      };
      const candidateStart = toAbsoluteMinutes(values.shiftDate, values.startTime);
      const candidateEndBase = toAbsoluteMinutes(values.shiftDate, values.endTime);
      const candidateEnd = candidateEndBase <= candidateStart ? candidateEndBase + 1440 : candidateEndBase;
      const overlapsShift = moduleRecords.staffing.rows.some((row) => {
        const item = row.values;
        if (item.staffId !== values.staffId) return false;
        const otherStart = toAbsoluteMinutes(item.shiftDate, item.startTime);
        const otherEndBase = toAbsoluteMinutes(item.shiftDate, item.endTime);
        const otherEnd = otherEndBase <= otherStart ? otherEndBase + 1440 : otherEndBase;
        return candidateStart < otherEnd && otherStart < candidateEnd;
      });
      if (overlapsShift) {
        showToast("This staff member already has an overlapping shift on that date");
        return;
      }
    }
    const record = { id: `${module.prefix}-${String(moduleRecords[module.id].next++).padStart(4, "0")}`, values };
    moduleRecords[module.id].rows.unshift(record);
    closeModal();
    renderHospitalModules();
    recordActivity("▤", "blue", `<strong>${escapeHtml(module.title)} demo record added</strong>`, escapeHtml(record.id));
    showToast(`${module.title} demo record added`);
  });
  $("[data-modal-cancel]").addEventListener("click", closeModal);
}

function exportModuleRecords() {
  const module = moduleCatalog.find((item) => item.id === selectedModuleId);
  if (!module) return;
  const headers = ["Reference", ...module.fields.map((field) => field.label)];
  const rows = moduleRecords[module.id].rows.map((record) => [
    record.id,
    ...module.fields.map((field) => field.id === module.statusField
      ? moduleRecordStatus(module, record)
      : moduleDisplayValue(field, record.values[field.id]))
  ]);
  const csvValue = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const csv = [headers, ...rows].map((row) => row.map(csvValue).join(",")).join("\r\n");
  const file = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${module.id}-demo-records.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderHospitalModules() {
  renderModuleWorkspace();
}

function renderLaboratory(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const activeOrders = labOrders.filter((order) => !["Complete", "Cancelled"].includes(order.status));
  const filtered = [...labOrders]
    .sort((a, b) => b.orderedAt - a.orderedAt)
    .filter((order) => {
      const patient = patientById(order.patientId);
      return `${order.id} ${patient?.name ?? ""} ${order.test} ${order.specimen} ${order.requester}`.toLowerCase().includes(normalizedQuery);
    });

  $("#lab-active-count").textContent = activeOrders.length;
  $("#lab-ordered-count").textContent = labOrders.filter((order) => order.status === "Ordered").length;
  $("#lab-progress-count").textContent = labOrders.filter((order) => ["Collected", "Processing"].includes(order.status)).length;
  $("#lab-complete-count").textContent = labOrders.filter((order) => order.status === "Complete").length;
  $("#lab-count").textContent = activeOrders.length;
  $("#lab-queue").innerHTML = filtered.map((order) => {
    const patient = patientById(order.patientId);
    if (!patient) return "";
    return `<tr>
      <td><strong>${escapeHtml(order.id)}</strong><div class="sample-barcode"><span aria-hidden="true"></span><code>${escapeHtml(order.sampleId)}</code></div><div class="patient-meta">${escapeHtml(order.orderedAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }))}</div></td>
      <td><div class="patient-cell"><span class="avatar ${patient.color}">${escapeHtml(initials(patient.name))}</span><span><span class="patient-name">${escapeHtml(patient.name)}</span><span class="patient-meta">${escapeHtml(patient.id)}</span></span></div></td>
      <td>${escapeHtml(order.test)}</td>
      <td>${escapeHtml(order.specimen)}</td>
      <td>${escapeHtml(order.requester)}</td>
      <td><select class="appointment-status-select lab-status-select" data-lab-status="${escapeHtml(order.id)}" aria-label="Demo status for ${escapeHtml(order.id)}"${["Complete", "Cancelled"].includes(order.status) ? " disabled" : ""}>${labStatuses.map((status) => `<option${status === order.status ? " selected" : ""}>${status}</option>`).join("")}</select></td>
      <td><input class="lab-result-input" data-lab-result="${escapeHtml(order.id)}" maxlength="160" aria-label="Fictional result note for ${escapeHtml(order.id)}" placeholder="Demo result" value="${escapeHtml(order.result ?? "")}" /></td>
    </tr>`;
  }).join("");
  $("#lab-empty").classList.toggle("hidden", filtered.length > 0);
}

function renderAudit() {
  $("#audit-list").innerHTML = activities.map((activity) => `
    <div class="audit-row"><span class="activity-icon activity-${activity.kind}">${activity.icon}</span><div class="audit-description">${activity.text}<br><span style="color:#858c9e">${activity.detail}</span></div><time class="audit-timestamp">${activity.time}</time></div>
  `).join("");
}

function renderAll() {
  renderDashboard();
  renderPatients($("#patient-search").value);
  renderAppointments($("#appointment-search").value);
  renderTeam();
  renderEmergency($("#ed-search").value);
  renderLaboratory($("#lab-search").value);
  renderAdmissions($("#admissions-search").value);
  renderNursing($("#nursing-search").value);
  renderHospitalModules();
  renderAudit();
}

function navigate(page) {
  if (!$(`#page-${page}`)) return;
  currentPage = page;
  $$(".page-view").forEach((view) => view.classList.toggle("active", view.id === `page-${page}`));
  $$(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.page === page));
  const current = page === "dashboard" ? "Overview" : page === "team" ? "Care team" : page === "emergency" ? "Emergency department" : page === "laboratory" ? "Laboratory" : page === "admissions" ? "Admissions & discharges" : page === "nursing" ? "Nursing workflows" : page === "modules" ? "More modules" : page.charAt(0).toUpperCase() + page.slice(1);
  $("#breadcrumb-current").textContent = current;
  document.title = `${current} | Ottawa hospital`;
  $("#sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function recordActivity(icon, kind, text, detail) {
  const time = new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }).format(new Date());
  activities.unshift({ icon, kind, text, detail, time: `Today, ${time}` });
  renderAll();
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  $("#toast-region").append(toast);
  window.setTimeout(() => toast.remove(), 3000);
}

function closeModal() {
  $("#modal-root").innerHTML = "";
  document.removeEventListener("keydown", handleModalKeydown);
}

function handleModalKeydown(event) {
  if (event.key === "Escape") closeModal();
}

function openModal(content) {
  const root = $("#modal-root");
  root.innerHTML = `<div class="modal-backdrop" role="presentation"><section class="modal" role="dialog" aria-modal="true">${content}</section></div>`;
  root.querySelector(".modal-backdrop").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeModal();
  });
  root.querySelector(".modal-close").addEventListener("click", closeModal);
  document.addEventListener("keydown", handleModalKeydown);
  root.querySelector("input, select, button")?.focus();
}

function openPatientForm() {
  openModal(`<div class="modal-header"><div><h2>Register a patient</h2><p>Add a patient to the current demo session.</p></div><button class="modal-close" aria-label="Close dialog">×</button></div>
    <form id="patient-form"><div class="form-grid">
      <div class="form-field"><label for="patient-first">First name *</label><input id="patient-first" name="firstName" required maxlength="60" autocomplete="given-name" placeholder="e.g. Avery" /></div>
      <div class="form-field"><label for="patient-last">Last name *</label><input id="patient-last" name="lastName" required maxlength="60" autocomplete="family-name" placeholder="e.g. Morgan" /></div>
      <div class="form-field"><label for="patient-dob">Date of birth *</label><input id="patient-dob" name="dob" type="date" required max="${isoDate(today)}" /></div>
      <div class="form-field"><label for="patient-phone">Phone *</label><input id="patient-phone" name="phone" required maxlength="30" type="tel" autocomplete="tel" placeholder="(555) 000-0000" /></div>
      <div class="form-field full"><label for="patient-email">Email</label><input id="patient-email" name="email" type="email" maxlength="120" autocomplete="email" placeholder="patient@example.test" /></div>
      <div class="form-field"><label for="patient-insurer">Insurance provider</label><input id="patient-insurer" name="insuranceProvider" maxlength="100" placeholder="Fictional provider" /></div>
      <div class="form-field"><label for="patient-policy">Policy reference</label><input id="patient-policy" name="policyNumber" maxlength="60" placeholder="Demo reference" /></div>
      <div class="form-field"><label for="patient-emergency-contact">Emergency contact</label><input id="patient-emergency-contact" name="emergencyContact" maxlength="100" placeholder="Fictional contact" /></div>
      <div class="form-field"><label for="patient-emergency-phone">Emergency contact phone</label><input id="patient-emergency-phone" name="emergencyPhone" type="tel" maxlength="30" placeholder="(555) 000-0000" /></div>
    </div><div class="modal-notice">Demo only: enter fictional information. This form does not store or transmit real patient data.</div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-modal-cancel>Cancel</button><button type="submit" class="button button-primary">Register patient</button></div></form>`);
  $("#patient-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const patient = {
      id: `PT-${sequence++}`,
      name: `${form.get("firstName").trim()} ${form.get("lastName").trim()}`,
      dob: form.get("dob"),
      phone: form.get("phone").trim(),
      email: form.get("email").trim() || "No email provided",
      insuranceProvider: form.get("insuranceProvider").trim(),
      policyNumber: form.get("policyNumber").trim(),
      emergencyContact: form.get("emergencyContact").trim(),
      emergencyPhone: form.get("emergencyPhone").trim(),
      lastVisit: isoDate(today),
      color: ["avatar-blue", "avatar-pink", "avatar-green", "avatar-amber", "avatar-lilac", "avatar-teal"][patients.length % 6]
    };
    patients.unshift(patient);
    closeModal();
    renderAll();
    navigate("patients");
    recordActivity("＋", "blue", "<strong>New patient registered</strong>", `${escapeHtml(patient.name)} · ${escapeHtml(patient.id)}`);
    showToast(`Patient ${patient.name} registered`);
  });
  $("[data-modal-cancel]").addEventListener("click", closeModal);
}

function openAppointmentForm(editingAppointment = null) {
  if (patients.length === 0) {
    showToast("Register a patient before scheduling an appointment");
    navigate("patients");
    return;
  }
  const editing = Boolean(editingAppointment);
  const defaultValue = (field, fallback = "") => escapeHtml(editingAppointment?.[field] ?? fallback);
  openModal(`<div class="modal-header"><div><h2>${editing ? "Reschedule appointment" : "Schedule an appointment"}</h2><p>Create or move a visit for a patient and care provider.</p></div><button class="modal-close" aria-label="Close dialog">×</button></div>
    <form id="appointment-form"><div class="form-grid">
      <div class="form-field full"><label for="appointment-patient">Patient *</label><select id="appointment-patient" name="patientId" required>${patients.map((patient) => `<option value="${escapeHtml(patient.id)}"${patient.id === editingAppointment?.patientId ? " selected" : ""}>${escapeHtml(patient.name)} · ${escapeHtml(patient.id)}</option>`).join("")}</select></div>
      <div class="form-field full"><label for="appointment-provider">Doctor *</label><select id="appointment-provider" name="staffId" required>${staff.filter((person) => person.id.startsWith("D-")).map((person) => `<option value="${escapeHtml(person.id)}"${person.id === editingAppointment?.staffId ? " selected" : ""}>${escapeHtml(person.name)} · ${escapeHtml(person.department)}</option>`).join("")}</select><span class="field-help">Booking checks the doctor’s weekday availability calendar and overlapping appointments.</span></div>
      <div class="form-field"><label for="appointment-date">Date *</label><input id="appointment-date" name="date" type="date" required min="${editing ? "" : isoDate(today)}" value="${defaultValue("date", isoDate(today))}" /></div>
      <div class="form-field"><label for="appointment-time">Time *</label><input id="appointment-time" name="time" type="time" required value="${defaultValue("time", "09:00")}" /></div>
      <div class="form-field"><label for="appointment-duration">Slot length *</label><select id="appointment-duration" name="durationMinutes" required><option value="15"${Number(editingAppointment?.durationMinutes ?? 30) === 15 ? " selected" : ""}>15 minutes</option><option value="30"${Number(editingAppointment?.durationMinutes ?? 30) === 30 ? " selected" : ""}>30 minutes</option></select></div>
      <div class="form-field full"><label for="appointment-type">Visit type *</label><select id="appointment-type" name="type" required><option>Consultation</option><option>Follow-up</option><option>Wellness visit</option><option>Diagnostic test</option><option>Telemedicine (demo)</option></select></div>
      <div class="form-field"><label for="appointment-booking">Booking channel *</label><select id="appointment-booking" name="bookingMethod" required>${["Online", "Walk-in"].map((value) => `<option${value === (editingAppointment?.bookingMethod ?? "Online") ? " selected" : ""}>${value}</option>`).join("")}</select></div>
      <div class="form-field"><label for="appointment-reminder">Reminder preference</label><select id="appointment-reminder" name="reminder">${["None", "Email (simulated)", "SMS (simulated)"].map((value) => `<option${value === (editingAppointment?.reminder ?? "None") ? " selected" : ""}>${value}</option>`).join("")}</select></div>
    </div><div class="modal-notice">Demo only: no email or SMS reminders are sent. Appointment details are held only in this browser session and reset on refresh.</div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-modal-cancel>Cancel</button><button type="submit" class="button button-primary">${editing ? "Save reschedule" : "Schedule appointment"}</button></div></form>`);
  $("#appointment-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const patient = patientById(form.get("patientId"));
    const provider = staffById(form.get("staffId"));
    if (!patient || !provider) {
      showToast("Select a valid patient and provider");
      return;
    }
    const date = String(form.get("date"));
    const time = String(form.get("time"));
    const durationMinutes = Number(form.get("durationMinutes"));
    const startMinutes = Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
    if (!["15", "30"].includes(String(durationMinutes)) || !/^\d{2}:\d{2}$/.test(time) || startMinutes < 0 || startMinutes % 15 !== 0 || startMinutes + durationMinutes > 24 * 60) {
      showToast("Choose a valid appointment time and 15- or 30-minute slot");
      return;
    }
    const conflictingAppointment = appointments.find((appointment) => {
      if (appointment.id === editingAppointment?.id || appointment.staffId !== provider.id || appointment.date !== date || appointment.status === "Cancelled") return false;
      const existingStart = Number(appointment.time.slice(0, 2)) * 60 + Number(appointment.time.slice(3, 5));
      return startMinutes < existingStart + Number(appointment.durationMinutes ?? 30) && existingStart < startMinutes + durationMinutes;
    });
    if (conflictingAppointment) {
      showToast("That provider already has an overlapping demo appointment");
      return;
    }
    const holiday = moduleRecords.holidays.rows.some((row) => row.values.date === date && row.values.status === "Closed" && (row.values.department === "All departments" || row.values.department === provider.department));
    if (holiday) {
      showToast("This department is closed for a hospital holiday");
      return;
    }
    const weekday = new Intl.DateTimeFormat("en", { weekday: "long" }).format(new Date(`${date}T12:00:00`));
    const endTime = `${String(Math.floor((startMinutes + durationMinutes) / 60)).padStart(2, "0")}:${String((startMinutes + durationMinutes) % 60).padStart(2, "0")}`;
    const availability = moduleRecords.availability.rows
      .map((record) => record.values)
      .find((slot) => slot.staffId === provider.id && slot.weekday === weekday && slot.status === "Available" && slot.startTime <= time && slot.endTime >= endTime);
    if (!availability) {
      showToast("That doctor is not available for the selected weekday and time");
      return;
    }
    const appointmentData = {
      patientId: patient.id, staffId: provider.id, date, time, durationMinutes,
      type: form.get("type"), bookingMethod: form.get("bookingMethod"), reminder: form.get("reminder")
    };
    if (editingAppointment) Object.assign(editingAppointment, appointmentData);
    else appointments.push({ ...appointmentData, id: `AP-${2401 + appointments.length}`, token: appointments.length + 1, status: "Scheduled" });
    closeModal();
    renderAll();
    navigate("appointments");
    recordActivity("◷", "orange", `<strong>Appointment ${editing ? "rescheduled" : "scheduled"}</strong>`, `${escapeHtml(patient.name)} · ${escapeHtml(provider.department)}`);
    showToast(`Appointment ${editing ? "rescheduled" : "scheduled"} for ${patient.name}`);
  });
  $("[data-modal-cancel]").addEventListener("click", closeModal);
}

function openEmergencyArrivalForm() {
  openModal(`<div class="modal-header"><div><h2>Record demo arrival</h2><p>Add a fictional entry to the ED simulation queue.</p></div><button class="modal-close" aria-label="Close dialog">×</button></div>
    <form id="ed-arrival-form"><div class="form-grid">
      <div class="form-field"><label for="ed-name">Fictional display name *</label><input id="ed-name" name="name" required maxlength="80" placeholder="e.g. Riley Example" /></div>
      <div class="form-field"><label for="ed-mode">Arrival by *</label><select id="ed-mode" name="arrivalBy" required><option>Walk-in</option><option>Ambulance</option><option>Transfer</option></select></div>
      <div class="form-field"><label for="ed-ambulance-ref">Demo transport reference</label><input id="ed-ambulance-ref" name="transportReference" maxlength="40" placeholder="Fictional vehicle / transfer ID" /></div>
      <div class="form-field full"><label for="ed-concern">Demo presenting concern *</label><input id="ed-concern" name="concern" required maxlength="120" placeholder="Fictional scenario only" /></div>
      <div class="form-field full"><label for="ed-priority">Demo priority *</label><select id="ed-priority" name="priority" required>${[1, 2, 3, 4, 5].map((priority) => `<option>Priority ${priority}</option>`).join("")}</select><span class="field-help">Illustrative labels only; not a clinical triage scale.</span></div>
    </div><div class="modal-notice">Simulation only. Do not enter identifying or real health information, or use this demo to triage actual patients.</div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-modal-cancel>Cancel</button><button type="submit" class="button button-primary">Add demo arrival</button></div></form>`);
  $("#ed-arrival-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const concern = String(form.get("concern")).trim();
    if (!name || !concern) {
      showToast("Enter a demo name and presenting concern");
      return;
    }
    const arrival = {
      id: `ED-${edSequence++}`,
      name,
      concern,
      arrivalBy: form.get("arrivalBy"),
      transportReference: String(form.get("transportReference") ?? "").trim(),
      priority: form.get("priority"),
      status: "Waiting",
      room: "",
      arrivedAt: new Date()
    };
    edArrivals.unshift(arrival);
    closeModal();
    renderAll();
    recordActivity("＋", "orange", "<strong>ED demo arrival recorded</strong>", `${escapeHtml(arrival.name)} · ${escapeHtml(arrival.id)}`);
    showToast("Demo arrival added to the ED queue");
  });
  $("[data-modal-cancel]").addEventListener("click", closeModal);
}

function openLabOrderForm() {
  openModal(`<div class="modal-header"><div><h2>Create demo test order</h2><p>Add a fictional order to the laboratory queue.</p></div><button class="modal-close" aria-label="Close dialog">×</button></div>
    <form id="lab-order-form"><div class="form-grid">
      <div class="form-field full"><label for="lab-patient">Fictional patient *</label><select id="lab-patient" name="patientId" required>${patients.map((patient) => `<option value="${escapeHtml(patient.id)}">${escapeHtml(patient.name)} · ${escapeHtml(patient.id)}</option>`).join("")}</select></div>
      <div class="form-field full"><label for="lab-test">Demo test *</label><select id="lab-test" name="test" required><option>Complete blood count (demo)</option><option>Basic metabolic panel (demo)</option><option>Urinalysis (demo)</option><option>Lipid panel (demo)</option><option>Culture (demo)</option><option>Other simulated test</option></select></div>
      <div class="form-field"><label for="lab-specimen">Specimen type *</label><select id="lab-specimen" name="specimen" required><option>Blood sample</option><option>Urine sample</option><option>Swab sample</option><option>Other simulated sample</option></select></div>
      <div class="form-field"><label for="lab-requester">Requested by *</label><select id="lab-requester" name="requester" required>${staff.filter((person) => person.role.includes("Doctor") || person.name.startsWith("Dr.")).map((person) => `<option>${escapeHtml(person.name)}</option>`).join("")}</select></div>
      <div class="form-field"><label for="lab-scheduled-date">Scheduled date *</label><input id="lab-scheduled-date" name="scheduledAt" type="date" required min="${isoDate(today)}" value="${shiftDate(1)}" /></div>
      <div class="form-field"><label for="lab-scheduled-time">Scheduled time *</label><input id="lab-scheduled-time" name="scheduledTime" type="time" required value="09:00" /></div>
    </div><div class="modal-notice">Simulation only. This does not create a real laboratory order, collect or process a specimen, or report results. Do not use real patient information.</div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-modal-cancel>Cancel</button><button type="submit" class="button button-primary">Add demo order</button></div></form>`);
  $("#lab-order-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const patient = patientById(form.get("patientId"));
    if (!patient) {
      showToast("Select a valid fictional patient");
      return;
    }
    const order = {
      id: `LAB-${labSequence++}`,
      sampleId: `SMP-LAB-${labSequence - 1}`,
      patientId: patient.id,
      test: String(form.get("test")),
      specimen: String(form.get("specimen")),
      requester: String(form.get("requester")),
      scheduledAt: String(form.get("scheduledAt")),
      scheduledTime: String(form.get("scheduledTime")),
      status: "Ordered",
      result: "",
      orderedAt: new Date()
    };
    labOrders.unshift(order);
    closeModal();
    renderAll();
    navigate("laboratory");
    recordActivity("＋", "violet", "<strong>Laboratory demo order created</strong>", `${escapeHtml(patient.name)} · ${escapeHtml(order.id)}`);
    showToast("Demo test order added");
  });
  $("[data-modal-cancel]").addEventListener("click", closeModal);
}

function openAdmissionForm() {
  const activeSourceIds = new Set(admissions.filter((admission) => admission.status !== "Discharged").map((admission) => admission.sourceId));
  const availablePatients = patients.filter((patient) => !activeSourceIds.has(patient.id));
  const availableArrivals = edArrivals.filter((arrival) => !["Admitted", "Discharged"].includes(arrival.status) && !activeSourceIds.has(arrival.id));
  const availableBeds = inpatientBeds.filter((bed) => !admissions.some((admission) => admission.status !== "Discharged" && admission.bed === bed.id));
  if (availablePatients.length === 0 && availableArrivals.length === 0) {
    showToast("No eligible fictional patients are available to admit");
    return;
  }
  if (availableBeds.length === 0) {
    showToast("No demo inpatient beds are available");
    return;
  }
  const bedOptionsForService = (service) => availableBeds
    .filter((bed) => bed.unit === service)
    .map((bed) => `<option value="${escapeHtml(bed.id)}">${escapeHtml(bed.id)} · ${escapeHtml(bed.unit)}</option>`)
    .join("");
  openModal(`<div class="modal-header"><div><h2>Admit a demo patient</h2><p>Create an inpatient movement and assign a demo bed.</p></div><button class="modal-close" aria-label="Close dialog">×</button></div>
    <form id="admission-form"><div class="form-grid">
      <div class="form-field full"><label for="admission-patient">Fictional patient *</label><select id="admission-patient" name="patientSource" required><optgroup label="Patient directory">${availablePatients.map((patient) => `<option value="patient:${escapeHtml(patient.id)}">${escapeHtml(patient.name)} · ${escapeHtml(patient.id)}</option>`).join("") || `<option disabled>No eligible directory patients</option>`}</optgroup><optgroup label="Emergency department">${availableArrivals.map((arrival) => `<option value="ed:${escapeHtml(arrival.id)}">${escapeHtml(arrival.name)} · ED ${escapeHtml(arrival.id)}</option>`).join("") || `<option disabled>No eligible ED arrivals</option>`}</optgroup></select></div>
      <div class="form-field"><label for="admission-service">Inpatient service *</label><select id="admission-service" name="service" required><option>Medical</option><option>Surgical</option></select></div>
      <div class="form-field"><label for="admission-bed">Demo bed *</label><select id="admission-bed" name="bed" required>${bedOptionsForService("Medical")}</select></div>
    </div><div class="modal-notice">Simulation only. This does not create a real hospital admission. Use fictional entries; do not use this demo to direct patient care.</div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-modal-cancel>Cancel</button><button type="submit" class="button button-primary">Admit demo patient</button></div></form>`);
  $("#admission-service").addEventListener("change", (event) => {
    $("#admission-bed").innerHTML = bedOptionsForService(event.target.value);
  });
  $("#admission-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const [sourceType, sourceId] = String(form.get("patientSource")).split(":");
    const isEmergency = sourceType === "ed";
    const person = isEmergency ? edArrivals.find((arrival) => arrival.id === sourceId && !["Admitted", "Discharged"].includes(arrival.status)) : patientById(sourceId);
    const bed = inpatientBeds.find((item) => item.id === form.get("bed"));
    const service = String(form.get("service"));
    const bedOccupied = admissions.some((admission) => admission.status !== "Discharged" && admission.bed === form.get("bed"));
    const alreadyAdmitted = admissions.some((admission) => admission.status !== "Discharged" && admission.sourceId === sourceId);
    if (!person || !bed || bed.unit !== service || bedOccupied || alreadyAdmitted) {
      showToast("That patient or demo bed is no longer available");
      closeModal();
      renderAll();
      return;
    }
    const admission = {
      id: `ADM-${admissionSequence++}`,
      patientId: sourceId,
      patientName: person.name,
      source: isEmergency ? "Emergency department" : "Patient directory",
      sourceId,
      service,
      bed: bed.id,
      status: "Admitted",
      admittedAt: new Date()
    };
    admissions.unshift(admission);
    if (isEmergency) {
      person.status = "Admitted";
      person.room = "";
    }
    closeModal();
    renderAll();
    navigate("admissions");
    recordActivity("＋", "blue", "<strong>Demo admission created</strong>", `${escapeHtml(admission.patientName)} · ${escapeHtml(admission.id)} · ${escapeHtml(admission.bed)}`);
    showToast("Demo admission created");
  });
  $("[data-modal-cancel]").addEventListener("click", closeModal);
}

function openNursingTaskForm() {
  const activeAdmissions = admissions.filter((admission) => admission.status !== "Discharged");
  const nurses = staff.filter((person) => person.id.startsWith("N-"));
  if (activeAdmissions.length === 0) {
    showToast("Create an active demo admission before adding a nursing task");
    navigate("admissions");
    return;
  }
  openModal(`<div class="modal-header"><div><h2>Add a nursing demo task</h2><p>Assign an operational task to a demo nurse.</p></div><button class="modal-close" aria-label="Close dialog">×</button></div>
    <form id="nursing-task-form"><div class="form-grid">
      <div class="form-field full"><label for="nursing-admission">Fictional inpatient *</label><select id="nursing-admission" name="admissionId" required>${activeAdmissions.map((admission) => `<option value="${escapeHtml(admission.id)}">${escapeHtml(admission.patientName)} · ${escapeHtml(admission.bed || "Bed unassigned")}</option>`).join("")}</select></div>
      <div class="form-field full"><label for="nursing-task-type">Demo task *</label><select id="nursing-task-type" name="task" required><option>Routine observation round (demo)</option><option>Comfort check (demo)</option><option>Mobility assistance (demo)</option><option>Shift handover check (demo)</option></select></div>
      <div class="form-field full"><label for="nursing-assignee">Assigned nurse *</label><select id="nursing-assignee" name="nurseId" required>${nurses.map((nurse) => `<option value="${escapeHtml(nurse.id)}">${escapeHtml(nurse.name)}</option>`).join("")}</select></div>
    </div><div class="modal-notice">Demo task only. This is not a care plan or clinical instruction. Use fictional entries and do not record real patient or health information.</div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-modal-cancel>Cancel</button><button type="submit" class="button button-primary">Add demo task</button></div></form>`);
  $("#nursing-task-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const admission = admissions.find((item) => item.id === form.get("admissionId") && item.status !== "Discharged");
    const nurse = staffById(form.get("nurseId"));
    if (!admission || !nurse || !nurse.id.startsWith("N-")) {
      showToast("Select an active demo admission and a valid nurse");
      closeModal();
      renderAll();
      return;
    }
    const task = {
      id: `NUR-${nursingSequence++}`,
      admissionId: admission.id,
      patientName: admission.patientName,
      task: String(form.get("task")),
      nurseId: nurse.id,
      status: "Open",
      createdAt: new Date()
    };
    nursingTasks.unshift(task);
    closeModal();
    renderAll();
    navigate("nursing");
    recordActivity("✓", "violet", "<strong>Nursing demo task created</strong>", `${escapeHtml(task.patientName)} · ${escapeHtml(task.id)}`);
    showToast("Nursing demo task added");
  });
  $("[data-modal-cancel]").addEventListener("click", closeModal);
}

function openPatientProfile(patientId) {
  const patient = patientById(patientId);
  if (!patient) return;
  const visits = sortAppointments(appointments.filter((appointment) => appointment.patientId === patient.id));
  const nextVisit = visits[0];
  const provider = nextVisit ? staffById(nextVisit.staffId) : null;
  openModal(`<div class="modal-header"><div><p class="eyebrow">PATIENT PROFILE</p><h2>Patient details</h2></div><button class="modal-close" aria-label="Close dialog">×</button></div>
    <div class="profile-detail-top"><span class="avatar ${patient.color}">${escapeHtml(initials(patient.name))}</span><div><strong>${escapeHtml(patient.name)}</strong><small>${escapeHtml(patient.id)}</small></div></div>
    <div class="profile-detail-grid">
      <div><span class="detail-label">Date of birth</span><span class="detail-value">${escapeHtml(dateLabel(patient.dob, { year: "numeric", month: "long", day: "numeric" }))}</span></div>
      <div><span class="detail-label">Phone</span><span class="detail-value">${escapeHtml(patient.phone)}</span></div>
      <div><span class="detail-label">Email</span><span class="detail-value">${escapeHtml(patient.email)}</span></div>
      <div><span class="detail-label">Last visit</span><span class="detail-value">${escapeHtml(dateLabel(patient.lastVisit, { year: "numeric", month: "short", day: "numeric" }))}</span></div>
      <div><span class="detail-label">Insurance provider</span><span class="detail-value">${escapeHtml(patient.insuranceProvider || "Not provided")}</span></div>
      <div><span class="detail-label">Policy reference</span><span class="detail-value">${escapeHtml(patient.policyNumber || "Not provided")}</span></div>
      <div><span class="detail-label">Emergency contact</span><span class="detail-value">${escapeHtml(patient.emergencyContact || "Not provided")}</span></div>
      <div><span class="detail-label">Emergency contact phone</span><span class="detail-value">${escapeHtml(patient.emergencyPhone || "Not provided")}</span></div>
      <div><span class="detail-label">Appointments</span><span class="detail-value">${visits.length} scheduled</span></div>
      <div><span class="detail-label">Next scheduled provider</span><span class="detail-value">${escapeHtml(provider?.name ?? "Not assigned")}</span></div>
    </div><div class="modal-notice">Demo profile only. Not a medical record. Do not enter real patient information.</div>
    <div class="modal-actions"><button class="button button-secondary" data-modal-cancel>Close</button><button class="button button-primary" data-action="profile-new-appointment" data-patient-id="${escapeHtml(patient.id)}">New appointment</button></div>`);
  $("[data-modal-cancel]").addEventListener("click", closeModal);
  $("[data-action='profile-new-appointment']").addEventListener("click", (event) => {
    const patientIdValue = event.currentTarget.dataset.patientId;
    closeModal();
    openAppointmentForm();
    const patientSelect = $("#appointment-patient");
    if (patientSelect) patientSelect.value = patientIdValue;
  });
}

function handleNavigation(event) {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    event.preventDefault();
    navigate(pageButton.dataset.page);
  }
}

document.addEventListener("click", (event) => {
  handleNavigation(event);
  const actionElement = event.target.closest("[data-action]");
  const action = actionElement?.dataset.action;
  if (action === "new-patient") openPatientForm();
  if (action === "new-appointment") openAppointmentForm();
  if (action === "new-ed-arrival") openEmergencyArrivalForm();
  if (action === "new-lab-order") openLabOrderForm();
  if (action === "new-admission") openAdmissionForm();
  if (action === "new-nursing-task") openNursingTaskForm();
  if (action === "open-module") {
    selectedModuleId = actionElement.dataset.module;
    moduleSearchQuery = "";
    renderModuleWorkspace();
  }
  if (action === "module-directory") {
    selectedModuleId = "";
    moduleSearchQuery = "";
    renderHospitalModules();
  }
  if (action === "new-module-record") openModuleRecordForm();
  if (action === "export-module") exportModuleRecords();
  const calendarViewButton = event.target.closest("[data-calendar-view]");
  if (calendarViewButton) {
    if (calendarViewButton.closest("#page-appointments, .appointment-calendar")) appointmentCalendarView = calendarViewButton.dataset.calendarView;
    else moduleCalendarView = calendarViewButton.dataset.calendarView;
    renderAppointmentCalendar();
    if (selectedModuleId) renderModuleCalendar(selectedModuleId);
  }
  const patientRow = event.target.closest("[data-patient-profile]");
  if (patientRow) openPatientProfile(patientRow.dataset.patientProfile);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const expandedCalendar = $(".calendar-expanded");
    if (expandedCalendar) {
      const button = expandedCalendar.querySelector("[data-expand-calendar]");
      if (button) setCalendarExpanded(button, false);
    }
  }
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-patient-profile]")) {
    event.preventDefault();
    openPatientProfile(event.target.dataset.patientProfile);
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#global-search").focus();
  }
});
$("#patient-search").addEventListener("input", (event) => renderPatients(event.target.value));
$("#appointment-search").addEventListener("input", (event) => renderAppointments(event.target.value));
$("#appointment-calendar-grid").addEventListener("click", (event) => {
  const appointmentId = event.target.closest("[data-appointment-edit]")?.dataset.appointmentEdit;
  const appointment = appointments.find((item) => item.id === appointmentId);
  if (appointment) openAppointmentForm(appointment);
});
document.querySelectorAll("[data-expand-calendar]").forEach((button) => {
  button.addEventListener("click", () => setCalendarExpanded(button, button.getAttribute("aria-expanded") !== "true"));
});
$("#appointment-table").addEventListener("click", (event) => {
  const appointmentId = event.target.closest("[data-appointment-edit]")?.dataset.appointmentEdit;
  const appointment = appointments.find((item) => item.id === appointmentId);
  if (appointment) openAppointmentForm(appointment);
});
$("#module-calendar-today").addEventListener("click", () => {
  appointmentCalendarDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (selectedModuleId) renderModuleCalendar(selectedModuleId);
});
$("#module-calendar-previous").addEventListener("click", () => shiftCalendarDate(-1, moduleCalendarView));
$("#module-calendar-next").addEventListener("click", () => shiftCalendarDate(1, moduleCalendarView));
$("#calendar-today").addEventListener("click", () => {
  appointmentCalendarDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  renderAppointmentCalendar();
});
$("#calendar-previous").addEventListener("click", () => shiftCalendarDate(-1, appointmentCalendarView));
$("#calendar-next").addEventListener("click", () => shiftCalendarDate(1, appointmentCalendarView));
$("#calendar-doctor-filter").addEventListener("change", (event) => {
  appointmentDoctorFilter = event.target.value;
  renderAppointmentCalendar();
});
$("#calendar-department-filter").addEventListener("change", (event) => {
  appointmentDepartmentFilter = event.target.value;
  renderAppointmentCalendar();
});
$("#calendar-date-filter").addEventListener("change", (event) => {
  if (!event.target.value) return;
  appointmentCalendarDate = dateFromIso(event.target.value);
  renderAppointmentCalendar();
});
$("#calendar-slot-length").addEventListener("change", (event) => {
  appointmentSlotMinutes = Number(event.target.value);
  renderAppointmentCalendar();
});
$("#portal-patient-filter").addEventListener("change", (event) => {
  portalCalendarPatientId = event.target.value;
  renderModuleCalendar("portal");
});
$("#calendar-module-department").addEventListener("change", (event) => {
  moduleCalendarDepartmentFilter = event.target.value;
  if (selectedModuleId) renderModuleCalendar(selectedModuleId);
});
$("#calendar-theatre-room").addEventListener("change", (event) => {
  moduleCalendarRoomFilter = event.target.value;
  if (selectedModuleId) renderModuleCalendar(selectedModuleId);
});
document.addEventListener("input", (event) => {
  if (event.target.id !== "module-search") return;
  moduleSearchQuery = event.target.value;
  renderModuleWorkspace();
  const search = $("#module-search");
  search.focus();
  search.setSelectionRange(moduleSearchQuery.length, moduleSearchQuery.length);
});
document.addEventListener("change", (event) => {
  const select = event.target.closest("[data-module-status]");
  if (!select) return;
  const module = moduleCatalog.find((item) => item.id === selectedModuleId);
  const record = module && moduleRecords[module.id].rows.find((item) => item.id === select.dataset.moduleStatus);
  const statusField = module?.fields.find((field) => field.id === module.statusField);
  if (!module || !record || !statusField || !moduleOptions(statusField).some(([value]) => value === select.value)) {
    showToast("Choose a valid demo status");
    renderModuleWorkspace();
    return;
  }
  record.values[module.statusField] = select.value;
  renderModuleWorkspace();
  recordActivity("✓", "green", `<strong>${escapeHtml(module.title)} status updated</strong>`, `${escapeHtml(record.id)} · ${escapeHtml(select.value)}`);
});
$("#global-search").addEventListener("input", (event) => {
  const query = event.target.value.trim();
  if (query) {
    navigate("patients");
    $("#patient-search").value = query;
    renderPatients(query);
  } else {
    $("#patient-search").value = "";
    renderPatients("");
  }
});
$("#appointment-table").addEventListener("change", (event) => {
  const appointmentId = event.target.dataset.appointmentStatus;
  if (!appointmentId) return;
  const appointment = appointments.find((item) => item.id === appointmentId);
  const patient = appointment && patientById(appointment.patientId);
  if (!appointment || !patient) return;
  if (!["Scheduled", "Checked in", "Completed", "Cancelled", "No-show"].includes(event.target.value)) {
    showToast("Choose a valid appointment status");
    renderAppointments($("#appointment-search").value);
    return;
  }
  appointment.status = event.target.value;
  renderAll();
  recordActivity("✓", "green", "<strong>Appointment status updated</strong>", `${escapeHtml(patient.name)} · ${escapeHtml(appointment.status)}`);
  showToast(`Appointment marked ${appointment.status.toLowerCase()}`);
});
$("#ed-queue").addEventListener("change", (event) => {
  const target = event.target;
  const arrivalId = target.dataset.edStatus || target.dataset.edRoom || target.dataset.edPriority;
  const arrival = edArrivals.find((item) => item.id === arrivalId);
  if (!arrival || ["Discharged", "Admitted"].includes(arrival.status)) return;

  if (target.dataset.edStatus) {
    arrival.status = target.value;
    if (arrival.status === "Discharged") arrival.room = "";
    recordActivity("✓", "orange", "<strong>ED demo status updated</strong>", `${escapeHtml(arrival.name)} · ${escapeHtml(arrival.status)}`);
    showToast(`${arrival.name}: demo status updated`);
    return;
  }

  if (target.dataset.edRoom) {
    const requestedRoom = target.value;
    const alreadyAssigned = requestedRoom && edArrivals.some((item) => item.id !== arrival.id && item.status !== "Discharged" && item.room === requestedRoom);
    if (alreadyAssigned) {
      showToast("That demo room is already assigned");
      renderEmergency($("#ed-search").value);
      return;
    }
    arrival.room = requestedRoom;
    recordActivity("▦", "blue", "<strong>ED demo room updated</strong>", `${escapeHtml(arrival.name)} · ${escapeHtml(requestedRoom || "Unassigned")}`);
    showToast(requestedRoom ? `${requestedRoom} assigned in demo` : "Demo room unassigned");
    return;
  }

  if (target.dataset.edPriority) {
    arrival.priority = target.value;
    recordActivity("!", "orange", "<strong>ED demo priority updated</strong>", `${escapeHtml(arrival.name)} · ${escapeHtml(arrival.priority)}`);
    showToast(`${arrival.name}: demo priority updated`);
  }
});
$("#lab-search").addEventListener("input", (event) => renderLaboratory(event.target.value));
$("#lab-queue").addEventListener("change", (event) => {
  const target = event.target;
  const resultOrderId = target.dataset.labResult;
  if (resultOrderId) {
    const resultOrder = labOrders.find((item) => item.id === resultOrderId);
    if (!resultOrder) return;
    resultOrder.result = target.value.trim();
    renderLaboratory($("#lab-search").value);
    recordActivity("▤", "violet", "<strong>Fictional lab result note saved</strong>", `${escapeHtml(resultOrder.id)} · ${escapeHtml(resultOrder.sampleId)}`);
    showToast("Fictional result note saved");
    return;
  }
  const orderId = target.dataset.labStatus;
  if (!orderId) return;
  const order = labOrders.find((item) => item.id === orderId);
  const patient = order && patientById(order.patientId);
  if (!order || !patient || ["Complete", "Cancelled"].includes(order.status)) return;
  if (!labStatuses.includes(target.value)) {
    showToast("Choose a valid demo order status");
    renderLaboratory($("#lab-search").value);
    return;
  }
  if (target.value === "Complete" && !order.result.trim()) {
    showToast("Add a fictional result note before completing this order");
    renderLaboratory($("#lab-search").value);
    return;
  }
  order.status = target.value;
  const activityKind = order.status === "Complete" ? "green" : "violet";
  recordActivity("▤", activityKind, "<strong>Laboratory demo order updated</strong>", `${escapeHtml(patient.name)} · ${escapeHtml(order.id)} · ${escapeHtml(order.status)}`);
  showToast(`Demo order ${order.id}: ${order.status.toLowerCase()}`);
});
$("#admissions-search").addEventListener("input", (event) => renderAdmissions(event.target.value));
$("#admissions-queue").addEventListener("change", (event) => {
  const target = event.target;
  const admissionId = target.dataset.admissionStatus || target.dataset.admissionBed;
  const admission = admissions.find((item) => item.id === admissionId);
  if (!admission || admission.status === "Discharged") return;

  if (target.dataset.admissionBed) {
    const targetBed = inpatientBeds.find((bed) => bed.id === target.value);
    const conflictingAdmission = admissions.find((item) => item.id !== admission.id && item.status !== "Discharged" && item.bed === target.value);
    if (target.value && (!targetBed || conflictingAdmission)) {
      showToast("That demo bed is not available");
      renderAdmissions($("#admissions-search").value);
      return;
    }
    admission.bed = target.value;
    admission.service = inpatientBeds.find((bed) => bed.id === target.value)?.unit ?? admission.service;
    recordActivity("▦", "blue", "<strong>Demo inpatient bed updated</strong>", `${escapeHtml(admission.patientName)} · ${escapeHtml(admission.bed || "Unassigned")}`);
    showToast(admission.bed ? `${admission.bed} assigned in demo` : "Demo bed unassigned");
    return;
  }

  if (!admissionStatuses.includes(target.value)) {
    showToast("Choose a valid demo admission status");
    renderAdmissions($("#admissions-search").value);
    return;
  }
  admission.status = target.value;
  if (admission.status === "Discharged") {
    admission.dischargedAt = new Date();
    admission.bed = "";
    if (admission.source === "Emergency department") {
      const arrival = edArrivals.find((item) => item.id === admission.sourceId);
      if (arrival) arrival.status = "Discharged";
    }
  }
  recordActivity("✓", "green", "<strong>Demo admission status updated</strong>", `${escapeHtml(admission.patientName)} · ${escapeHtml(admission.status)}`);
  showToast(`${admission.patientName}: demo status updated`);
});
$("#nursing-search").addEventListener("input", (event) => renderNursing(event.target.value));
$("#nursing-task-queue").addEventListener("change", (event) => {
  const taskId = event.target.dataset.nursingStatus;
  if (!taskId) return;
  const task = nursingTasks.find((item) => item.id === taskId);
  if (!task || ["Completed", "Cancelled"].includes(task.status)) return;
  if (!nursingStatuses.includes(event.target.value)) {
    showToast("Choose a valid demo task status");
    renderNursing($("#nursing-search").value);
    return;
  }
  task.status = event.target.value;
  recordActivity("✓", "violet", "<strong>Nursing demo task updated</strong>", `${escapeHtml(task.patientName)} · ${escapeHtml(task.id)} · ${escapeHtml(task.status)}`);
  showToast(`Demo task ${task.id}: ${task.status.toLowerCase()}`);
});
$("#handover-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const fromId = String(form.get("from"));
  const toId = String(form.get("to"));
  const message = String(form.get("message")).trim();
  if (!staffById(fromId)?.id.startsWith("N-") || !staffById(toId)?.id.startsWith("N-") || fromId === toId || !message) {
    showToast("Choose two different nurses and enter a demo message");
    return;
  }
  handoverMessages.unshift({ id: `HO-${handoverSequence++}`, fromId, toId, message, createdAt: new Date() });
  event.currentTarget.reset();
  renderNursing($("#nursing-search").value);
  recordActivity("↔", "violet", "<strong>Demo shift handover recorded</strong>", `${escapeHtml(staffById(fromId).name)} → ${escapeHtml(staffById(toId).name)}`);
  showToast("Demo handover message added");
});
$("#mobile-menu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
document.addEventListener("click", (event) => {
  if (window.innerWidth <= 640 && $("#sidebar").classList.contains("open") && !event.target.closest("#sidebar") && !event.target.closest("#mobile-menu")) {
    $("#sidebar").classList.remove("open");
  }
});

$("#ed-search").addEventListener("input", (event) => renderEmergency(event.target.value));
$("#admissions-search").addEventListener("input", (event) => renderAdmissions(event.target.value));
loadTheme();
setDateLabels();
renderAll();
