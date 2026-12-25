"use client";

import { ReactNode } from "react";

import QueryState from "@/components/common/query-state";

export interface Column<T> {
  label: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  label: string;
  columns: Column<T>[];
  rows?: T[];
  rowKey: (row: T) => string | number;
  isLoading: boolean;
  error?: unknown;
  emptyText?: string;
}

export default function DataTable<T>({
  label,
  columns,
  rows,
  rowKey,
  isLoading,
  error,
  emptyText,
}: Readonly<DataTableProps<T>>) {
  return (
    <div className="overflow-x-auto rounded-xl border border-default-200 bg-content1">
      {rows?.length ? (
        <table aria-label={label} className="min-w-full text-sm">
          <thead className="bg-default-100 text-left text-default-600">
            <tr>
              {columns.map((column) => (
                <th key={column.label} className="px-4 py-3 font-semibold">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={rowKey(row)}
                className="border-t border-default-200 align-top"
              >
                {columns.map((column) => (
                  <td key={column.label} className="px-4 py-3">
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <QueryState
          isEmpty
          emptyText={emptyText}
          error={error}
          isLoading={isLoading}
        />
      )}
    </div>
  );
}
