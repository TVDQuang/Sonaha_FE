import { Image } from "@heroui/image";
import NextLink from "next/link";

import { FALLBACK_IMAGE } from "@/constants";
import { Article } from "@/types";
import { formatDate } from "@/utils/format";

export default function NewsCard({ article }: Readonly<{ article: Article }>) {
  return (
    <NextLink
      className="block w-full overflow-hidden border border-default-200 bg-content1 shadow-sm transition-transform hover:scale-105"
      href={`/tin-tuc/${article.id}`}
    >
      <Image
        removeWrapper
        alt=""
        className="h-48 w-full rounded-none object-cover"
        src={article.thumbnail || FALLBACK_IMAGE}
      />
      <div className="space-y-1 p-4">
        <p className="text-sm text-default-500">
          {formatDate(article.created_at)}
        </p>
        <h3 className="line-clamp-2 text-lg font-semibold">{article.title}</h3>
        <p className="line-clamp-3 text-default-600">
          {article.summary || article.content}
        </p>
      </div>
    </NextLink>
  );
}
