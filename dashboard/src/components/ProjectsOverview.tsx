"use client";

import { projects } from "@/data/mock";
import type { ReactNode } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function ProjectsOverview() {
  const data = projects.map((p) => ({ name: p.name, percent: p.percentComplete }));
  const percentLabelFormatter = (label: ReactNode): ReactNode => {
    if (typeof label === "number") return `${label}%`;
    const num = Number(label);
    return Number.isFinite(num) ? `${num}%` : label;
  };

  return (
    <div className="bg-white border rounded-lg p-4 h-[360px]">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Project Progress (%)</h2>
        <span className="text-sm text-gray-500">{projects.length} projects</span>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 24 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" interval={0} angle={-20} textAnchor="end" height={60} tick={{ fontSize: 12 }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
          <Tooltip formatter={(v) => `${v as number}%`} />
          <Bar dataKey="percent" fill="#f59e0b" radius={[6, 6, 0, 0]}>
            <LabelList dataKey="percent" position="top" formatter={percentLabelFormatter} className="text-[10px] fill-gray-700" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
