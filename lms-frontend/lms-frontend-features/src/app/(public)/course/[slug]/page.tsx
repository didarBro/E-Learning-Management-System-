'use client'
import CourseContent from '@/components/section/course_details/CourseContent/CourseContent';
import CourseDetailsHero from '@/components/section/course_details/CourseDetailsHero';
import CourseInstructor from '@/components/section/course_details/courseInstructor/CourseIntructor';
import ReviewSection from '@/components/section/course_details/CourseReviews';
import CourseSidebar from '@/components/section/course_details/CourseSidebar';
import CourseTabs from '@/components/section/course_details/CourseTab';
import Overview from '@/components/section/course_details/Overview';
import { useGetCourseBySlugQuery, useGetCourseInstructonQuery, useGetCourseOverviewQuery, useGetCourseReviewsQuery } from '@/features/course/courseApi';
import { FileText, Star, User } from 'lucide-react';
import { useParams } from 'next/navigation';
import React, { useState } from 'react';

interface TabItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
}

const CourseDetailsPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const { data: courseData } = useGetCourseBySlugQuery(slug);
    const {data:courseOverview}=useGetCourseOverviewQuery(slug);
    const {data:courseInstructon}=useGetCourseInstructonQuery(slug);
    const { data: courseReviews } = useGetCourseReviewsQuery('complete-react-nodejs-full-stack-development');


    const course = courseData?.data;
    console.log("Course Dataw:", course);
    console.log("Course Overview:", courseOverview);
    const overview=courseOverview?.data;
    const instroctor=courseInstructon?.data;
    const reviews=courseReviews?.reviews;

    const [activeTab, setActiveTab] = useState<string>("overview");

    // Updated tabs array: Removed the Announcements tab
    const tabs: TabItem[] = [
        { id: "overview", label: "Overview", icon: <FileText size={16} /> },
        { id: "curriculum", label: "Curriculum" },
        { id: "instructor", label: "Instructor", icon: <User size={16} /> },
        { id: "reviews", label: "Reviews", icon: <Star size={16} /> },

    ];

    return (
        <div className='text-black bg-[#f9fafb]'>

            <CourseDetailsHero course={course} />


            <div className='flex flex-col lg:flex-row container mx-auto py-12 px-15  gap-8'>


                <div className='w-full lg:w-3/4 2xl:w-2/3' >

                    <div className='justify-center my-10'>
                        <CourseTabs Tabs={tabs} setActiveTab={setActiveTab} activeTab={activeTab} />
                    </div>

                    {activeTab === "overview" && <Overview overview={overview} />}
                    {activeTab === "curriculum" && <CourseContent slug={slug} />}
                    {activeTab === "instructor" && <CourseInstructor instroctorData={instroctor} />}
                    {activeTab === "reviews" && <ReviewSection  reviews={reviews}/>}
                </div>


                <div className='w-full lg:w-1/4'>
                    <CourseSidebar
                        tags={overview?.tags}
                        stats={{
                            sections: overview?.totalSections || "Beginner",
                            students: overview?.totalStudents || 0,
                            durationMinutes:overview?.totalDurationMinutes || 0,
                            totalLectures: overview?.totalLectures || 0,
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default CourseDetailsPage;