import { baseApi } from "../base";

import { contactEndpoint, withId } from "@/constants/endpoints";
import { ContactData, ContactForm, Page, PageParams } from "@/types";

export const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllContact: builder.query<Page<ContactForm>, PageParams>({
      query: (params) => ({ url: contactEndpoint.LIST, params }),
      providesTags: ["Contact"],
    }),
    sendContact: builder.mutation<unknown, ContactData>({
      query: (body) => ({ url: contactEndpoint.LIST, method: "POST", body }),
      invalidatesTags: ["Contact", "Stats"],
    }),
    deleteContact: builder.mutation<unknown, string>({
      query: (id) => ({
        url: withId(contactEndpoint.DETAIL, id),
        method: "DELETE",
      }),
      invalidatesTags: ["Contact", "Stats"],
    }),
  }),
});

export const {
  useGetAllContactQuery,
  useSendContactMutation,
  useDeleteContactMutation,
} = contactApi;
