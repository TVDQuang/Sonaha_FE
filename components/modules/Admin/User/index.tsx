"use client";

import { Button } from "@heroui/button";
import { User as UserDisplay } from "@heroui/user";
import { useState } from "react";

import DataTable, { Column } from "@/components/common/Admin/data-table";
import IconButton from "@/components/common/Admin/icon-button";
import PageHeader from "@/components/common/Admin/page-header";
import { SelectField, TextField } from "@/components/common/form-field";
import FormModal from "@/components/common/form-modal";
import Pagination from "@/components/common/pagination";
import { toOptions, USER_ROLES } from "@/constants";
import { useCheckTokenRoleQuery } from "@/store/queries/auth";
import {
  useCreateUserMutation,
  useDeleteUserMutation,
  useGetAllUsersQuery,
  useUpdateUserMutation,
} from "@/store/queries/user";
import { User } from "@/types";
import { formatDate } from "@/utils/format";
import { notifyResult } from "@/utils/notify";
import { useAppSelector } from "@/utils/redux";

export default function UserManager() {
  const [query, setQuery] = useState({ page: 1, search: "" });
  const [editing, setEditing] = useState<User | "new" | null>(null);
  const { data, isLoading, error } = useGetAllUsersQuery(query);
  const { data: viewer } = useCheckTokenRoleQuery();
  const me = useAppSelector((state) => state.auth.user as User | undefined);
  const [create] = useCreateUserMutation();
  const [update] = useUpdateUserMutation();
  const [remove] = useDeleteUserMutation();

  const isAdmin = viewer?.role === "admin";
  const current = editing === "new" ? undefined : editing;

  const handleSubmit = (body: FormData) => {
    if (!body.get("password")) body.delete("password");

    return notifyResult(
      current
        ? update({ id: current.user_id, body }).unwrap()
        : create(body).unwrap(),
      "Lưu tài khoản thành công",
    );
  };

  const handleDelete = (user: User) => {
    const question = `Xóa tài khoản ${user.email} cùng các bình luận? Không thể hoàn tác.`;

    if (window.confirm(question)) {
      notifyResult(remove(user.user_id).unwrap(), "Đã xóa tài khoản");
    }
  };

  const columns: Column<User>[] = [
    {
      label: "Tài khoản",
      render: (user) => (
        <UserDisplay
          avatarProps={{ src: user.avartar_url ?? undefined }}
          description={user.email}
          name={user.name}
        />
      ),
    },
    { label: "Điện thoại", render: (user) => user.phone || "-" },
    { label: "Vai trò", render: (user) => USER_ROLES[user.role_name] },
    { label: "Ngày tạo", render: (user) => formatDate(user.created_at) },
  ];

  if (isAdmin) {
    columns.push({
      label: "Thao tác",
      // The API does not let one admin change another
      render: (user) => (
        <div className="flex">
          {(user.role_name !== "admin" || user.user_id === me?.user_id) && (
            <IconButton
              icon="mdi:pencil"
              label="Sửa"
              onPress={() => setEditing(user)}
            />
          )}
          {user.role_name !== "admin" && (
            <IconButton
              color="danger"
              icon="mdi:trash-can"
              label="Xóa"
              onPress={() => handleDelete(user)}
            />
          )}
        </div>
      ),
    });
  }

  return (
    <>
      <PageHeader
        searchPlaceholder="Tìm tên, email, điện thoại"
        title="Người Dùng"
        onSearch={(search) => setQuery({ page: 1, search })}
      >
        {isAdmin && (
          <Button color="secondary" onPress={() => setEditing("new")}>
            Thêm Mới +
          </Button>
        )}
      </PageHeader>
      <DataTable
        columns={columns}
        error={error}
        isLoading={isLoading}
        label="Người dùng"
        rowKey={(user) => user.user_id}
        rows={data?.data}
      />
      <Pagination
        page={query.page}
        totalPage={data?.totalPage}
        onChange={(page) => setQuery({ ...query, page })}
      />

      {editing && (
        <FormModal
          title={current ? "Sửa tài khoản" : "Thêm tài khoản"}
          onClose={() => setEditing(null)}
          onSubmit={handleSubmit}
        >
          <TextField
            required
            defaultValue={current?.name}
            label="Họ tên"
            maxLength={50}
            name="full_name"
          />
          <TextField
            required
            defaultValue={current?.email}
            label="Email"
            maxLength={50}
            name="email"
            type="email"
          />
          <TextField
            defaultValue={current?.phone ?? undefined}
            label="Điện thoại"
            name="phone_number"
            type="tel"
          />
          <SelectField
            required
            defaultValue={current?.role_name ?? "user"}
            label="Vai trò"
            name="role"
            options={toOptions(USER_ROLES)}
          />
          <TextField
            autoComplete="new-password"
            label={
              current ? "Mật khẩu mới (để trống nếu giữ nguyên)" : "Mật khẩu"
            }
            minLength={6}
            name="password"
            required={!current}
            type="password"
          />
          <TextField
            accept="image/*"
            label="Ảnh đại diện"
            name="img"
            type="file"
          />
        </FormModal>
      )}
    </>
  );
}
