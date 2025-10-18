import { issues, projects } from "@/data/mock";

export type Summary = {
  activeProjects: number;
  totalBudget: number;
  totalCostToDate: number;
  averageProgressPercent: number;
  openIssues: number;
  criticalIssues: number;
};

export function getSummary(): Summary {
  const activeProjects = projects.filter(p => p.status === "in_progress").length;
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
  const totalCostToDate = projects.reduce((sum, p) => sum + p.costToDate, 0);
  const averageProgressPercent = Math.round(
    projects.reduce((sum, p) => sum + p.progressPercent, 0) / projects.length
  );
  const openIssues = issues.filter(i => !i.closedDate).length;
  const criticalIssues = issues.filter(i => i.severity === "critical" && !i.closedDate).length;

  return {
    activeProjects,
    totalBudget,
    totalCostToDate,
    averageProgressPercent,
    openIssues,
    criticalIssues,
  };
}

export function getCostsOverTime(): { month: string; cost: number }[] {
  // naive mock curve based on costToDate distribution
  const total = projects.reduce((s, p) => s + p.costToDate, 0);
  const months = ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];
  return months.map((m, idx) => ({ month: m, cost: Math.round((total / months.length) * (0.6 + idx * 0.08)) }));
}

export function getScheduleTimeline(): { project: string; progress: number }[] {
  return projects.map(p => ({ project: p.name, progress: p.progressPercent }));
}

export function listProjects() {
  return projects;
}
