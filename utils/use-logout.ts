import { useCallback } from "react";

import { useAppDispatch } from "./redux";

import { baseApi } from "@/store/base";
import { clearLoginToken } from "@/store/slices/auth";

export function useLogout() {
  const dispatch = useAppDispatch();

  return useCallback(() => {
    dispatch(clearLoginToken());
    // The next person on this computer must not see cached admin data
    dispatch(baseApi.util.resetApiState());
  }, [dispatch]);
}
