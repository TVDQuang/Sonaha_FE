import { baseApi } from "../base";

import { provinceEndpoint, withId } from "@/constants/endpoints";
import { Province } from "@/types";

export const provinceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProvince: builder.query<Province[], void>({
      query: () => provinceEndpoint.GET_ALL_PROVINCE,
    }),
    getDistricts: builder.query<Province[], string>({
      query: (provinceCode) =>
        withId(provinceEndpoint.GET_DISTRICTS, provinceCode),
    }),
    getWards: builder.query<Province[], string>({
      query: (districtCode) => withId(provinceEndpoint.GET_WARDS, districtCode),
    }),
  }),
});

export const { useGetProvinceQuery, useGetDistrictsQuery, useGetWardsQuery } =
  provinceApi;
