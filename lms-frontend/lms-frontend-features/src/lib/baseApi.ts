import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
    credentials: "include",
    prepareHeaders: (headers) => {
      try {
        if (typeof window !== "undefined") {
          const token = localStorage.getItem("access_token");
          if (token) {
            headers.set("Authorization", `Bearer ${token}`);
          }
        }
      } catch {}
      return headers;
    }
  }),
  tagTypes: ["User","Course"],
  endpoints: () => ({}) 
});
