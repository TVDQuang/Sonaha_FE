"use client";

import { Icon } from "@iconify/react";

interface PaginationProps {
  page: number;
  totalPage?: number;
  onChange: (page: number) => void;
}

const BUTTON_STYLE =
  "flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white transition-colors hover:bg-blue-600 disabled:bg-gray-300";

export default function Pagination({
  page,
  totalPage = 1,
  onChange,
}: Readonly<PaginationProps>) {
  if (totalPage <= 1) return null;

  return (
    <div className="mt-8 flex items-center justify-center gap-4">
      <button
        aria-label="Trang trước"
        className={BUTTON_STYLE}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        <Icon icon="mdi:chevron-left" width={24} />
      </button>
      <span className="text-default-700">
        <b>{page}</b> / {totalPage}
      </span>
      <button
        aria-label="Trang sau"
        className={BUTTON_STYLE}
        disabled={page >= totalPage}
        onClick={() => onChange(page + 1)}
      >
        <Icon icon="mdi:chevron-right" width={24} />
      </button>
    </div>
  );
}
