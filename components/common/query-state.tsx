"use client";

import { Spinner } from "@heroui/spinner";

import { getErrorMessage } from "@/utils/notify";

interface QueryStateProps {
  isLoading: boolean;
  error?: unknown;
  isEmpty?: boolean;
  emptyText?: string;
}

/** What to show while there is no data; nothing once there is. */
export default function QueryState({
  isLoading,
  error,
  isEmpty,
  emptyText = "Chưa có dữ liệu",
}: Readonly<QueryStateProps>) {
  if (isLoading) {
    return (
      <div className="flex justify-center p-10">
        <Spinner label="Đang tải..." />
      </div>
    );
  }
  if (error) {
    return (
      <p className="p-10 text-center text-danger">{getErrorMessage(error)}</p>
    );
  }

  return isEmpty ? (
    <p className="p-10 text-center text-default-500">{emptyText}</p>
  ) : null;
}
