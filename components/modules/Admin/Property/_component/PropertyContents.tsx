"use client";

import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import { useState } from "react";

import IconButton from "@/components/common/Admin/icon-button";
import PageHeader from "@/components/common/Admin/page-header";
import { TextAreaField, TextField } from "@/components/common/form-field";
import FormModal from "@/components/common/form-modal";
import QueryState from "@/components/common/query-state";
import {
  useCreateContentMutation,
  useDeleteContentMutation,
  useUpdateContentMutation,
} from "@/store/queries/content";
import { useGetDetailPropertiesQuery } from "@/store/queries/proprities";
import { PropertyContent } from "@/types/admin/proprity-type";
import { notifyResult } from "@/utils/notify";

interface PropertyContentsProps {
  propertyId: number;
  onClose: () => void;
}

/** The sections shown under "Mô tả chi tiết" on the page of a property. */
export default function PropertyContents({
  propertyId,
  onClose,
}: Readonly<PropertyContentsProps>) {
  const { data, isLoading, error } = useGetDetailPropertiesQuery(propertyId);
  const [editing, setEditing] = useState<PropertyContent | "new" | null>(null);
  const [create] = useCreateContentMutation();
  const [update] = useUpdateContentMutation();
  const [remove] = useDeleteContentMutation();

  const property = data?.detailProperty;
  const current = editing === "new" ? undefined : editing;

  const handleSubmit = (form: FormData) => {
    if (current) {
      return notifyResult(
        update({ id: current.id, body: form }).unwrap(),
        "Lưu nội dung thành công",
      );
    }
    const body = new FormData();
    const image = form.get("img");

    body.append("propertyId", propertyId.toString());
    body.append(
      "contents",
      JSON.stringify([
        { title: form.get("title"), content: form.get("content") },
      ]),
    );
    if (image) body.append("img", image);

    return notifyResult(create(body).unwrap(), "Thêm nội dung thành công");
  };

  const handleDelete = (item: PropertyContent) => {
    if (window.confirm(`Xóa mục "${item.title}"?`)) {
      notifyResult(remove(item.id).unwrap(), "Đã xóa nội dung");
    }
  };

  return (
    <>
      <PageHeader title={`Nội dung: ${property?.name ?? ""}`}>
        <Button variant="bordered" onPress={onClose}>
          Quay lại
        </Button>
        <Button color="secondary" onPress={() => setEditing("new")}>
          Thêm mục +
        </Button>
      </PageHeader>

      <QueryState
        error={error}
        isEmpty={property?.content_property.length === 0}
        isLoading={isLoading}
      />
      <ul className="space-y-4">
        {property?.content_property.map((item) => (
          <li
            key={item.id}
            className="flex gap-4 rounded-xl border border-default-200 bg-content1 p-4"
          >
            {item.imagecontent_url && (
              <Image
                removeWrapper
                alt={item.title}
                className="h-24 w-32 shrink-0 object-cover"
                src={item.imagecontent_url}
              />
            )}
            <div className="min-w-0 flex-1">
              <h2 className="font-semibold">{item.title}</h2>
              <p className="whitespace-pre-line break-words text-default-600">
                {item.content}
              </p>
            </div>
            <div className="flex shrink-0">
              <IconButton
                icon="mdi:pencil"
                label="Sửa"
                onPress={() => setEditing(item)}
              />
              <IconButton
                color="danger"
                icon="mdi:trash-can"
                label="Xóa"
                onPress={() => handleDelete(item)}
              />
            </div>
          </li>
        ))}
      </ul>

      {editing && (
        <FormModal
          title={current ? "Sửa nội dung" : "Thêm nội dung"}
          onClose={() => setEditing(null)}
          onSubmit={handleSubmit}
        >
          <TextField
            required
            defaultValue={current?.title}
            label="Tiêu đề"
            name="title"
          />
          <TextAreaField
            required
            defaultValue={current?.content}
            label="Nội dung"
            name="content"
            rows={8}
          />
          <TextField accept="image/*" label="Ảnh" name="img" type="file" />
        </FormModal>
      )}
    </>
  );
}
