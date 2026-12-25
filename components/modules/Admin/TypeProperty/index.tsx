"use client";

import { Button } from "@heroui/button";
import { useState } from "react";

import DataTable, { Column } from "@/components/common/Admin/data-table";
import IconButton from "@/components/common/Admin/icon-button";
import PageHeader from "@/components/common/Admin/page-header";
import { TextField } from "@/components/common/form-field";
import FormModal from "@/components/common/form-modal";
import {
  useCreateTypePropertyMutation,
  useDeleteTypePropertyMutation,
  useGetTypePropertiesQuery,
  useUpdateTypePropertyMutation,
} from "@/store/queries/type-properties";
import { TypeProperty } from "@/types/admin/proprity-type";
import { notifyResult } from "@/utils/notify";

export default function TypePropertyManager() {
  const { data, isLoading, error } = useGetTypePropertiesQuery();
  const [editing, setEditing] = useState<TypeProperty | "new" | null>(null);
  const [create] = useCreateTypePropertyMutation();
  const [update] = useUpdateTypePropertyMutation();
  const [remove] = useDeleteTypePropertyMutation();

  const current = editing === "new" ? undefined : editing;

  const handleSubmit = (form: FormData) => {
    const body = {
      typePropertiesName: form.get("typePropertiesName") as string,
    };

    return notifyResult(
      current
        ? update({ id: current.typePropertiesId, body }).unwrap()
        : create(body).unwrap(),
      "Lưu loại dự án thành công",
    );
  };

  const handleDelete = (type: TypeProperty) => {
    if (window.confirm(`Xóa loại "${type.typePropertiesName}"?`)) {
      notifyResult(remove(type.typePropertiesId).unwrap(), "Đã xóa loại dự án");
    }
  };

  const columns: Column<TypeProperty>[] = [
    { label: "Mã", render: (type) => type.typePropertiesId },
    { label: "Tên loại", render: (type) => type.typePropertiesName },
    {
      label: "Thao tác",
      render: (type) => (
        <div className="flex">
          <IconButton
            icon="mdi:pencil"
            label="Sửa"
            onPress={() => setEditing(type)}
          />
          <IconButton
            color="danger"
            icon="mdi:trash-can"
            label="Xóa"
            onPress={() => handleDelete(type)}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Loại Dự Án">
        <Button color="secondary" onPress={() => setEditing("new")}>
          Thêm Mới +
        </Button>
      </PageHeader>
      <DataTable
        columns={columns}
        error={error}
        isLoading={isLoading}
        label="Loại dự án"
        rowKey={(type) => type.typePropertiesId}
        rows={data}
      />
      {editing && (
        <FormModal
          size="md"
          title={current ? "Sửa loại dự án" : "Thêm loại dự án"}
          onClose={() => setEditing(null)}
          onSubmit={handleSubmit}
        >
          <TextField
            required
            defaultValue={current?.typePropertiesName}
            label="Tên loại"
            maxLength={191}
            name="typePropertiesName"
          />
        </FormModal>
      )}
    </>
  );
}
