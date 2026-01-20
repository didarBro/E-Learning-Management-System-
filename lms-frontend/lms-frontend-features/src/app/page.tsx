'use client'
import { useState, useMemo, useEffect } from 'react'
import BecomeIns from "@/components/section/BecomeIns";
import AddBanner from "@/components/section/AddBanner";
import CoursesSection from "@/components/section/CoursesSection";
import Footer from "@/components/section/Footer";
import HeroSection from "@/components/section/HeroSection";
import IndustryExpert from "@/components/section/IndustryExpert";
import StepsSection from "@/components/section/YourOnline";
import Learn from "@/components/section/Learn";
import LearnNext from "@/components/section/course_details/LearnNext";
import TopicsRecommended from "@/components/section/TopicsRecommended";
// import { courseData } from "@/data/courseData";
import { useSelector } from 'react-redux';
import { useGetAllCoursesQuery, useGetCourseCategoriesQuery } from '@/features/course/courseApi';

export default function HomePage() {
  const  user  = useSelector((state:{user:{name:string}})=>state.user.name)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

const { data, error, isLoading, isError } = useGetAllCoursesQuery({searchQuery,selectedCategory});
const {data:courseCategories} = useGetCourseCategoriesQuery();

console.log((data?.data)?.courses, "All Courses");





// console.log(data,"courses");
  return (
    <main>
      <div className="bg-background">
        {/* Show AddBanner as hero when logged in, HeroSection when not logged in */}
        {user ? <AddBanner /> : <HeroSection />}
      </div>

      {/* Show Learn section if logged in, otherwise show StepsSection */}
      {user ? <Learn /> : <StepsSection />}
      
      {/* Courses Section */}
      <CoursesSection 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={ courseCategories?.data}
        filteredCourses={(data?.data)?.courses}
      />

      {/* Industry Experts Section or What to Learn Next */}
      {user ? <LearnNext /> : <IndustryExpert />}

      {/* Topics Recommended Section - only show when logged in */}
      {user && <TopicsRecommended />}

      {/* Become an Instructor Section - only show when not logged in */}
      {!user && <BecomeIns />}

      <Footer/>

    
    </main>
  );
}