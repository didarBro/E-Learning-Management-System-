import React from "react";
import { Star, BookOpen, Users } from "lucide-react";
import Link from "next/link";

const CourseCard: React.FC<{course:any,index:number}> = ({ course,index }) => {

  console.log(course,"course");

  return (
   <Link key={index} href={`/course/${course?.slug}`}>
  <div className="max-w-sm bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">

    {/* Image Section */}
    <div className="relative">
      <img
        src={course?.thumbnailUrl??'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop'}
        alt="Course Thumbnail"
        className="w-full h-56 rounded-b-2xl object-cover"
      />

      {/* 💰 Price Badge */}
      <div className="absolute -bottom-6 right-4">
        <div className="relative w-16 h-16">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
          >
            <polygon
              points="50,5 53,35 65,10 60,38 77,18 70,42 87,30 78,50 92,45 82,58 95,60 85,68 92,80 80,78 82,92 68,85 65,95 58,82 50,95 42,82 35,95 32,85 18,92 20,78 8,80 15,68 5,60 18,58 8,50 22,45 13,30 30,42 23,18 40,38 35,10 47,35"
              fill="#bdf0b1"
              stroke="none"
            />
          </svg>

          <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-base drop-shadow-md">
            ${Math.round(course?.discountedPrice ?? course?.price)}
          </span>
        </div>
      </div>
    </div>

    {/* Content Section */}
    <div className="p-4 space-y-3">
      <div className="text-sm text-gray-600">
        <span className="font-semibold text-gray-800">
          {course?.title} -
        </span>{" "}
        {course?.category?.name}
      </div>

      <h2 className="text-base font-semibold text-gray-900 leading-snug">
        {course?.description?.slice(0, 60)}...
      </h2>

      {/* ⭐ Rating (fake for now – as rating not available in API) */}
      <div className="flex items-center text-yellow-500 text-sm space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} fill="currentColor" />
        ))}
        <span className="text-gray-600 ml-1">(0 Reviews)</span>
      </div>

      {/* 📚 Lessons & 👥 Students */}
      <div className="flex items-center justify-between text-gray-600 text-sm pt-2">
        <div className="flex items-center gap-2">
          <BookOpen size={16} />
          <span>{course?.lectures ?? 0} lectures</span>
        </div>

        <div className="flex items-center gap-2">
          <Users size={16} />
          <span>{course?.students ?? 0} Students</span>
        </div>
      </div>
    </div>
  </div>
</Link>

  );
};

export default CourseCard;
