import { baseApi } from "../base";

import { Article, ArticleKind, Page, PageParams } from "@/types";

type OfKind<T = object> = T & { kind: ArticleKind };

/** Job openings have no picture; the API takes them as JSON, not as a form. */
const toBody = (kind: ArticleKind, body: FormData | { status: boolean }) =>
  kind === "recruitment" && body instanceof FormData
    ? Object.fromEntries(body.entries())
    : body;

/**
 * News, introductions and job openings share the same endpoints:
 * /news, /introduction and /recruitment.
 */
export const articleApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getArticles: builder.query<Page<Article>, OfKind<PageParams>>({
      query: ({ kind, ...params }) => ({ url: `/${kind}`, params }),
      providesTags: ["Article"],
    }),
    getArticle: builder.query<Article, OfKind<{ id: number }>>({
      query: ({ kind, id }) => `/${kind}/${id}`,
      providesTags: ["Article"],
    }),
    /** Hidden ones included, for the admin pages. */
    getManagedArticles: builder.query<Page<Article>, OfKind<PageParams>>({
      query: ({ kind, ...params }) => ({ url: `/${kind}/manage`, params }),
      providesTags: ["Article"],
    }),
    createArticle: builder.mutation<Article, OfKind<{ body: FormData }>>({
      query: ({ kind, body }) => ({
        url: `/${kind}`,
        method: "POST",
        body: toBody(kind, body),
      }),
      invalidatesTags: ["Article", "Stats"],
    }),
    updateArticle: builder.mutation<
      Article,
      OfKind<{ id: number; body: FormData | { status: boolean } }>
    >({
      query: ({ kind, id, body }) => ({
        url: `/${kind}/${id}`,
        method: "PATCH",
        body: toBody(kind, body),
      }),
      invalidatesTags: ["Article"],
    }),
    deleteArticle: builder.mutation<unknown, OfKind<{ id: number }>>({
      query: ({ kind, id }) => ({ url: `/${kind}/${id}`, method: "DELETE" }),
      invalidatesTags: ["Article", "Stats"],
    }),
  }),
});

export const {
  useGetArticlesQuery,
  useGetArticleQuery,
  useGetManagedArticlesQuery,
  useCreateArticleMutation,
  useUpdateArticleMutation,
  useDeleteArticleMutation,
} = articleApi;
