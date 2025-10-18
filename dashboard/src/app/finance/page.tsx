"use client";

import { financeMonthly } from "@/data/mock";
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

function formatCurrencyShort(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}k`;
  return `$${n}`;
}

export default function FinancePage() {
  const totals = financeMonthly.reduce(
    (acc, m) => {
      acc.budget += m.budget;
      acc.spent += m.spent;
      return acc;
    },
    { budget: 0, spent: 0 }
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Finance</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <div className="text-sm text-gray-500">Total Budget</div>
          <div className="text-2xl font-semibold mt-1">{formatCurrencyShort(totals.budget)}</div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="text-sm text-gray-500">Total Spent</div>
          <div className="text-2xl font-semibold mt-1">{formatCurrencyShort(totals.spent)}</div>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-4 h-[400px]">
        <div className="mb-3 text-lg font-semibold">Monthly Budget vs Spent</div>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={financeMonthly} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="budget" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="spent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis tickFormatter={(v) => `$${(v/1_000_000).toFixed(1)}M`} />
            <Tooltip formatter={(v: number) => `$${v.toLocaleString()}`}/>
            <Legend />
            <Area type="monotone" dataKey="budget" stroke="#3b82f6" fillOpacity={1} fill="url(#budget)" />
            <Area type="monotone" dataKey="spent" stroke="#f59e0b" fillOpacity={1} fill="url(#spent)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
