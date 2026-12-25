import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export type UserRole = "admin" | "manager" | "moderator" | "employee" | "user";
export type PropertyStatus = "available" | "pending" | "sold";

/** What list endpoints answer with. */
export type Page<T> = {
  data: T[];
  totalItems: number;
  totalPage: number;
  currentPage: number;
};

export type PageParams = {
  page?: number;
  limit?: number;
  search?: string;
};

export type User = {
  user_id: number;
  name: string;
  email: string;
  phone: string | null;
  role_name: UserRole;
  avartar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  refreshToken: string;
  user: User;
};

export type Province = {
  code: string;
  name: string;
  full_name: string;
  full_name_en: string;
  code_name: string;
};

export type PropertyComment = {
  comment_id: number;
  user_id: number;
  comment_text: string;
  created_at: string;
  users: Pick<User, "user_id" | "name" | "avartar_url" | "role_name">;
  replies: PropertyComment[];
};

export type Notification = {
  notification_id: number;
  title: string;
  message: string;
  status: "read" | "unread";
  link: string | null;
  created_at: string;
};

export type ContactForm = {
  id: string;
  name: string;
  email: string;
  phone: string;
  content: string;
  created_at: string;
};

/** News, introductions and job openings; only the last two lines differ. */
export type ArticleKind = "news" | "introduction" | "recruitment";
export type Article = {
  id: number;
  title: string;
  status: boolean;
  created_at: string;
  content?: string;
  summary?: string | null;
  thumbnail?: string | null;
  description?: string;
  requirements?: string | null;
  location?: string | null;
  salary?: string | null;
  deadline?: string | null;
};

export type StatsOverview = {
  properties: Record<PropertyStatus | "total" | "trash", number>;
  sales: { count: number; revenue: number };
  users: number;
  contacts: number;
  comments: number;
  news: number;
};

export type DailyStats = {
  stat_id: number;
  transaction_date: string;
  transaction_total_perday: number;
  total_revenue_perday: number;
};

// Định nghĩa enum cho các field của form (không cần gán giá trị cụ thể)
export enum ContactFields {
  email = "email",
  name = "name",
  phone = "phone",
  content = "content",
}

// Định nghĩa type cho contact data và errors
export type ContactData = {
  email: string;
  name: string;
  phone: string;
  content: string;
};

export type ContactErrors = {
  email?: string;
  name?: string;
  phone?: string;
  content?: string;
};
