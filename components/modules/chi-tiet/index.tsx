"use client";

import { Image } from "@heroui/image";
import { cn } from "@heroui/theme";
import { useParams } from "next/navigation";
import { useState } from "react";

import Comments from "./comments";

import AlbumRenderer from "@/components/common/album-render";
import QueryState from "@/components/common/query-state";
import { DIRECTIONS, PROPERTY_STATUS } from "@/constants";
import { useGetDetailPropertiesQuery } from "@/store/queries/proprities";
import { PropertyType } from "@/types/admin/proprity-type";
import { formatAddress, formatPrice } from "@/utils/format";

const UNKNOWN = "Đang cập nhật";

const getDetails = (property: PropertyType) => [
  { label: "Giá", value: formatPrice(property.price) },
  { label: "Diện tích", value: `${property.area} m²` },
  { label: "Loại dự án", value: property.type_propertys.typePropertiesName },
  { label: "Địa chỉ", value: formatAddress(property) },
  { label: "Pháp lý", value: property.legal_status },
  { label: "Nội thất", value: property.furniture },
  { label: "Số phòng ngủ", value: property.number_of_bedrooms },
  { label: "Số phòng tắm", value: property.number_of_bathrooms },
  { label: "Hướng nhà", value: DIRECTIONS[property.house_direction ?? ""] },
  {
    label: "Hướng ban công",
    value: DIRECTIONS[property.balcony_direction ?? ""],
  },
  { label: "Mặt đường", value: property.road_surface },
];

const tabs = [
  { key: "info", label: "Thông tin chi tiết" },
  { key: "description", label: "Mô tả chi tiết" },
];

export default function DetailProperties() {
  const { id } = useParams();
  const { data, isLoading, error } = useGetDetailPropertiesQuery(Number(id));
  const [activeTab, setActiveTab] = useState("info");
  const property = data?.detailProperty;

  if (!property) return <QueryState error={error} isLoading={isLoading} />;

  const media = [
    property.thumbnail_url,
    ...property.property_images.map((item) => item.image_url),
  ].filter((url) => url !== null);

  return (
    <div className="space-y-8">
      <AlbumRenderer
        propertyImages={media}
        status={PROPERTY_STATUS[property.status]}
      />

      <h1 className="text-2xl font-semibold md:text-3xl">{property.name}</h1>

      <div className="flex gap-6" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            aria-selected={activeTab === tab.key}
            className={cn(
              "border-b-4 pb-2 text-lg font-medium",
              activeTab === tab.key
                ? "border-orange-500 text-red-500"
                : "border-transparent text-default-500",
            )}
            role="tab"
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "info" ? (
        <dl className="grid gap-x-8 rounded-lg bg-content1 p-4 shadow-lg sm:grid-cols-2 md:p-6">
          {getDetails(property).map((item) => (
            <div key={item.label} className="border-b border-default-200 p-3">
              <dt className="text-sm font-medium text-default-500">
                {item.label}
              </dt>
              <dd>{item.value || UNKNOWN}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="space-y-8 rounded-lg bg-content1 p-4 shadow-lg md:p-6">
          <QueryState
            emptyText="Chưa có mô tả chi tiết"
            isEmpty={property.content_property.length === 0}
            isLoading={false}
          />
          {property.content_property.map((item) => (
            <section key={item.id} className="space-y-3">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="whitespace-pre-line break-words text-default-700">
                {item.content}
              </p>
              {item.imagecontent_url && (
                <Image
                  removeWrapper
                  alt={item.title}
                  className="max-h-[70vh] max-w-full"
                  src={item.imagecontent_url}
                />
              )}
            </section>
          ))}
        </div>
      )}

      <Comments propertyId={property.property_id} />
    </div>
  );
}
