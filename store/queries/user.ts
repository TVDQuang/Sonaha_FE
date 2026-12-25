import { baseApi } from "../base";

import { userEndpoint, withId } from "@/constants/endpoints";
import { Page, PageParams, User } from "@/types";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllUsers: builder.query<Page<User>, PageParams>({
      query: (params) => ({ url: userEndpoint.LIST, params }),
      providesTags: ["User"],
    }),
    createUser: builder.mutation<User, FormData>({
      query: (body) => ({ url: userEndpoint.CREATE, method: "POST", body }),
      invalidatesTags: ["User", "Stats"],
    }),
    updateUser: builder.mutation<unknown, { id: number; body: FormData }>({
      query: ({ id, body }) => ({
        url: withId(userEndpoint.UPDATE, id),
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["User"],
    }),
    deleteUser: builder.mutation<unknown, number>({
      query: (id) => ({
        url: withId(userEndpoint.DELETE, id),
        method: "DELETE",
      }),
      invalidatesTags: ["User", "Comment", "Stats"],
    }),
  }),
});

export const {
  useGetAllUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = userApi;
