'use client'
import { useGetCoursesQuery } from '@/features/course/courseApi';
import CourseCard from '../ui/CourseCard';
import { CourseType } from '@/types/CourseType';


const CourseSection = () => {
   
  

    const {data:courseData, isLoading} = useGetCoursesQuery();
    console.log(courseData,'courseData');

    return (
        <div className=" grid grid-cols-3 gap-5 justify-center   ">


            {
             

                courseData?.data?.map((course: CourseType, index: number) => (
                    <CourseCard key={index} index={index} course={course} />
                ))
            }


        </div>
    );
};

export default CourseSection;