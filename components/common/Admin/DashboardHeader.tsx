"use client";

import NotificationBell from "@/components/common/notification-bell";
import { ThemeSwitcher } from "@/utils/ThemeSwitcher";

const DashboardHeader = () => (
  <header className="sticky top-0 z-20 flex items-center justify-end border-b border-default-200 bg-background/90 px-6 py-3 backdrop-blur">
    <ThemeSwitcher />
    <NotificationBell />
  </header>
);

export default DashboardHeader;
