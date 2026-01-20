import React from 'react';
import { BookOpen, Award, Users, Star, Clock, Globe } from 'lucide-react';

interface InstructorData {
  name: string;
  title: string;
  avatar: string;
  bio: string;
  rating?: number;
  students?: number;
}

interface CourseSummaryData {
  chapterTitle: string;
  instructor: InstructorData;
  chapterSummary: string;
  totalDuration?: string;
  totalLessons?: number;
  level?: string;
  language?: string;
  rating?: number;
  students?: number;
  learningOutcomes?: string[];
}

interface CourseSummaryProps {
  data?: CourseSummaryData;
}

const CourseSummary: React.FC<CourseSummaryProps> = ({ data }) => {
  const defaultData: CourseSummaryData = {
    chapterTitle: "React JS - Component Fundamentals",
    instructor: {
      name: "John Doe",
      title: "Senior React Developer & Instructor",
      avatar: "https://ui-avatars.com/api/?name=John+Doe&size=100&background=3b82f6&color=fff",
      bio: "With over 10 years of industry experience, I've helped thousands of students transition into successful web development careers.",
      rating: 4.8,
      students: 125000
    },
    chapterSummary: "In this comprehensive React JS chapter, you'll dive deep into the core concepts of React components and their lifecycle. We'll explore how to build reusable components, manage state effectively, and understand the component hierarchy.",
    totalDuration: "5 hours",
    totalLessons: 24,
    level: "Intermediate",
    language: "English",
    rating: 4.9,
    students: 85420,
    learningOutcomes: [
      "Understand the fundamentals of React components and JSX syntax",
      "Create functional and class-based components effectively",
      "Master props and state management in React applications",
      "Implement event handling and conditional rendering",
      "Work with React lifecycle methods and hooks",
      "Build reusable and maintainable component architectures",
      "Apply component composition and best practices",
      "Optimize component performance and prevent re-renders"
    ]
  };

  const courseData = data || defaultData;

  return (
    <div className="py-8 px-4 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Instructor */}
        <div className="flex-shrink-0 flex flex-col items-center lg:items-start">
          <img 
            src={courseData.instructor.avatar} 
            alt={courseData.instructor.name}
            className="w-24 h-24 rounded-xl"
          />
          <div className="mt-4 text-center lg:text-left">
            <h3 className="text-lg font-bold">{courseData.instructor.name}</h3>
            <p className="text-sm text-gray-600">{courseData.instructor.title}</p>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <Users size={14} />
              <span>{courseData.instructor.students?.toLocaleString()} students</span>
            </div>
          </div>
        </div>

        {/* Course Info */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2">{courseData.chapterTitle}</h1>
          <p className="text-gray-600 text-sm mb-4">{courseData.instructor.bio}</p>

          {/* Stats */}
          <div className="flex flex-wrap gap-3 text-gray-700 text-sm mb-4">
            {courseData.totalDuration && (
              <div className="flex items-center gap-1">
                <Clock size={16} /> {courseData.totalDuration}
              </div>
            )}
            {courseData.totalLessons && (
              <div className="flex items-center gap-1">
                <BookOpen size={16} /> {courseData.totalLessons} Lessons
              </div>
            )}
            {courseData.level && (
              <div className="flex items-center gap-1">
                <Award size={16} /> {courseData.level}
              </div>
            )}
            {courseData.language && (
              <div className="flex items-center gap-1">
                <Globe size={16} /> {courseData.language}
              </div>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 text-sm mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < Math.floor(courseData.rating!) ? "text-yellow-400" : "text-gray-300"}
                  fill={i < Math.floor(courseData.rating!) ? "currentColor" : "none"}
                />
              ))}
            </div>
            <span className="font-semibold">{courseData.rating}</span>
            <span className="text-gray-500">rating</span>
          </div>
        </div>
      </div>

      {/* Chapter Summary */}
      <div className="mt-6">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-2">
          <BookOpen size={20} /> Chapter Summary
        </h2>
        <p className="text-gray-700 text-sm leading-relaxed">{courseData.chapterSummary}</p>
      </div>

      {/* Learning Outcomes */}
      {courseData.learningOutcomes && courseData.learningOutcomes.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-3">
            <Award size={20} /> What You&apos;ll Learn
          </h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700 text-sm">
            {courseData.learningOutcomes.map((outcome, index) => (
              <li key={index}>{outcome}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CourseSummary;
