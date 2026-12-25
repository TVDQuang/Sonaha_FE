"use client";

import { useState } from "react";

import NewsCard from "@/components/common/news-card";
import Pagination from "@/components/common/pagination";
import QueryState from "@/components/common/query-state";
import { useGetArticlesQuery } from "@/store/queries/article";

export default function NewsList() {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useGetArticlesQuery({
    kind: "news",
    page,
    limit: 9,
  });

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Tin tức</h1>
      <QueryState
        emptyText="Chưa có tin tức nào"
        error={error}
        isEmpty={data?.totalItems === 0}
        isLoading={isLoading}
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data?.data.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
      <Pagination page={page} totalPage={data?.totalPage} onChange={setPage} />
    </>
  );
}
