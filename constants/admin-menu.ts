import { EDITORS, STAFF } from "@/constants";
import { UserRole } from "@/types";

export interface AdminMenuItem {
  title: string;
  to: string;
  icon: string;
  roles: UserRole[];
}

export const adminMenu: AdminMenuItem[] = [
  {
    title: "Trang Chủ",
    to: "/admin",
    icon: "material-symbols:home",
    roles: STAFF,
  },
  {
    title: "Dự Án",
    to: "/admin/proprities",
    icon: "material-symbols:responsive-layout-outline",
    roles: EDITORS,
  },
  {
    title: "Loại Dự Án",
    to: "/admin/types",
    icon: "material-symbols:category-outline",
    roles: EDITORS,
  },
  {
    title: "Quản Lý Banner",
    to: "/admin/banner",
    icon: "material-symbols:wallpaper-slideshow",
    roles: EDITORS,
  },
  {
    title: "Media",
    to: "/admin/album",
    icon: "material-symbols:animated-images",
    roles: EDITORS,
  },
  {
    title: "Giới Thiệu",
    to: "/admin/intro",
    icon: "material-symbols:ink-pen-rounded",
    roles: EDITORS,
  },
  {
    title: "Tin Tức",
    to: "/admin/news",
    icon: "material-symbols:newspaper",
    roles: EDITORS,
  },
  {
    title: "Tuyển Dụng",
    to: "/admin/recruitment",
    icon: "material-symbols:work-outline",
    roles: EDITORS,
  },
  {
    title: "Liên Hệ",
    to: "/admin/contact",
    icon: "material-symbols:contact-mail-outline",
    roles: STAFF,
  },
  {
    title: "Người Dùng",
    to: "/admin/users",
    icon: "material-symbols:user-attributes-rounded",
    roles: STAFF,
  },
];

export const findMenuItem = (pathname: string) =>
  adminMenu.find((item) =>
    item.to === "/admin" ? pathname === "/admin" : pathname.startsWith(item.to),
  );
