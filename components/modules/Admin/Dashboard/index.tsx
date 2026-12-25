"use client";

import { Icon } from "@iconify/react";
import Link from "next/link";
import { useState } from "react";

import DataTable, { Column } from "@/components/common/Admin/data-table";
import PageHeader from "@/components/common/Admin/page-header";
import Pagination from "@/components/common/pagination";
import QueryState from "@/components/common/query-state";
import { EDITORS } from "@/constants";
import { adminMenu } from "@/constants/admin-menu";
import { useCheckTokenRoleQuery } from "@/store/queries/auth";
import {
  useGetDailyStatsQuery,
  useGetOverviewQuery,
} from "@/store/queries/stats";
import { DailyStats, UserRole } from "@/types";
import { formatDate, formatMoney, formatNumber } from "@/utils/format";

const saleColumns: Column<DailyStats>[] = [
  { label: "Ngày", render: (day) => formatDate(day.transaction_date) },
  {
    label: "Số dự án đã bán",
    render: (day) => formatNumber(day.transaction_total_perday),
  },
  {
    label: "Doanh thu",
    render: (day) => formatMoney(day.total_revenue_perday),
  },
];

const Overview = () => {
  const [page, setPage] = useState(1);
  const { data: stats, isLoading, error } = useGetOverviewQuery();
  const sales = useGetDailyStatsQuery({ page, limit: 10 });

  if (!stats) return <QueryState error={error} isLoading={isLoading} />;

  const tiles = [
    { label: "Dự án đang bán", value: stats.properties.available },
    { label: "Dự án đang chờ", value: stats.properties.pending },
    { label: "Dự án đã bán", value: stats.properties.sold },
    { label: "Người dùng", value: stats.users },
    { label: "Yêu cầu tư vấn", value: stats.contacts },
    { label: "Bình luận", value: stats.comments },
    { label: "Tin tức", value: stats.news },
    { label: "Trong thùng rác", value: stats.properties.trash },
  ];

  return (
    <>
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="rounded-xl border border-default-200 bg-content1 p-4"
          >
            <dt className="text-sm text-default-500">{tile.label}</dt>
            <dd className="text-3xl font-semibold">
              {formatNumber(tile.value)}
            </dd>
          </div>
        ))}
      </dl>

      <h2 className="mb-1 mt-8 text-xl font-semibold">Doanh thu theo ngày</h2>
      <p className="mb-4 text-default-500">
        Tổng cộng {formatMoney(stats.sales.revenue)} từ{" "}
        {formatNumber(stats.sales.count)} dự án
      </p>
      <DataTable
        columns={saleColumns}
        emptyText="Chưa bán dự án nào"
        error={sales.error}
        isLoading={sales.isLoading}
        label="Doanh thu theo ngày"
        rowKey={(day) => day.stat_id}
        rows={sales.data?.data}
      />
      <Pagination
        page={page}
        totalPage={sales.data?.totalPage}
        onChange={setPage}
      />
    </>
  );
};

const QuickLinks = ({ role }: { role: UserRole }) => (
  <div className="mb-8 flex flex-wrap gap-3">
    {adminMenu
      .filter((item) => item.to !== "/admin" && item.roles.includes(role))
      .map((item) => (
        <Link
          key={item.to}
          className="flex items-center gap-2 rounded-xl border border-default-200 bg-content1 px-4 py-3 hover:bg-default-100"
          href={item.to}
        >
          <Icon icon={item.icon} width={22} />
          {item.title}
        </Link>
      ))}
  </div>
);

export default function Dashboard() {
  const { data } = useCheckTokenRoleQuery();

  if (!data) return null;

  return (
    <>
      <PageHeader title="Tổng quan" />
      <QuickLinks role={data.role} />
      {EDITORS.includes(data.role) && <Overview />}
    </>
  );
}
