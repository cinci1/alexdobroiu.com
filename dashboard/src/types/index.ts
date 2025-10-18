export type ProjectStatus =
  | "Planned"
  | "Active"
  | "On Hold"
  | "Completed"
  | "At Risk";

export interface Project {
  id: string;
  name: string;
  client: string;
  manager: string;
  status: ProjectStatus;
  budget: number; // in USD
  spent: number; // in USD
  startDate: string; // ISO date
  endDate: string; // ISO date
  percentComplete: number; // 0-100
  onSchedule: boolean;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  status: "Available" | "In Use" | "Maintenance" | "Out of Service";
  location: string;
  utilizationPct: number; // 0-100
}

export interface Activity {
  id: string;
  date: string; // ISO date
  message: string;
  type: "Project" | "Equipment" | "Safety" | "Finance";
}

export interface FinanceMonth {
  month: string; // e.g., 2025-01
  budget: number;
  spent: number;
}

export interface SafetyIncident {
  id: string;
  date: string; // ISO date
  severity: "Near Miss" | "Minor" | "Major";
  status: "Open" | "Closed";
  description: string;
  projectId?: string;
}
