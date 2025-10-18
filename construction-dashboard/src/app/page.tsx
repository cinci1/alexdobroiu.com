"use client";

import { useQuery } from "@tanstack/react-query";
import { Kpi } from "@/components/Kpi";
import { CostsLineChart, TimelineBar } from "@/components/Charts";
import type { Project } from "@/data/mock";

type Summary = {
  activeProjects: number;
  totalBudget: number;
  totalCostToDate: number;
  averageProgressPercent: number;
  openIssues: number;
  criticalIssues: number;
};

export default function Home() {
  const summaryQuery = useQuery<Summary>({ queryKey: ["summary"], queryFn: () => fetch("/api/dashboard/summary").then(r => r.json()) });
  const costsQuery = useQuery<{ month: string; cost: number }[]>({ queryKey: ["costs"], queryFn: () => fetch("/api/dashboard/costs").then(r => r.json()) });
  const timelineQuery = useQuery<{ project: string; progress: number }[]>({ queryKey: ["timeline"], queryFn: () => fetch("/api/dashboard/timeline").then(r => r.json()) });
  const projectsQuery = useQuery<Project[]>({ queryKey: ["projects"], queryFn: () => fetch("/api/projects").then(r => r.json()) });

  const loading = summaryQuery.isLoading || costsQuery.isLoading || timelineQuery.isLoading || projectsQuery.isLoading;

  if (loading) {
    return <div className="min-h-screen p-8 sm:p-12">Loading dashboard…</div>;
  }

  const s = summaryQuery.data!;

  return (
    <div className="min-h-screen p-6 sm:p-10 space-y-8">
      <h1 className="text-2xl sm:text-3xl font-semibold">Construction Dashboard</h1>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Kpi label="Active Projects" value={String(s.activeProjects)} />
        <Kpi label="Total Budget" value={`$${(s.totalBudget/1_000_000).toFixed(1)}M`} />
        <Kpi label="Cost to Date" value={`$${(s.totalCostToDate/1_000_000).toFixed(1)}M`} />
        <Kpi label="Avg Progress" value={`${s.averageProgressPercent}%`} />
        <Kpi label="Open Issues" value={String(s.openIssues)} />
        <Kpi label="Critical Issues" value={String(s.criticalIssues)} />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-black/10 dark:border-white/20 p-4">
          <div className="text-sm font-medium mb-3">Costs Over Time</div>
          <CostsLineChart data={costsQuery.data || []} />
        </div>
        <div className="rounded-xl border border-black/10 dark:border-white/20 p-4">
          <div className="text-sm font-medium mb-3">Project Progress</div>
          <TimelineBar data={timelineQuery.data || []} />
        </div>
      </section>

      <section className="rounded-xl border border-black/10 dark:border-white/20 p-4">
        <div className="text-sm font-medium mb-3">Projects</div>
        <div className="overflow-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="p-2">ID</th>
                <th className="p-2">Name</th>
                <th className="p-2">Client</th>
                <th className="p-2">Status</th>
                <th className="p-2">Budget</th>
                <th className="p-2">Cost to Date</th>
                <th className="p-2">Progress</th>
              </tr>
            </thead>
            <tbody>
              {projectsQuery.data?.map((p) => (
                <tr key={p.id} className="border-t border-black/5 dark:border-white/10">
                  <td className="p-2 font-mono text-xs">{p.id}</td>
                  <td className="p-2">{p.name}</td>
                  <td className="p-2">{p.client}</td>
                  <td className="p-2 capitalize">{p.status.replace("_", " ")}</td>
                  <td className="p-2">${"$"}{(p.budget/1_000_000).toFixed(1)}M</td>
                  <td className="p-2">${"$"}{(p.costToDate/1_000_000).toFixed(1)}M</td>
                  <td className="p-2">{p.progressPercent}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
