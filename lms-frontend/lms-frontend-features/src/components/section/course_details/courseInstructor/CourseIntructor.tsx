import React from 'react';
import InstructorCard from './componants/InstructorCard';
import InstructorAbout from './componants/InstructorAbout';
import AchievementsCard from './componants/Achievements';


export type Instructor = {
    firstName: string;
    lastName: string;
    title: string;
    profile?: string;
    instructorProfile:{
        averageRating: number;
        headline: string;
        ratingCount: number; 
        totalCoursesCreated: number;
        totalStudents:number;  
        
    };
    skills: object[];
  
};

interface instroctorProps{
    instroctorData:Instructor;
}

const CourseInstructor= ({instroctorData}:instroctorProps) => {
console.log("Instructor Data1:", instroctorData);
    // const handleFollowToggle = (name: string) => {
    //     console.log(`Toggling follow status for ${name}`);
    //     setInstructor(prev => ({
    //         ...prev,
    //         isFollowing: !prev.isFollowing,
    //     }));
    // };

    return (
        <div className="  my-10 w-full space-y-5  ">
            <InstructorCard

                instructor={instroctorData}
                // onFollowToggle={handleFollowToggle}
            />
            <InstructorAbout title={'About the Instructor'} description={`${instroctorData.firstName+' '+instroctorData.lastName} is a passionate educator and seasoned software developer with over a decade of experience in building scalable web applications. She currently works as a Senior Full Stack Developer at Google, where she leads a team responsible for developing cutting-edge React applications used by millions of users worldwide.Sarah's journey in tech began during her Computer Science studies at Stanford University. After graduation, she worked at several startups before joining major tech companies like Facebook and Google. Her expertise spans across the entire web development stack, with a particular focus on React, TypeScript, and modern JavaScript frameworks.As an instructor, Sarah has taught over 125,000 students through her online courses and workshops. She believes in hands-on learning and ensures that every student builds real-world projects that they can showcase in their portfolios. Her teaching style is known for being clear, practical, and engaging.`}/>

            <AchievementsCard/>
        </div>
    );
};

export default CourseInstructor;