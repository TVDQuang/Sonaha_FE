"use client";

import { redirect, usePathname } from "next/navigation";
import { ReactNode } from "react";

import DashboardHeader from "./Admin/DashboardHeader";
import AdminSidebar from "./Admin/sidebar/AdminSidebar";
import LoadingPage from "./loading-page";

import { STAFF } from "@/constants";
import { findMenuItem } from "@/constants/admin-menu";
import { useCheckTokenRoleQuery } from "@/store/queries/auth";

export default function AdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const { data, isError } = useCheckTokenRoleQuery();
  const role = data?.role;

  if (isError || (role && !STAFF.includes(role))) return redirect("/");
  if (!role) return <LoadingPage />;

  const isAllowed = findMenuItem(pathname)?.roles.includes(role);

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <AdminSidebar role={role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader />
        <main className="flex-1 p-4 md:p-6">
          {isAllowed ? (
            children
          ) : (
            <p className="p-10 text-center text-default-500">
              Bạn không có quyền xem trang này
            </p>
          )}
        </main>
      </div>
    </div>
  );
}
