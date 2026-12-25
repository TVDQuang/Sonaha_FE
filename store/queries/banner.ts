import { baseApi } from "../base";

import { bannerEndpoint, withId } from "@/constants/endpoints";
import { PropertyBanner } from "@/types/admin/proprity-type";

type BannerList = { count: number; data: PropertyBanner[] };

/** Every property has a banner: its thumbnail, switched on or off. */
export const bannerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBanner: builder.query<BannerList, void>({
      query: () => bannerEndpoint.PUBLIC,
      providesTags: ["Property"],
    }),
    getAllBanner: builder.query<BannerList, void>({
      query: () => bannerEndpoint.ALL,
      providesTags: ["Property"],
    }),
    toggleBanner: builder.mutation<unknown, { id: number; isOn: boolean }>({
      query: ({ id, isOn }) => ({
        url: withId(isOn ? bannerEndpoint.ENABLE : bannerEndpoint.DISABLE, id),
        method: "PATCH",
      }),
      invalidatesTags: ["Property"],
    }),
  }),
});

export const {
  useGetBannerQuery,
  useGetAllBannerQuery,
  useToggleBannerMutation,
} = bannerApi;
