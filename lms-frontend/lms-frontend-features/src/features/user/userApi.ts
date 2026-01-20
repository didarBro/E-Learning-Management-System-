import { RegisterInput } from "@/schemas/register.schema";
import { baseApi } from "../../lib/baseApi";
import type { EndpointBuilder } from "@reduxjs/toolkit/query";
export const userApi = baseApi.injectEndpoints({
  endpoints: (builder: EndpointBuilder<any, any, any>) => ({
    getProfile: builder.query<any, void>({
      query: () => "/profile",
      providesTags: ["User"]
    }),
    login: builder.mutation<any, { email: string; password: string }>({
      query: (body: { email: string; password: string }) => ({ url: "/auth/login", method: "POST", body }),
      invalidatesTags: ["User"]
    }),
    register:builder.mutation<any,any>({
      query:(body)=>({url:"/auth/register",method:"POST",body}),
      invalidatesTags:["User"]
    }),
    updateProfile: builder.mutation<
      {
        success: boolean;
        message: string;
        data: {
          id: string;
          email: string;
          firstName: string;
          lastName: string;
          role: string;
          phone?: string | null;
          bio?: string | null;
          avatarUrl?: string | null;
          dateOfBirth?: string | null;
          address?: {
            street?: string | null;
            city?: string | null;
            state?: string | null;
            zipCode?: string | null;
            country?: string | null;
          } | null;
          updatedAt: string;
        };
      },
      {
        firstName?: string | null;
        lastName?: string | null;
        phone?: string | null;
        bio?: string | null;
        avatarUrl?: string | null;
        dateOfBirth?: string | null;
        address?: {
          street?: string | null;
          city?: string | null;
          state?: string | null;
          zipCode?: string | null;
          country?: string | null;
        } | null;
      }
    >({
      query: (body) => ({ 
        url: "/profile", 
        method: "PUT", 
        body 
      }),
      invalidatesTags: ["User"]
    })
  }),
  overrideExisting: true
});

export const { useGetProfileQuery, useLoginMutation, useRegisterMutation, useUpdateProfileMutation } = userApi;
