"use client";

import { Image } from "@heroui/image";

import { useGetArticlesQuery } from "@/store/queries/article";

/** What editors added under "Giới Thiệu" in the admin area. */
export default function IntroductionArticles() {
  const { data } = useGetArticlesQuery({ kind: "introduction", limit: 100 });

  return (
    <>
      {data?.data.map((article) => (
        <section key={article.id} className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold text-gray-700">
            {article.title}
          </h2>
          {article.thumbnail && (
            <Image
              removeWrapper
              alt=""
              className="mb-4 max-h-[60vh] w-full object-cover"
              src={article.thumbnail}
            />
          )}
          <p className="whitespace-pre-line leading-relaxed text-gray-600">
            {article.content}
          </p>
        </section>
      ))}
    </>
  );
}
