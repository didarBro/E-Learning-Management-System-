'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Clock, Flame, Info, MoreVertical } from 'lucide-react'

export default function UserLearningPage() {

  const courses = [
    {
      id: 1,
      title: 'Complete C# Unity 3D Game Development in Unity 6',
      instructors: 'Rick Davidson, GameDev.tv Team, Stephen Hubbard',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
      badge: 'C#',
      progress: 65, // Percentage completed
      completedLessons: 13,
      totalLessons: 20,
    },
    {
      id: 2,
      title: 'Interview & Resume Mastery: From Resume to Job Offer',
      instructors: 'Vipesh Singla, MBA, Certified SAFe Agile Coach, Tony...',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
      progress: 30, // Percentage completed
      completedLessons: 6,
      totalLessons: 20,
    },
    {
      id: 3,
      title: 'Business Analyst Certificate',
      instructors: 'Vipesh Singla, MBA, Certified SAFe Agile Coach, Agile...',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80',
      progress: 0, // Percentage completed
      completedLessons: 0,
      totalLessons: 15,
    },
  ]

  return (
    <div className="flex min-h-screen  bg-gray-50">
      {/* <Sidebar />   */}
      <div className="flex-1  flex flex-col">
        {/* Header Section */}
        <div className="text-white pt-20 w-full ">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-8">
            <div className="space-y-3">
              <h1 className="text-4xl text-black font-bold">My Courses</h1>
              <div className="border-b border-gray-900 pt-4 w-50"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 w-full">
          {/* Start a weekly streak Card */}
          <div className="bg-gray-100 rounded-lg p-6 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Start a weekly streak</h2>
                <p className="text-gray-700">Watch 5 minutes of video per day to reach your goals.</p>
              </div>

              <div className="flex items-center gap-6">
                {/* Streak Info */}
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                    <Flame className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">0 weeks</div>
                    <div className="text-xs text-gray-600">Current streak</div>
                  </div>
                </div>

                {/* Progress Circle */}
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16">
                    <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="4"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="4"
                        strokeDasharray={`${(1 / 30) * 175.9} 175.9`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-green-500 border-2 border-white"></div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-orange-600">• 0/30 course min</span>
                      <div className="relative group">
                        <Info className="w-4 h-4 text-gray-500 cursor-help" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-green-600">• 1/1 visit</span>
                    </div>
                    <div className="text-xs text-gray-600">Nov 16 - 22</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule learning time Card */}
          <div className="bg-gray-100 rounded-lg p-6 mb-8">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="shrink-0">
                <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-gray-600" />
                </div>
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Schedule learning time</h2>
                <p className="text-gray-700 mb-4">
                  Learning a little each day adds up. Research shows that students who make learning a habit are more likely to reach their goals. Set time aside to learn and get reminders using your learning scheduler.
                </p>

                <div className="flex flex-wrap gap-3">
                  <button className="px-6 py-2 bg-[#164E4B] text-white border-2  rounded-md font-medium ">
                    Get started
                  </button>
                  <button className="px-6 py-2 text-gray-700 hover:text-gray-900 font-medium">
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Course Cards Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col">
                {/* Course Image */}
                <div className="relative">
                  <Image
                    src={course.image}
                    alt={course.title}
                    width={800}
                    height={192}
                    className="w-full h-48 object-cover"
                    unoptimized
                  />
                  {course.badge && (
                    <div className="absolute bottom-2 left-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                      <span>{course.badge}</span>
                      <span>++</span>
                    </div>
                  )}
                  <button className="absolute top-2 right-2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors">
                    <MoreVertical className="w-4 h-4 text-gray-700" />
                  </button>
                </div>

                {/* Course Content */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-2 min-h-12">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-1 min-h-5">
                    {course.instructors}
                  </p>

                  {/* Progress Bar */}
                  <div className="mb-4 mt-auto">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-gray-700 whitespace-nowrap">
                        {course.progress || 0}% Complete
                      </span>
                      <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                        {course.completedLessons || 0}/{course.totalLessons || 0} lessons
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-[#164E4B] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress || 0}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-auto">
                    <button
                      className="w-full cursor-pointer py-2 px-4 text-white rounded-md font-medium transition-colors mt-auto hover:opacity-90"
                      style={{ backgroundColor: '#164E4B' }}
                    >
                      <Link href={`/MyLearning/userlearning/${course.title.replace(/\s+/g, '-').toLowerCase()}`}
                      >

                      START COURSE
                      </Link>
                    </button>
                    {/* <button
                      className="w-full  cursor-pointer bg-[#164E4B]/80  py-2 px-4 text-white rounded-md font-medium transition-colors mt-auto hover:opacity-90"
                      
                    >
                       COURSE OUTLINE
                    </button> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

