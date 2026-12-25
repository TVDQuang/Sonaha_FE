"use client";

import { useState } from "react";

import Pagination from "@/components/common/pagination";
import QueryState from "@/components/common/query-state";
import { useGetArticlesQuery } from "@/store/queries/article";
import { formatDate } from "@/utils/format";

export default function RecruitmentList() {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useGetArticlesQuery({
    kind: "recruitment",
    page,
  });

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 text-3xl font-bold">Tuyển dụng</h1>
      <QueryState
        emptyText="Hiện chưa có vị trí nào đang tuyển"
        error={error}
        isEmpty={data?.totalItems === 0}
        isLoading={isLoading}
      />
      <ul className="space-y-6">
        {data?.data.map((job) => (
          <li
            key={job.id}
            className="space-y-3 border border-default-200 bg-content1 p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p className="flex flex-wrap gap-x-6 text-default-600">
              <span>Địa điểm: {job.location || "Trao đổi"}</span>
              <span>Mức lương: {job.salary || "Thỏa thuận"}</span>
              {job.deadline && <span>Hạn nộp: {formatDate(job.deadline)}</span>}
            </p>
            <p className="whitespace-pre-line break-words">{job.description}</p>
            {job.requirements && (
              <>
                <h3 className="font-semibold">Yêu cầu</h3>
                <p className="whitespace-pre-line break-words">
                  {job.requirements}
                </p>
              </>
            )}
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPage={data?.totalPage} onChange={setPage} />
    </div>
  );
}
