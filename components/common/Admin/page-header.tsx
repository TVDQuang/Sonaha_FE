"use client";

import { FormEvent, ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  /** Adds a search box; called when the person presses Enter. */
  onSearch?: (text: string) => void;
  searchPlaceholder?: string;
  children?: ReactNode;
}

export default function PageHeader({
  title,
  onSearch,
  searchPlaceholder = "Tìm kiếm...",
  children,
}: Readonly<PageHeaderProps>) {
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get("search") as string;

    onSearch?.(text.trim());
  };

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      <div className="flex flex-wrap items-center gap-3">
        {onSearch && (
          <form onSubmit={handleSearch}>
            <input
              aria-label={searchPlaceholder}
              className="w-64 rounded-lg border border-default-300 bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              name="search"
              placeholder={searchPlaceholder}
              type="search"
            />
          </form>
        )}
        {children}
      </div>
    </div>
  );
}
