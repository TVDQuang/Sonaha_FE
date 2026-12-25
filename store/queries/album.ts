import { baseApi } from "../base";

import { albumEndpoint, withId } from "@/constants/endpoints";

type Upload = { id: number; body: FormData };

export const albumApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createImg: builder.mutation<unknown, Upload>({
      query: ({ id, body }) => ({
        url: withId(albumEndpoint.CREATE_IMAGES, id),
        method: "POST",
        body,
      }),
      invalidatesTags: ["Property"],
    }),
    createVideo: builder.mutation<unknown, Upload>({
      query: ({ id, body }) => ({
        url: withId(albumEndpoint.CREATE_VIDEO, id),
        method: "POST",
        body,
      }),
      invalidatesTags: ["Property"],
    }),
    deleteMedia: builder.mutation<unknown, number>({
      query: (imageId) => ({
        url: withId(albumEndpoint.DELETE_MEDIA, imageId),
        method: "DELETE",
      }),
      invalidatesTags: ["Property"],
    }),
    deleteAlbum: builder.mutation<unknown, number>({
      query: (propertyId) => ({
        url: withId(albumEndpoint.DELETE_ALBUM, propertyId),
        method: "DELETE",
      }),
      invalidatesTags: ["Property"],
    }),
  }),
});

export const {
  useCreateImgMutation,
  useCreateVideoMutation,
  useDeleteMediaMutation,
  useDeleteAlbumMutation,
} = albumApi;
