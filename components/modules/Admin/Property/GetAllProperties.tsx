"use client";

import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import { useState } from "react";

import PropertyContents from "./_component/PropertyContents";
import PropertyForm from "./_component/PropertyForm";
import PropertyTrash from "./_component/PropertyTrash";

import DataTable, { Column } from "@/components/common/Admin/data-table";
import IconButton from "@/components/common/Admin/icon-button";
import PageHeader from "@/components/common/Admin/page-header";
import Pagination from "@/components/common/pagination";
import { FALLBACK_IMAGE, PROPERTY_STATUS } from "@/constants";
import {
  useGetPropritiesQuery,
  useMoveToTrashMutation,
} from "@/store/queries/proprities";
import { PropertyType } from "@/types/admin/proprity-type";
import { formatAddress, formatDate, formatPrice } from "@/utils/format";
import { notifyResult } from "@/utils/notify";

type View =
  | { name: "list" | "trash" | "create" }
  | { name: "edit" | "contents"; property: PropertyType };

const GetAllProperties = () => {
  const [view, setView] = useState<View>({ name: "list" });
  const [query, setQuery] = useState({ page: 1, name: "" });
  const { data, isLoading, error } = useGetPropritiesQuery({
    ...query,
    limit: 10,
  });
  const [moveToTrash] = useMoveToTrashMutation();

  const showList = () => setView({ name: "list" });

  const handleDelete = (property: PropertyType) => {
    if (window.confirm(`Chuyển "${property.name}" vào thùng rác?`)) {
      notifyResult(
        moveToTrash(property.property_id).unwrap(),
        "Đã chuyển dự án vào thùng rác",
      );
    }
  };

  const columns: Column<PropertyType>[] = [
    { label: "Mã", render: (property) => property.property_id },
    {
      label: "Dự án",
      render: (property) => (
        <div className="flex min-w-64 gap-3">
          <Image
            removeWrapper
            alt=""
            className="h-14 w-20 shrink-0 object-cover"
            src={property.thumbnail_url || FALLBACK_IMAGE}
          />
          <div>
            <p className="font-medium">{property.name}</p>
            <p className="text-default-500">{formatAddress(property)}</p>
          </div>
        </div>
      ),
    },
    {
      label: "Loại",
      render: (property) => property.type_propertys.typePropertiesName,
    },
    { label: "Giá", render: (property) => formatPrice(property.price) },
    { label: "Diện tích", render: (property) => `${property.area} m²` },
    {
      label: "Trạng thái",
      render: (property) => PROPERTY_STATUS[property.status],
    },
    {
      label: "Ngày tạo",
      render: (property) => formatDate(property.created_at),
    },
    {
      label: "Thao tác",
      render: (property) => (
        <div className="flex">
          <IconButton
            icon="mdi:pencil"
            label="Sửa"
            onPress={() => setView({ name: "edit", property })}
          />
          <IconButton
            icon="mdi:text-box-edit-outline"
            label="Nội dung chi tiết"
            onPress={() => setView({ name: "contents", property })}
          />
          <IconButton
            color="danger"
            icon="mdi:trash-can"
            label="Chuyển vào thùng rác"
            onPress={() => handleDelete(property)}
          />
        </div>
      ),
    },
  ];

  if (view.name === "trash") return <PropertyTrash onClose={showList} />;
  if (view.name === "contents") {
    return (
      <PropertyContents
        propertyId={view.property.property_id}
        onClose={showList}
      />
    );
  }

  return (
    <>
      <PageHeader
        searchPlaceholder="Tìm theo tên dự án"
        title="Quản Lý Bất Động Sản"
        onSearch={(name) => setQuery({ page: 1, name })}
      >
        <Button variant="bordered" onPress={() => setView({ name: "trash" })}>
          Thùng rác
        </Button>
        <Button color="secondary" onPress={() => setView({ name: "create" })}>
          Thêm Mới +
        </Button>
      </PageHeader>
      <DataTable
        columns={columns}
        error={error}
        isLoading={isLoading}
        label="Danh sách bất động sản"
        rowKey={(property) => property.property_id}
        rows={data?.properties}
      />
      <Pagination
        page={query.page}
        totalPage={data?.totalPage}
        onChange={(page) => setQuery({ ...query, page })}
      />

      {view.name === "create" && <PropertyForm onClose={showList} />}
      {view.name === "edit" && (
        <PropertyForm property={view.property} onClose={showList} />
      )}
    </>
  );
};

export default GetAllProperties;
