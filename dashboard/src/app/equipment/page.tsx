"use client";

import { equipment } from "@/data/mock";

export default function EquipmentPage() {
  const total = equipment.length;
  const inUse = equipment.filter((e) => e.status === "In Use").length;
  const maintenance = equipment.filter((e) => e.status === "Maintenance").length;
  const avgUtil = Math.round((equipment.reduce((a, e) => a + e.utilizationPct, 0) / Math.max(total, 1)) * 10) / 10;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Equipment</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <div className="text-sm text-gray-500">Total</div>
          <div className="text-2xl font-semibold mt-1">{total}</div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="text-sm text-gray-500">In Use</div>
          <div className="text-2xl font-semibold mt-1">{inUse}</div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="text-sm text-gray-500">Maintenance</div>
          <div className="text-2xl font-semibold mt-1">{maintenance}</div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="text-sm text-gray-500">Avg Utilization</div>
          <div className="text-2xl font-semibold mt-1">{avgUtil}%</div>
        </div>
      </div>

      <div className="overflow-x-auto bg-white border rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="px-3 py-2 text-left font-medium">Name</th>
              <th className="px-3 py-2 text-left font-medium">Type</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
              <th className="px-3 py-2 text-left font-medium">Location</th>
              <th className="px-3 py-2 text-left font-medium">Utilization</th>
            </tr>
          </thead>
          <tbody>
            {equipment.map((e) => (
              <tr key={e.id} className="border-t">
                <td className="px-3 py-2">{e.name}</td>
                <td className="px-3 py-2">{e.type}</td>
                <td className="px-3 py-2">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs ${
                      e.status === "In Use"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : e.status === "Maintenance"
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : e.status === "Out of Service"
                        ? "bg-red-50 text-red-700 border-red-200"
                        : "bg-gray-50 text-gray-700 border-gray-200"
                    }`}
                  >
                    {e.status}
                  </span>
                </td>
                <td className="px-3 py-2">{e.location}</td>
                <td className="px-3 py-2">
                  <div className="w-36">
                    <div className="h-2 bg-gray-200 rounded">
                      <div className="h-2 rounded bg-blue-500" style={{ width: `${e.utilizationPct}%` }} />
                    </div>
                    <div className="text-xs text-gray-600 mt-1">{e.utilizationPct}%</div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
