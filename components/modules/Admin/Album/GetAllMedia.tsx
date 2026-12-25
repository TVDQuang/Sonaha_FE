"use client";

import { Image } from "@heroui/image";
import { useState } from "react";

import AlbumProperty from "./_component/album_property";

import PageHeader from "@/components/common/Admin/page-header";
import Pagination from "@/components/common/pagination";
import QueryState from "@/components/common/query-state";
import { FALLBACK_IMAGE } from "@/constants";
import { useGetPropritiesQuery } from "@/store/queries/proprities";

const GetAllMedia = () => {
  const [query, setQuery] = useState({ page: 1, name: "" });
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const { data, isLoading, error } = useGetPropritiesQuery({
    ...query,
    limit: 12,
  });

  return (
    <>
      <PageHeader
        searchPlaceholder="Tìm theo tên dự án"
        title="Ảnh và video của dự án"
        onSearch={(name) => setQuery({ page: 1, name })}
      />
      <QueryState
        error={error}
        isEmpty={data?.totalItems === 0}
        isLoading={isLoading}
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data?.properties.map((property) => (
          <button
            key={property.property_id}
            className="overflow-hidden rounded-xl border border-default-200 bg-content1 text-left transition-transform hover:-translate-y-1"
            onClick={() => setSelectedId(property.property_id)}
          >
            <Image
              removeWrapper
              alt=""
              className="h-48 w-full rounded-none object-cover"
              src={property.thumbnail_url || FALLBACK_IMAGE}
            />
            <div className="p-4">
              <h2 className="font-semibold">{property.name}</h2>
              <p className="text-sm text-default-500">
                {property.property_images.length} ảnh và video
              </p>
            </div>
          </button>
        ))}
      </div>
      <Pagination
        page={query.page}
        totalPage={data?.totalPage}
        onChange={(page) => setQuery({ ...query, page })}
      />

      {selectedId && (
        <AlbumProperty
          propertyId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  );
};

export default GetAllMedia;
