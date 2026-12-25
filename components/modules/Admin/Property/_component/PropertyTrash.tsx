"use client";

import { Button } from "@heroui/button";

import DataTable, { Column } from "@/components/common/Admin/data-table";
import IconButton from "@/components/common/Admin/icon-button";
import PageHeader from "@/components/common/Admin/page-header";
import {
  useDeletePropertyMutation,
  useGetTrashQuery,
  useRestorePropertyMutation,
} from "@/store/queries/proprities";
import { TrashedProperty } from "@/types/admin/proprity-type";
import { formatDateTime } from "@/utils/format";
import { notifyResult } from "@/utils/notify";

export default function PropertyTrash({
  onClose,
}: Readonly<{ onClose: () => void }>) {
  const { data, isLoading, error } = useGetTrashQuery();
  const [restore] = useRestorePropertyMutation();
  const [remove] = useDeletePropertyMutation();

  const handleDelete = (item: TrashedProperty) => {
    const question = `Xóa vĩnh viễn "${item.name}" cùng ảnh và bình luận? Không thể hoàn tác.`;

    if (window.confirm(question)) {
      notifyResult(remove(item.property_id).unwrap(), "Đã xóa vĩnh viễn dự án");
    }
  };

  const columns: Column<TrashedProperty>[] = [
    { label: "Mã", render: (item) => item.property_id },
    { label: "Tên dự án", render: (item) => item.name },
    { label: "Ngày xóa", render: (item) => formatDateTime(item.deleted_at) },
    {
      label: "Thao tác",
      render: (item) => (
        <div className="flex">
          <IconButton
            icon="mdi:restore"
            label="Khôi phục"
            onPress={() =>
              notifyResult(
                restore(item.property_id).unwrap(),
                "Đã khôi phục dự án",
              )
            }
          />
          <IconButton
            color="danger"
            icon="mdi:delete-forever"
            label="Xóa vĩnh viễn"
            onPress={() => handleDelete(item)}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Thùng rác">
        <Button variant="bordered" onPress={onClose}>
          Quay lại
        </Button>
      </PageHeader>
      <DataTable
        columns={columns}
        emptyText="Thùng rác trống"
        error={error}
        isLoading={isLoading}
        label="Dự án trong thùng rác"
        rowKey={(item) => item.property_id}
        rows={data?.data}
      />
    </>
  );
}
