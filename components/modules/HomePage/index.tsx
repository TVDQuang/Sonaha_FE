"use client";

import NextLink from "next/link";
import { ReactNode } from "react";

import Carousel from "@/components/common/carousel";
import NewsCard from "@/components/common/news-card";
import PropertyCard from "@/components/common/property-card";
import QueryState from "@/components/common/query-state";
import { FALLBACK_IMAGE, PROPERTY_STATUS } from "@/constants";
import { useGetArticlesQuery } from "@/store/queries/article";
import { useGetBannerQuery } from "@/store/queries/banner";
import { useGetPropritiesQuery } from "@/store/queries/proprities";

interface SectionProps {
  title: string;
  href: string;
  children: ReactNode;
}

const Section = ({ title, href, children }: SectionProps) => (
  <section className="container m-auto px-4 pt-12">
    <div className="mb-6 flex items-end justify-between">
      <h2 className="text-2xl font-bold uppercase">{title}</h2>
      <NextLink className="text-secondary hover:underline" href={href}>
        Xem tất cả
      </NextLink>
    </div>
    {children}
  </section>
);

function HomePage() {
  const { data: banners } = useGetBannerQuery();
  const properties = useGetPropritiesQuery({ limit: 6 });
  const news = useGetArticlesQuery({ kind: "news", limit: 3 });

  return (
    <div className="pb-16">
      {banners?.data.length ? (
        <Carousel
          images={banners.data.map((banner) => ({
            id: banner.property_id,
            src: banner.thumbnail_url || FALLBACK_IMAGE,
            title: banner.name,
            des: PROPERTY_STATUS[banner.status],
            href: `/chi-tiet/${banner.property_id}`,
          }))}
        />
      ) : (
        // Keeps the content clear of the fixed navigation bar
        <div className="h-24" />
      )}

      <Section href="/du-an" title="Dự án mới nhất">
        <QueryState
          emptyText="Chưa có dự án nào"
          error={properties.error}
          isEmpty={properties.data?.totalItems === 0}
          isLoading={properties.isLoading}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.data?.properties.map((property) => (
            <PropertyCard key={property.property_id} property={property} />
          ))}
        </div>
      </Section>

      {!!news.data?.data.length && (
        <Section href="/tin-tuc" title="Tin tức">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.data.data.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

export default HomePage;
