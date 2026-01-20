import { Middleware } from "@reduxjs/toolkit";

export const authMiddleware: Middleware =
  ({ getState }) => (next) => (action) => {
    // Handle logout
    if (
      typeof action === "object" &&
      action !== null &&
      "type" in action &&
      action.type === "user/clearUser"
    ) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");
    }

    // Handle user state changes - sync token to localStorage
    const result = next(action);
    
    if (
      typeof action === "object" &&
      action !== null &&
      "type" in action &&
      (action.type === "user/setUser" || action.type === "persist/REHYDRATE")
    ) {
      const state = getState() as any;
      const accessToken = state?.user?.accessToken;
      const refreshToken = state?.user?.refreshToken;
      
      if (accessToken && typeof window !== "undefined") {
        localStorage.setItem("access_token", accessToken);
      }
      
      if (refreshToken && typeof window !== "undefined") {
        localStorage.setItem("refresh_token", refreshToken);
      }
    }

    return result;
  };
