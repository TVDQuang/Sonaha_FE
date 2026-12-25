import { createSlice } from "@reduxjs/toolkit";

import { authApi } from "../queries/auth";

import { User } from "@/types";
import webStorageClient from "@/utils/webStorageClient";
interface AuthSlickInterface {
  isAuthenticatedAccount: boolean;
  user?: User;
}

const initialState: AuthSlickInterface = {
  isAuthenticatedAccount: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginFromToken: (state, action) => {
      state.user = action.payload;
      state.isAuthenticatedAccount = true;
    },
    clearLoginToken: (state) => {
      state.user = undefined;
      state.isAuthenticatedAccount = false;
      webStorageClient.clearSession();
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
        const { token, refreshToken, user } = action.payload.result;

        webStorageClient.setToken(token);
        webStorageClient.setRefreshToken(refreshToken);
        state.user = user;
        state.isAuthenticatedAccount = true;
      })
      .addMatcher(
        authApi.endpoints.updateProfile.matchFulfilled,
        (state, action) => {
          state.user = action.payload.user;
        },
      );
  },
});

export const { loginFromToken, clearLoginToken } = authSlice.actions;

export default authSlice.reducer;
