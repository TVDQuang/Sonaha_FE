import { Metadata } from "next";
import { ReactNode } from "react";

import AdminLayout from "@/components/common/admin-layout";

export const metadata: Metadata = {
  title: "Quản trị",
};

export default function layout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <AdminLayout>{children}</AdminLayout>;
}
