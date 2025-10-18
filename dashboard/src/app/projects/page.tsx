"use client";

import { useMemo, useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { projects } from "@/data/mock";
import type { Project } from "@/types";

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
}

function StatusBadge({ status }: { status: Project["status"] }) {
  const color =
    status === "Active"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : status === "At Risk"
      ? "bg-red-50 text-red-700 border-red-200"
      : status === "On Hold"
      ? "bg-amber-50 text-amber-700 border-amber-200"
      : status === "Planned"
      ? "bg-blue-50 text-blue-700 border-blue-200"
      : "bg-gray-50 text-gray-700 border-gray-200";
  return <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs ${color}`}>{status}</span>;
}

export default function ProjectsPage() {
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([{ id: "percentComplete", desc: true }]);

  const data = useMemo(() => projects, []);

  const columns = useMemo<ColumnDef<Project, unknown>[]>(
    () => [
      { accessorKey: "name", header: "Project" },
      { accessorKey: "client", header: "Client" },
      { accessorKey: "manager", header: "Manager" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ getValue }) => <StatusBadge status={getValue() as Project["status"]} />,
      },
      {
        accessorKey: "budget",
        header: "Budget",
        cell: ({ getValue }) => <span>{formatCurrency(getValue() as number)}</span>,
      },
      {
        accessorKey: "spent",
        header: "Spent",
        cell: ({ getValue }) => <span>{formatCurrency(getValue() as number)}</span>,
      },
      {
        accessorKey: "percentComplete",
        header: "% Done",
        cell: ({ getValue }) => {
          const v = getValue() as number;
          return (
            <div className="w-28">
              <div className="h-2 bg-gray-200 rounded">
                <div className="h-2 rounded bg-amber-500" style={{ width: `${v}%` }} />
              </div>
              <div className="text-xs text-gray-600 mt-1">{v}%</div>
            </div>
          );
        },
      },
      {
        accessorKey: "onSchedule",
        header: "Schedule",
        cell: ({ getValue }) => (
          <span className={(getValue() as boolean) ? "text-emerald-700" : "text-red-700"}>
            {(getValue() as boolean) ? "On Track" : "Delayed"}
          </span>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: (row, columnId, filterValue) => {
      const v = String(row.getValue(columnId)).toLowerCase();
      return v.includes(String(filterValue).toLowerCase());
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Projects</h1>
        <input
          value={globalFilter ?? ""}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder="Search…"
          className="h-10 w-64 rounded-md border px-3 text-sm"
        />
      </div>

      <div className="overflow-x-auto bg-white border rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-700">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => {
                  const isSortable = header.column.getCanSort();
                  const sort = header.column.getIsSorted();
                  return (
                    <th
                      key={header.id}
                      onClick={isSortable ? header.column.getToggleSortingHandler() : undefined}
                      className={`px-3 py-2 text-left font-medium ${isSortable ? "cursor-pointer select-none" : ""}`}
                    >
                      <div className="inline-flex items-center gap-1">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {sort === "asc" && <span>▲</span>}
                        {sort === "desc" && <span>▼</span>}
                      </div>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-t">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-3 py-2">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
