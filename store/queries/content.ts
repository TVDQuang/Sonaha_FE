import { baseApi } from "../base";

import { contentEndpoint, withId } from "@/constants/endpoints";

export const contentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createContent: builder.mutation<unknown, FormData>({
      query: (body) => ({ url: contentEndpoint.CREATE, method: "POST", body }),
      invalidatesTags: ["Property"],
    }),
    updateContent: builder.mutation<unknown, { id: number; body: FormData }>({
      query: ({ id, body }) => ({
        url: withId(contentEndpoint.DETAIL, id),
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Property"],
    }),
    deleteContent: builder.mutation<unknown, number>({
      query: (id) => ({
        url: withId(contentEndpoint.DETAIL, id),
        method: "DELETE",
      }),
      invalidatesTags: ["Property"],
    }),
  }),
});

export const {
  useCreateContentMutation,
  useUpdateContentMutation,
  useDeleteContentMutation,
} = contentApi;
