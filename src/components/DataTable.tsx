import { useState, useMemo } from "react";
import type { DataTableProps } from "./DataTable.types";

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(
    new Set()
  );
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const toggleRow = (id: string | number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);

      if (onRowSelect) {
        const selectedRows = data.filter((row) => next.has(row.id));
        onRowSelect(selectedRows);
      }
      return next;
    });
  };

  const sortedData = useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortKey as keyof T];
      const bVal = b[sortKey as keyof T];
      if (aVal === bVal) return 0;
      return aVal < bVal
        ? sortOrder === "asc"
          ? -1
          : 1
        : sortOrder === "asc"
        ? 1
        : -1;
    });
  }, [data, sortKey, sortOrder]);

  if (loading) {
    return <div className="p-6 text-center text-gray-500">⏳ Loading...</div>;
  }

  // ✅ Empty state
  if (!data || data.length === 0) {
    return <div className="p-6 text-center text-gray-500">No data found</div>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="w-full border-collapse bg-white text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            {selectable && (
              <th className="px-9 py-9 border text-center font-medium">✔</th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-6 py-3 border text-left font-semibold ${
                  col.sortable ? "cursor-pointer hover:bg-gray-200" : ""
                }`}
                onClick={() => {
                  if (col.sortable) {
                    if (sortKey === col.key) {
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                    } else {
                      setSortKey(col.key);
                      setSortOrder("asc");
                    }
                  }
                }}
              >
                {col.title}
                {col.sortable && sortKey === col.key && (
                  <span className="ml-1">
                    {sortOrder === "asc" ? "🔼" : "🔽"}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, idx) => (
            <tr
              key={row.id}
              className={`hover:bg-gray-50 transition ${
                idx % 2 === 0 ? "bg-white" : "bg-gray-50/60"
              }`}
            >
              {selectable && (
                <td className="px-6 py-3 border text-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(row.id)}
                    onChange={() => toggleRow(row.id)}
                    className="h-4 w-4 cursor-pointer accent-indigo-500"
                  />
                </td>
              )}
              {columns.map((col) => (
                <td key={col.key} className="px-6 py-3 border text-gray-800">
                  {String(row[col.dataIndex] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
