import { Metadata } from "next";

import NewsList from "@/components/modules/tin-tuc";

export const metadata: Metadata = {
  title: "Tin tức",
};

export default function page() {
  return <NewsList />;
}
