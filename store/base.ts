import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import { BASE_URL } from "@/constants";
import { authEndpoint } from "@/constants/endpoints";
import webStorageClient from "@/utils/webStorageClient";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers) => {
    const token = webStorageClient.getToken();

    if (token) headers.set("Authorization", `Bearer ${token}`);

    return headers;
  },
});

/** Renews an expired session once, then repeats the request. */
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);
  const refreshToken = webStorageClient.getRefreshToken();
  const isLogin = typeof args !== "string" && args.url === authEndpoint.LOGIN;

  if (result.error?.status !== 401 || !refreshToken || isLogin) return result;

  const renewed = await baseQuery(
    {
      url: authEndpoint.EXTEND_TOKEN,
      method: "POST",
      body: { refreshToken },
    },
    api,
    extraOptions,
  );

  if (renewed.error) {
    // Only a refusal ends the session, not a server that is down
    if (renewed.error.status === 401) webStorageClient.clearSession();

    return result;
  }
  webStorageClient.setToken(
    (renewed.data as { accessToken: string }).accessToken,
  );

  return baseQuery(args, api, extraOptions);
};

export const baseApi = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Property",
    "TypeProperty",
    "Comment",
    "Notification",
    "Contact",
    "User",
    "Article",
    "Stats",
  ],
  endpoints: () => ({}),
});
