import { baseApi } from "../base";

import { commentEndpoint, withId } from "@/constants/endpoints";
import { PropertyComment } from "@/types";

type NewComment = { id: number; comment: string };

export const commentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getComments: builder.query<{ data: PropertyComment[] }, number>({
      query: (propertyId) => withId(commentEndpoint.DETAIL, propertyId),
      providesTags: ["Comment"],
    }),
    createComment: builder.mutation<unknown, NewComment>({
      query: ({ id, comment }) => ({
        url: withId(commentEndpoint.CREATE, id),
        method: "POST",
        body: { comment },
      }),
      invalidatesTags: ["Comment"],
    }),
    replyComment: builder.mutation<unknown, NewComment>({
      query: ({ id, comment }) => ({
        url: withId(commentEndpoint.REPLY, id),
        method: "POST",
        body: { comment },
      }),
      invalidatesTags: ["Comment"],
    }),
    deleteComment: builder.mutation<unknown, number>({
      query: (id) => ({
        url: withId(commentEndpoint.DETAIL, id),
        method: "DELETE",
      }),
      invalidatesTags: ["Comment", "Stats"],
    }),
  }),
});

export const {
  useGetCommentsQuery,
  useCreateCommentMutation,
  useReplyCommentMutation,
  useDeleteCommentMutation,
} = commentApi;
