import { baseApi } from "../base";

import { authEndpoint, userEndpoint } from "@/constants/endpoints";
import { LoginRequest, LoginResponse, User, UserRole } from "@/types";

type Message = { message: string };

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<{ result: LoginResponse }, LoginRequest>({
      query: (body) => ({ url: authEndpoint.LOGIN, method: "POST", body }),
    }),
    register: builder.mutation<Message, FormData>({
      query: (body) => ({ url: authEndpoint.REGISTER, method: "POST", body }),
    }),
    sendResetMail: builder.mutation<Message, { email: string }>({
      query: (body) => ({
        url: authEndpoint.SEND_RESET_MAIL,
        method: "POST",
        body,
      }),
    }),
    resetPassword: builder.mutation<
      Message,
      { password: string; reset_token: string }
    >({
      query: (body) => ({
        url: authEndpoint.RESET_PASSWORD,
        method: "POST",
        body,
      }),
    }),
    updateProfile: builder.mutation<{ user: User }, FormData>({
      query: (body) => ({
        url: userEndpoint.UPDATE_SELF,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["User", "Comment"],
    }),
    verifyToken: builder.mutation<User, null>({
      query: () => ({ url: authEndpoint.DETAIL, method: "GET" }),
    }),
    checkTokenRole: builder.query<{ role: UserRole }, void>({
      query: () => authEndpoint.CHECK_TOKEN,
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useSendResetMailMutation,
  useResetPasswordMutation,
  useUpdateProfileMutation,
  useVerifyTokenMutation,
  useCheckTokenRoleQuery,
} = authApi;
