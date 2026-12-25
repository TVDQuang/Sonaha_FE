"use client";

import { Image } from "@heroui/image";
import NextLink from "next/link";
import { useParams } from "next/navigation";

import QueryState from "@/components/common/query-state";
import { useGetArticleQuery } from "@/store/queries/article";
import { formatDate } from "@/utils/format";

export default function NewsDetail() {
  const { id } = useParams();
  const { data, isLoading, error } = useGetArticleQuery({
    kind: "news",
    id: Number(id),
  });

  if (!data) return <QueryState error={error} isLoading={isLoading} />;

  return (
    <article className="mx-auto max-w-3xl space-y-4">
      <NextLink className="text-secondary hover:underline" href="/tin-tuc">
        ← Tin tức
      </NextLink>
      <h1 className="text-3xl font-bold">{data.title}</h1>
      <p className="text-default-500">{formatDate(data.created_at)}</p>
      {data.summary && <p className="text-lg font-medium">{data.summary}</p>}
      {data.thumbnail && (
        <Image
          removeWrapper
          alt=""
          className="max-h-[60vh] w-full object-cover"
          src={data.thumbnail}
        />
      )}
      <p className="whitespace-pre-line break-words leading-relaxed">
        {data.content}
      </p>
    </article>
  );
}
