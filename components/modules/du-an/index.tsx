"use client";

import { Button } from "@heroui/button";
import { cn } from "@heroui/theme";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import PropertyFilterForm from "./filter";

import Pagination from "@/components/common/pagination";
import PropertyCard from "@/components/common/property-card";
import QueryState from "@/components/common/query-state";
import { PRICE_RANGES } from "@/constants";
import { useGetPropritiesQuery } from "@/store/queries/proprities";
import { PropertyFilter } from "@/types/admin/proprity-type";

const PAGE_SIZE = 9;

export default function DuAn() {
  const router = useRouter();
  const params = useSearchParams();
  // On a phone the filters would push every result off the screen
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const page = Math.max(1, Number(params.get("page")) || 1);
  const price = PRICE_RANGES.find(({ value }) => value === params.get("price"));
  const { data, isFetching, error } = useGetPropritiesQuery({
    name: params.get("name") ?? undefined,
    province: params.get("province") ?? undefined,
    district: params.get("district") ?? undefined,
    type_propertiesID: params.get("type") ?? undefined,
    sort: (params.get("sort") as PropertyFilter["sort"]) ?? undefined,
    minPrice: price?.min,
    maxPrice: price?.max,
    page,
    limit: PAGE_SIZE,
  });

  const handlePageChange = (nextPage: number) => {
    const next = new URLSearchParams(params);

    next.set("page", nextPage.toString());
    router.push(`/du-an?${next}`);
  };

  return (
    <div className="flex flex-col gap-8 md:flex-row">
      <aside className="shrink-0 md:w-64">
        <Button
          fullWidth
          aria-expanded={isFilterOpen}
          className="md:hidden"
          variant="bordered"
          onPress={() => setIsFilterOpen(!isFilterOpen)}
        >
          Bộ lọc
        </Button>
        <div className={cn("max-md:mt-4", !isFilterOpen && "max-md:hidden")}>
          <PropertyFilterForm />
        </div>
      </aside>
      <div className="flex-1">
        <QueryState
          emptyText="Không có dự án nào phù hợp"
          error={error}
          isEmpty={data?.totalItems === 0}
          isLoading={isFetching && !data}
        />
        {!error && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data?.properties.map((property) => (
              <PropertyCard key={property.property_id} property={property} />
            ))}
          </div>
        )}
        <Pagination
          page={page}
          totalPage={data?.totalPage}
          onChange={handlePageChange}
        />
      </div>
    </div>
  );
}
