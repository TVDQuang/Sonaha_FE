import { Metadata } from "next";

import RecruitmentList from "@/components/modules/tuyen-dung";

export const metadata: Metadata = {
  title: "Tuyển dụng",
};

export default function page() {
  return <RecruitmentList />;
}
