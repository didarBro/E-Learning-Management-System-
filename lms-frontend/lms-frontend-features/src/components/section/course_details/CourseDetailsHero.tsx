import CourseOfferCard from '@/components/ui/CourseOfferCard';
import { BookOpen, Clock, Star, User } from 'lucide-react';
import React from 'react';

const CourseDetailsHero:React.FC<{ course: any }> = ({ course }) => {
  if (!course) return null; // safety check

  console.log(course,"course in hero");
  return (
    <div className="w-full pt-10 bg-[#111827] min-h-screen text-white flex justify-center">
      <div className="flex container gap-8">
        <div className="bg-gray-900 text-white p-6 rounded-lg mt-20 mx-auto">
          {/* Category */}
          <span className="bg-[#1a5653] text-white text-lg px-5 py-1 rounded-full">
            {course?.category?.name}
          </span>

          {/* Title */}
          <h2 className="text-3xl font-bold mt-4">{course?.title}</h2>

          {/* Subtitle / Description */}
          <p className="text-gray-300   max-w-2xl mt-2">{course?.description}</p>

          {/* Ratings, Students, Hours, Lectures */}
          <div className="flex items-center gap-4 mt-4 text-sm text-gray-300">
            {/* Rating */}
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400" />
              <span>{course?.rating ?? 0}</span>
              <span>({course?.totalRatings ?? 0} ratings)</span>
            </div>

            {/* Students */}
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>{course?.students ?? 0} students</span>
            </div>

            {/* Hours */}
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{course?.totalDuration ?? '0'} hours</span>
            </div>

            {/* Lectures */}
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              <span>{course?.lectures ?? 0} lectures</span>
            </div>
          </div>

          {/* Instructor */}
          <div className="flex items-center gap-3 mt-4">
            <img
              src={course?.instructor?.profile ?? 'https://randomuser.me/api/portraits/lego/1.jpg'}
              alt="Instructor"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="font-semibold">
                Created by {course?.instructor?.firstName} {course?.instructor?.lastName}
              </p>
              <p className="text-gray-400 text-sm">Senior Full Stack Developer</p>
            </div>
          </div>

          {/* Last updated, language, level */}
          <div className="flex items-center gap-4 text-gray-400 text-sm mt-3">
            <span>Last updated {new Date(course?.updatedAt).toLocaleDateString()}</span>
            <span>{course?.language}</span>
            <span>{course?.level}</span>
          </div>
        </div>

        {/* Right-side offer card */}
        <CourseOfferCard course={course} />
      </div>
    </div>
  );
};

export default CourseDetailsHero;
