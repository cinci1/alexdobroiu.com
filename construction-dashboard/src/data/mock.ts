export type Project = {
  id: string;
  name: string;
  client: string;
  status: "planning" | "in_progress" | "completed" | "on_hold";
  startDate: string; // ISO
  endDate?: string; // ISO
  budget: number; // total budget
  costToDate: number; // accumulated cost
  progressPercent: number; // 0-100
};

export type Issue = {
  id: string;
  projectId: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  openDate: string;
  closedDate?: string;
};

export const projects: Project[] = [
  {
    id: "P-1001",
    name: "Downtown Office Tower",
    client: "Acme Financial",
    status: "in_progress",
    startDate: "2025-03-01",
    budget: 120_000_000,
    costToDate: 48_500_000,
    progressPercent: 42,
  },
  {
    id: "P-1002",
    name: "Riverside Apartments",
    client: "BlueRiver Holdings",
    status: "in_progress",
    startDate: "2025-01-15",
    budget: 65_000_000,
    costToDate: 31_200_000,
    progressPercent: 55,
  },
  {
    id: "P-1003",
    name: "City Sports Complex",
    client: "Metro Council",
    status: "planning",
    startDate: "2025-11-01",
    budget: 88_000_000,
    costToDate: 0,
    progressPercent: 4,
  },
  {
    id: "P-1004",
    name: "Southside School Renovation",
    client: "District 9",
    status: "completed",
    startDate: "2024-01-10",
    endDate: "2025-08-28",
    budget: 14_000_000,
    costToDate: 13_700_000,
    progressPercent: 100,
  },
];

export const issues: Issue[] = [
  { id: "I-1", projectId: "P-1001", title: "Rebar delivery delay", severity: "medium", openDate: "2025-06-25" },
  { id: "I-2", projectId: "P-1002", title: "Crane maintenance", severity: "high", openDate: "2025-07-02" },
  { id: "I-3", projectId: "P-1001", title: "Permit revision required", severity: "critical", openDate: "2025-09-15" },
  { id: "I-4", projectId: "P-1003", title: "Design change request", severity: "low", openDate: "2025-09-19" },
  { id: "I-5", projectId: "P-1002", title: "Material wastage exceeding threshold", severity: "medium", openDate: "2025-10-05" },
];
