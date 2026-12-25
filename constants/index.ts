import { PropertyStatus, UserRole } from "@/types";

export const BASE_URL = process.env.NEXT_PUBLIC_ENDPOINT;

export const ACCESS_TOKEN = "__access_token";
export const REFRESH_TOKEN = "__refresh_token";

/** Shown when a property or an article has no picture. */
export const FALLBACK_IMAGE = "/sonaha.jpg";

export const PROPERTY_STATUS: Record<PropertyStatus, string> = {
  available: "Đang bán",
  pending: "Đang chờ",
  sold: "Đã bán",
};

export const DIRECTIONS: Record<string, string> = {
  North: "Bắc",
  Northeast: "Đông Bắc",
  East: "Đông",
  Southeast: "Đông Nam",
  South: "Nam",
  Southwest: "Tây Nam",
  West: "Tây",
  Northwest: "Tây Bắc",
};

export const USER_ROLES: Record<UserRole, string> = {
  admin: "Quản trị viên",
  manager: "Quản lý",
  moderator: "Kiểm duyệt viên",
  employee: "Nhân viên",
  user: "Người dùng",
};

/** Same groups as in the API. */
export const EDITORS: UserRole[] = ["admin", "manager"];
export const STAFF: UserRole[] = ["admin", "manager", "moderator", "employee"];

const BILLION = 1_000_000_000;

export const PRICE_RANGES = [
  { value: "0-2", label: "Dưới 2 tỷ", max: 2 * BILLION },
  { value: "2-5", label: "2 - 5 tỷ", min: 2 * BILLION, max: 5 * BILLION },
  { value: "5-10", label: "5 - 10 tỷ", min: 5 * BILLION, max: 10 * BILLION },
  { value: "10-", label: "Trên 10 tỷ", min: 10 * BILLION },
];

/** { a: "A" } becomes [{ value: "a", label: "A" }], for select boxes. */
export const toOptions = (labels: Record<string, string>) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));
