"use client";

import { Button } from "@heroui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@heroui/popover";
import { cn } from "@heroui/theme";
import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  useDeleteNotificationMutation,
  useGetNotificationsQuery,
  useReadAllNotificationsMutation,
  useReadNotificationMutation,
} from "@/store/queries/notification";
import { Notification } from "@/types";
import { formatDateTime } from "@/utils/format";

const POLLING_INTERVAL = 30000;

/** Render it only for people who are logged in. */
export default function NotificationBell() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const { data } = useGetNotificationsQuery(undefined, {
    pollingInterval: POLLING_INTERVAL,
    skipPollingIfUnfocused: true,
  });
  const [read] = useReadNotificationMutation();
  const [readAll] = useReadAllNotificationsMutation();
  const [remove] = useDeleteNotificationMutation();

  const unread = data?.unread ?? 0;

  const handleOpen = (item: Notification) => {
    if (item.status === "unread") read(item.notification_id);
    setIsOpen(false);
    if (item.link) router.push(item.link);
  };

  return (
    <Popover isOpen={isOpen} placement="bottom-end" onOpenChange={setIsOpen}>
      <PopoverTrigger>
        <Button
          isIconOnly
          aria-label={`Thông báo, ${unread} chưa đọc`}
          className="overflow-visible"
          variant="light"
        >
          <Icon height="25" icon="ion:notifications-outline" width="25" />
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-xs text-white">
              {unread > 99 ? "99+" : unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[350px] max-w-[95vw] p-0">
        <div className="flex w-full items-center justify-between border-b border-default-200 p-3">
          <h5 className="text-lg font-semibold">Thông báo</h5>
          {unread > 0 && (
            <button
              className="text-sm text-secondary hover:underline"
              onClick={() => readAll()}
            >
              Đánh dấu đã đọc
            </button>
          )}
        </div>
        <ul className="max-h-[60vh] w-full overflow-y-auto">
          {data?.data.map((item) => (
            <li
              key={item.notification_id}
              className={cn(
                "flex items-start gap-2 border-b border-default-100 p-3",
                item.status === "unread" && "bg-default-100",
              )}
            >
              <button
                className="flex-1 text-left"
                onClick={() => handleOpen(item)}
              >
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-default-600">{item.message}</p>
                <p className="text-xs text-default-400">
                  {formatDateTime(item.created_at)}
                </p>
              </button>
              <button
                aria-label="Xóa thông báo"
                className="text-default-400 hover:text-danger"
                onClick={() => remove(item.notification_id)}
              >
                <Icon icon="mdi:close" width={18} />
              </button>
            </li>
          ))}
          {!data?.data.length && (
            <li className="p-6 text-center text-default-500">
              Chưa có thông báo nào
            </li>
          )}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
