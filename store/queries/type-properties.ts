import { baseApi } from "../base";

import { typePropertiesEndpoint, withId } from "@/constants/endpoints";
import { TypeProperty } from "@/types/admin/proprity-type";

type TypeName = Pick<TypeProperty, "typePropertiesName">;

export const typePropertiesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTypeProperties: builder.query<TypeProperty[], void>({
      query: () => typePropertiesEndpoint.LIST,
      providesTags: ["TypeProperty"],
    }),
    createTypeProperty: builder.mutation<TypeProperty, TypeName>({
      query: (body) => ({
        url: typePropertiesEndpoint.LIST,
        method: "POST",
        body,
      }),
      invalidatesTags: ["TypeProperty"],
    }),
    updateTypeProperty: builder.mutation<
      TypeProperty,
      { id: number; body: TypeName }
    >({
      query: ({ id, body }) => ({
        url: withId(typePropertiesEndpoint.DETAIL, id),
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["TypeProperty", "Property"],
    }),
    deleteTypeProperty: builder.mutation<unknown, number>({
      query: (id) => ({
        url: withId(typePropertiesEndpoint.DETAIL, id),
        method: "DELETE",
      }),
      invalidatesTags: ["TypeProperty"],
    }),
  }),
});

export const {
  useGetTypePropertiesQuery,
  useCreateTypePropertyMutation,
  useUpdateTypePropertyMutation,
  useDeleteTypePropertyMutation,
} = typePropertiesApi;
