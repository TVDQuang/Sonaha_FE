import { baseApi } from "../base";

import { notificationEndpoint, withId } from "@/constants/endpoints";
import { Notification, Page } from "@/types";

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<
      Page<Notification> & { unread: number },
      void
    >({
      query: () => ({ url: notificationEndpoint.LIST, params: { limit: 20 } }),
      providesTags: ["Notification"],
    }),
    readNotification: builder.mutation<unknown, number>({
      query: (id) => ({
        url: withId(notificationEndpoint.DETAIL, id),
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),
    readAllNotifications: builder.mutation<unknown, void>({
      query: () => ({ url: notificationEndpoint.READ_ALL, method: "PATCH" }),
      invalidatesTags: ["Notification"],
    }),
    deleteNotification: builder.mutation<unknown, number>({
      query: (id) => ({
        url: withId(notificationEndpoint.DETAIL, id),
        method: "DELETE",
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useReadNotificationMutation,
  useReadAllNotificationsMutation,
  useDeleteNotificationMutation,
} = notificationApi;
