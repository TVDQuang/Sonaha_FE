import { Metadata } from "next";

import NewsDetail from "@/components/modules/tin-tuc/detail";

export const metadata: Metadata = {
  title: "Tin tức",
};

export default function page() {
  return <NewsDetail />;
}
