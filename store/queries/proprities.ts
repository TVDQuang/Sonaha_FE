import { baseApi } from "../base";

import { propritiesEndpoint, withId } from "@/constants/endpoints";
import {
  PropertyFilter,
  PropertyPage,
  PropertyType,
  TrashedProperty,
} from "@/types/admin/proprity-type";

export const propritiesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProprities: builder.query<PropertyPage, PropertyFilter>({
      query: (params) => ({ url: propritiesEndpoint.LIST, params }),
      providesTags: ["Property"],
    }),
    getDetailProperties: builder.query<
      { detailProperty: PropertyType },
      number
    >({
      query: (id) => withId(propritiesEndpoint.DETAIL, id),
      providesTags: ["Property"],
    }),
    createProprity: builder.mutation<unknown, FormData>({
      query: (body) => ({
        url: propritiesEndpoint.CREATE,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Property", "Stats"],
    }),
    updateProperty: builder.mutation<unknown, { id: number; body: FormData }>({
      query: ({ id, body }) => ({
        url: withId(propritiesEndpoint.UPDATE, id),
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Property", "Stats"],
    }),

    // Thùng rác
    getTrash: builder.query<{ count: number; data: TrashedProperty[] }, void>({
      query: () => propritiesEndpoint.TRASH,
      providesTags: ["Property"],
    }),
    moveToTrash: builder.mutation<unknown, number>({
      query: (id) => ({
        url: withId(propritiesEndpoint.MOVE_TO_TRASH, id),
        method: "PATCH",
      }),
      invalidatesTags: ["Property", "Stats"],
    }),
    restoreProperty: builder.mutation<unknown, number>({
      query: (id) => ({
        url: withId(propritiesEndpoint.RESTORE, id),
        method: "PATCH",
      }),
      invalidatesTags: ["Property", "Stats"],
    }),
    deleteProperty: builder.mutation<unknown, number>({
      query: (id) => ({
        url: withId(propritiesEndpoint.DELETE, id),
        method: "DELETE",
      }),
      invalidatesTags: ["Property", "Stats"],
    }),
  }),
});

export const {
  useGetPropritiesQuery,
  useGetDetailPropertiesQuery,
  useCreateProprityMutation,
  useUpdatePropertyMutation,
  useGetTrashQuery,
  useMoveToTrashMutation,
  useRestorePropertyMutation,
  useDeletePropertyMutation,
} = propritiesApi;
