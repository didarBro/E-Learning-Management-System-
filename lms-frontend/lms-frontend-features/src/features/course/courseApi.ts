import { baseApi } from "@/lib/baseApi";
import { CourseType } from "@/types/CourseType";
import { get } from "http";

 const courseApi = baseApi.injectEndpoints({
endpoints: (builder) => ({
    getAllCourses: builder.query({
        query: ({searchQuery,selectedCategory}) => "/courses?category="+selectedCategory,
        providesTags: ["Course"],
    }),
    getCourseBySlug: builder.query<any, string>({
        query: (slug: string) => `/courses/${slug}`,
        providesTags: ["Course"],
    }),
    getCourseCategories: builder.query<any, void>({
        query: () => "/categories",
        providesTags: ["Course"],
    }),
    getCourseOverview: builder.query<any, string>({
        query: (slug: string) => `/courses/complete-react-nodejs-full-stack-development/overview`,
        providesTags: ["Course"],
    }),
    getCourseInstructon:builder.query({
        query:(slug:string)=>`/courses/devops-masterclass-docker-kubernetes-aws/instructor`,
        providesTags:["Course"],
    }),
    getCourseReviews: builder.query<any, string>({
        query: (slug: string) => `/courses/${slug}/reviews`,
        providesTags: ["Course"],
    }),
})

})

export const {useGetAllCoursesQuery,useGetCourseBySlugQuery,useGetCourseCategoriesQuery,useGetCourseOverviewQuery,useGetCourseInstructonQuery,useGetCourseReviewsQuery} = courseApi