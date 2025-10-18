import { Activity, Equipment, FinanceMonth, Project, SafetyIncident } from "@/types";

export const projects: Project[] = [
  {
    id: "P-001",
    name: "Downtown Office Tower",
    client: "Acme Corp",
    manager: "S. Lee",
    status: "Active",
    budget: 12000000,
    spent: 6200000,
    startDate: "2025-01-10",
    endDate: "2026-03-30",
    percentComplete: 52,
    onSchedule: true,
  },
  {
    id: "P-002",
    name: "Riverside Apartments",
    client: "Urban Living LLC",
    manager: "J. Patel",
    status: "At Risk",
    budget: 8000000,
    spent: 5400000,
    startDate: "2024-11-01",
    endDate: "2025-12-15",
    percentComplete: 68,
    onSchedule: false,
  },
  {
    id: "P-003",
    name: "Logistics Warehouse",
    client: "FastShip",
    manager: "R. Gomez",
    status: "Active",
    budget: 5000000,
    spent: 2100000,
    startDate: "2025-03-01",
    endDate: "2025-12-01",
    percentComplete: 36,
    onSchedule: true,
  },
  {
    id: "P-004",
    name: "Community Hospital Wing",
    client: "City Health",
    manager: "D. Nguyen",
    status: "On Hold",
    budget: 3500000,
    spent: 900000,
    startDate: "2025-02-20",
    endDate: "2026-01-31",
    percentComplete: 20,
    onSchedule: false,
  },
  {
    id: "P-005",
    name: "Solar Farm Phase II",
    client: "GreenGrid",
    manager: "K. O'Neil",
    status: "Planned",
    budget: 6400000,
    spent: 250000,
    startDate: "2025-10-01",
    endDate: "2026-08-15",
    percentComplete: 2,
    onSchedule: true,
  },
];

export const equipment: Equipment[] = [
  {
    id: "E-101",
    name: "CAT 320 Excavator",
    type: "Excavator",
    status: "In Use",
    location: "Riverside Apartments",
    utilizationPct: 78,
  },
  {
    id: "E-102",
    name: "Komatsu WA270 Loader",
    type: "Loader",
    status: "Available",
    location: "Central Yard",
    utilizationPct: 44,
  },
  {
    id: "E-103",
    name: "Genie GS-1930 Lift",
    type: "Scissor Lift",
    status: "Maintenance",
    location: "Downtown Office Tower",
    utilizationPct: 61,
  },
  {
    id: "E-104",
    name: "Mack Granite Dump Truck",
    type: "Dump Truck",
    status: "In Use",
    location: "Logistics Warehouse",
    utilizationPct: 83,
  },
];

export const activities: Activity[] = [
  {
    id: "A-1",
    date: "2025-10-16T09:12:00Z",
    message: "Concrete pour completed for Level 12 - Downtown Office Tower",
    type: "Project",
  },
  {
    id: "A-2",
    date: "2025-10-15T14:22:00Z",
    message: "New RFI submitted for HVAC duct reroute - Riverside Apartments",
    type: "Project",
  },
  {
    id: "A-3",
    date: "2025-10-14T11:03:00Z",
    message: "Monthly safety meeting held - Logistics Warehouse",
    type: "Safety",
  },
  {
    id: "A-4",
    date: "2025-10-13T16:30:00Z",
    message: "Invoice #7742 approved - Urban Living LLC",
    type: "Finance",
  },
  {
    id: "A-5",
    date: "2025-10-12T08:45:00Z",
    message: "Scheduled maintenance started - Genie GS-1930 Lift",
    type: "Equipment",
  },
];

export const financeMonthly: FinanceMonth[] = [
  { month: "2025-06", budget: 3200000, spent: 2900000 },
  { month: "2025-07", budget: 3300000, spent: 3100000 },
  { month: "2025-08", budget: 3400000, spent: 3350000 },
  { month: "2025-09", budget: 3500000, spent: 3370000 },
  { month: "2025-10", budget: 3550000, spent: 3450000 },
];

export const safetyIncidents: SafetyIncident[] = [
  {
    id: "S-9001",
    date: "2025-10-10",
    severity: "Minor",
    status: "Open",
    description: "Laceration treated onsite",
    projectId: "P-003",
  },
  {
    id: "S-9002",
    date: "2025-09-28",
    severity: "Near Miss",
    status: "Closed",
    description: "Falling object narrowly avoided",
  },
  {
    id: "S-9003",
    date: "2025-09-15",
    severity: "Major",
    status: "Closed",
    description: "Hospitalization due to fall",
    projectId: "P-002",
  },
];

// Helpers
export const summary = {
  activeProjectsCount: projects.filter((p) => p.status === "Active" || p.status === "At Risk").length,
  openIncidentsCount: safetyIncidents.filter((i) => i.status === "Open").length,
  avgUtilizationPct:
    Math.round(
      (equipment.reduce((acc, e) => acc + e.utilizationPct, 0) / Math.max(equipment.length, 1)) * 10
    ) / 10,
  backlogValue: projects
    .filter((p) => p.status !== "Completed")
    .reduce((acc, p) => acc + Math.max(p.budget - p.spent, 0), 0),
};
