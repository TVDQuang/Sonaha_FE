import { baseApi } from "../base";

import { statsEndpoint } from "@/constants/endpoints";
import { DailyStats, Page, PageParams, StatsOverview } from "@/types";

export const statsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOverview: builder.query<StatsOverview, void>({
      query: () => statsEndpoint.OVERVIEW,
      providesTags: ["Stats"],
    }),
    getDailyStats: builder.query<Page<DailyStats>, PageParams>({
      query: (params) => ({ url: statsEndpoint.LIST, params }),
      providesTags: ["Stats"],
    }),
  }),
});

export const { useGetOverviewQuery, useGetDailyStatsQuery } = statsApi;
