"use client";

import { Image } from "@heroui/image";
import { Switch } from "@heroui/switch";

import PageHeader from "@/components/common/Admin/page-header";
import QueryState from "@/components/common/query-state";
import { FALLBACK_IMAGE, PROPERTY_STATUS } from "@/constants";
import {
  useGetAllBannerQuery,
  useToggleBannerMutation,
} from "@/store/queries/banner";
import { PropertyBanner } from "@/types/admin/proprity-type";
import { notifyResult } from "@/utils/notify";

const BannerGrid = () => {
  const { data, isLoading, error } = useGetAllBannerQuery();
  const [toggle] = useToggleBannerMutation();

  const handleToggle = (banner: PropertyBanner, isOn: boolean) =>
    notifyResult(
      toggle({ id: banner.property_id, isOn }).unwrap(),
      isOn ? "Đã bật banner" : "Đã tắt banner",
    );

  return (
    <>
      <PageHeader title="Danh sách Banner" />
      <p className="mb-6 text-default-500">
        Ảnh đại diện của dự án được dùng làm banner ở trang chủ. Dự án đã bán
        không bật được banner.
      </p>
      <QueryState
        error={error}
        isEmpty={data?.count === 0}
        isLoading={isLoading}
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data?.data.map((banner) => (
          <div
            key={banner.property_id}
            className="overflow-hidden rounded-xl border border-default-200 bg-content1"
          >
            <Image
              removeWrapper
              alt={banner.name}
              className="h-48 w-full rounded-none object-cover"
              src={banner.thumbnail_url || FALLBACK_IMAGE}
            />
            <div className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <h2 className="truncate font-semibold">{banner.name}</h2>
                <p className="text-sm text-default-500">
                  {PROPERTY_STATUS[banner.status]}
                </p>
              </div>
              <Switch
                aria-label={`Hiển thị banner ${banner.name}`}
                color="secondary"
                isDisabled={!banner.banner_status && banner.status === "sold"}
                isSelected={banner.banner_status}
                onValueChange={(isOn) => handleToggle(banner, isOn)}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BannerGrid;
