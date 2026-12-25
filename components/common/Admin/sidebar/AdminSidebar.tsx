"use client";

import { cn } from "@heroui/theme";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { adminMenu, findMenuItem } from "@/constants/admin-menu";
import { UserRole } from "@/types";
import { useLogout } from "@/utils/use-logout";

const ITEM_STYLE =
  "flex w-full items-center gap-3 rounded-md px-3 py-2 text-lg transition-colors hover:bg-default-200";

/** Narrow screens only have room for the icons. */
const AdminSidebar = ({ role }: { role: UserRole }) => {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useLogout();
  const current = findMenuItem(pathname);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <nav
      aria-label="Menu quản trị"
      className="sticky top-0 h-screen w-16 shrink-0 overflow-y-auto border-r border-default-200 bg-content1 p-2 md:w-64 md:p-4"
    >
      <Link
        className="block py-4 text-center text-2xl font-bold max-md:text-sm"
        href="/"
      >
        SONAHA
      </Link>
      <ul className="space-y-2">
        {adminMenu
          .filter((item) => item.roles.includes(role))
          .map((item) => (
            <li key={item.to}>
              <Link
                aria-current={item === current ? "page" : undefined}
                className={cn(
                  ITEM_STYLE,
                  item === current && "bg-default-200 font-medium",
                )}
                href={item.to}
                title={item.title}
              >
                <Icon className="shrink-0" icon={item.icon} width={24} />
                <span className="max-md:hidden">{item.title}</span>
              </Link>
            </li>
          ))}
        <li>
          <button
            className={ITEM_STYLE}
            title="Đăng Xuất"
            type="button"
            onClick={handleLogout}
          >
            <Icon
              className="shrink-0"
              icon="material-symbols:logout-rounded"
              width={24}
            />
            <span className="max-md:hidden">Đăng Xuất</span>
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default AdminSidebar;
