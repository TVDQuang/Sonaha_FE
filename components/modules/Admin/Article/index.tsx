"use client";

import { Button } from "@heroui/button";
import { Switch } from "@heroui/switch";
import { useState } from "react";

import ArticleForm from "./article-form";

import DataTable, { Column } from "@/components/common/Admin/data-table";
import IconButton from "@/components/common/Admin/icon-button";
import PageHeader from "@/components/common/Admin/page-header";
import Pagination from "@/components/common/pagination";
import {
  useDeleteArticleMutation,
  useGetManagedArticlesQuery,
  useUpdateArticleMutation,
} from "@/store/queries/article";
import { Article, ArticleKind } from "@/types";
import { formatDate } from "@/utils/format";
import { notifyResult } from "@/utils/notify";

const TITLES: Record<ArticleKind, string> = {
  news: "Quản Lý Tin Tức",
  introduction: "Quản Lý Bài Giới Thiệu",
  recruitment: "Quản Lý Tuyển Dụng",
};

export default function ArticleManager({
  kind,
}: Readonly<{ kind: ArticleKind }>) {
  const [query, setQuery] = useState({ page: 1, search: "" });
  const [editing, setEditing] = useState<Article | "new" | null>(null);
  const { data, isLoading, error } = useGetManagedArticlesQuery({
    kind,
    ...query,
  });
  const [update] = useUpdateArticleMutation();
  const [remove] = useDeleteArticleMutation();

  const handleDelete = (article: Article) => {
    if (window.confirm(`Xóa "${article.title}"? Không thể hoàn tác.`)) {
      notifyResult(remove({ kind, id: article.id }).unwrap(), "Đã xóa bài");
    }
  };

  const deadline: Column<Article> = {
    label: "Hạn nộp",
    render: (article) =>
      article.deadline ? formatDate(article.deadline) : "Không giới hạn",
  };

  const columns: Column<Article>[] = [
    { label: "Mã", render: (article) => article.id },
    { label: "Tiêu đề", render: (article) => article.title },
    { label: "Ngày tạo", render: (article) => formatDate(article.created_at) },
    ...(kind === "recruitment" ? [deadline] : []),
    {
      label: "Hiển thị",
      render: (article) => (
        <Switch
          aria-label={`Hiển thị ${article.title}`}
          color="secondary"
          isSelected={article.status}
          size="sm"
          onValueChange={(status) =>
            notifyResult(
              update({ kind, id: article.id, body: { status } }).unwrap(),
              status ? "Bài đã được hiển thị" : "Bài đã được ẩn",
            )
          }
        />
      ),
    },
    {
      label: "Thao tác",
      render: (article) => (
        <div className="flex">
          <IconButton
            icon="mdi:pencil"
            label="Sửa"
            onPress={() => setEditing(article)}
          />
          <IconButton
            color="danger"
            icon="mdi:trash-can"
            label="Xóa"
            onPress={() => handleDelete(article)}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        searchPlaceholder="Tìm theo tiêu đề"
        title={TITLES[kind]}
        onSearch={(search) => setQuery({ page: 1, search })}
      >
        <Button color="secondary" onPress={() => setEditing("new")}>
          Thêm Mới +
        </Button>
      </PageHeader>
      <DataTable
        columns={columns}
        error={error}
        isLoading={isLoading}
        label={TITLES[kind]}
        rowKey={(article) => article.id}
        rows={data?.data}
      />
      <Pagination
        page={query.page}
        totalPage={data?.totalPage}
        onChange={(page) => setQuery({ ...query, page })}
      />
      {editing && (
        <ArticleForm
          article={editing === "new" ? undefined : editing}
          kind={kind}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
