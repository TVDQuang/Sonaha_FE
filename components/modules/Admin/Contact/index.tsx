"use client";

import { useState } from "react";

import DataTable, { Column } from "@/components/common/Admin/data-table";
import IconButton from "@/components/common/Admin/icon-button";
import PageHeader from "@/components/common/Admin/page-header";
import Pagination from "@/components/common/pagination";
import { EDITORS } from "@/constants";
import { useCheckTokenRoleQuery } from "@/store/queries/auth";
import {
  useDeleteContactMutation,
  useGetAllContactQuery,
} from "@/store/queries/contact";
import { ContactForm } from "@/types";
import { formatDateTime } from "@/utils/format";
import { notifyResult } from "@/utils/notify";

export default function ContactManager() {
  const [query, setQuery] = useState({ page: 1, search: "" });
  const { data, isLoading, error } = useGetAllContactQuery(query);
  const { data: viewer } = useCheckTokenRoleQuery();
  const [remove] = useDeleteContactMutation();

  const handleDelete = (contact: ContactForm) => {
    if (window.confirm(`Xóa yêu cầu của ${contact.name}?`)) {
      notifyResult(remove(contact.id).unwrap(), "Đã xóa yêu cầu");
    }
  };

  const columns: Column<ContactForm>[] = [
    {
      label: "Ngày gửi",
      render: (contact) => formatDateTime(contact.created_at),
    },
    { label: "Tên", render: (contact) => contact.name },
    {
      label: "Liên hệ",
      render: (contact) => (
        <>
          <a
            className="block text-secondary hover:underline"
            href={`tel:${contact.phone}`}
          >
            {contact.phone}
          </a>
          <a
            className="text-secondary hover:underline"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
        </>
      ),
    },
    {
      label: "Nội dung",
      render: (contact) => (
        <p className="max-w-xl whitespace-pre-line break-words">
          {contact.content}
        </p>
      ),
    },
  ];

  if (viewer && EDITORS.includes(viewer.role)) {
    columns.push({
      label: "Thao tác",
      render: (contact) => (
        <IconButton
          color="danger"
          icon="mdi:trash-can"
          label="Xóa"
          onPress={() => handleDelete(contact)}
        />
      ),
    });
  }

  return (
    <>
      <PageHeader
        searchPlaceholder="Tìm tên, email, điện thoại"
        title="Yêu Cầu Tư Vấn"
        onSearch={(search) => setQuery({ page: 1, search })}
      />
      <DataTable
        columns={columns}
        emptyText="Chưa có yêu cầu nào"
        error={error}
        isLoading={isLoading}
        label="Yêu cầu tư vấn"
        rowKey={(contact) => contact.id}
        rows={data?.data}
      />
      <Pagination
        page={query.page}
        totalPage={data?.totalPage}
        onChange={(page) => setQuery({ ...query, page })}
      />
    </>
  );
}
