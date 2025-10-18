import { DollarSign, Factory, HardHat, PieChart } from "lucide-react";
import { summary } from "@/data/mock";

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
}

export function KPICards() {
  const items = [
    {
      label: "Active Projects",
      value: summary.activeProjectsCount,
      icon: Factory,
      color: "text-amber-600",
    },
    {
      label: "Avg Utilization",
      value: `${summary.avgUtilizationPct}%`,
      icon: PieChart,
      color: "text-blue-600",
    },
    {
      label: "Open Incidents",
      value: summary.openIncidentsCount,
      icon: HardHat,
      color: "text-red-600",
    },
    {
      label: "Backlog",
      value: formatCurrency(summary.backlogValue),
      icon: DollarSign,
      color: "text-emerald-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {items.map((it) => (
        <div key={it.label} className="bg-white border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">{it.label}</div>
              <div className="mt-1 text-2xl font-semibold">{it.value}</div>
            </div>
            <it.icon className={`h-6 w-6 ${it.color}`} />
          </div>
        </div>
      ))}
    </div>
  );
}
