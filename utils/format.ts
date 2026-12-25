import { PropertyType } from "@/types/admin/proprity-type";

export const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

export const formatDateTime = (value: string) =>
  new Date(value).toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    dateStyle: "short",
    timeStyle: "short",
  });

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("vi-VN").format(value);

export const formatMoney = (value: number) => `${formatNumber(value)} đ`;

export const formatPrice = (price: number | null) =>
  price ? formatMoney(price) : "Liên hệ";

export const formatAddress = (
  property: Pick<
    PropertyType,
    "house_number" | "ward" | "district" | "province"
  >,
) =>
  [property.house_number, property.ward, property.district, property.province]
    .filter(Boolean)
    .join(", ");
