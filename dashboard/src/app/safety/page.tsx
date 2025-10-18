"use client";

import { safetyIncidents } from "@/data/mock";
import { format } from "date-fns";

export default function SafetyPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Safety</h1>

      <div className="bg-white border rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="px-3 py-2 text-left font-medium">Date</th>
              <th className="px-3 py-2 text-left font-medium">Severity</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
              <th className="px-3 py-2 text-left font-medium">Description</th>
              <th className="px-3 py-2 text-left font-medium">Project</th>
            </tr>
          </thead>
          <tbody>
            {safetyIncidents.map((i) => (
              <tr key={i.id} className="border-t">
                <td className="px-3 py-2">{format(new Date(i.date), "PP")}</td>
                <td className="px-3 py-2">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs ${
                      i.severity === "Major"
                        ? "bg-red-50 text-red-700 border-red-200"
                        : i.severity === "Minor"
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-blue-50 text-blue-700 border-blue-200"
                    }`}
                  >
                    {i.severity}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs ${
                      i.status === "Open"
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200"
                    }`}
                  >
                    {i.status}
                  </span>
                </td>
                <td className="px-3 py-2">{i.description}</td>
                <td className="px-3 py-2">{i.projectId ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
