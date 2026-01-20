'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Play, HelpCircle } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

interface LearningItem {
  id: number
  type: 'lecture' | 'quiz'
  thumbnail?: string
  courseTitle: string
  itemTitle: string
  subtitle?: string
  duration?: string
  questions?: string
  certificateType?: string
  assessmentPart?: string
  progress?: number // Percentage completed
  completedLessons?: number
  totalLessons?: number
}

const learningItems: LearningItem[] = [
  {
    id: 1,
    type: 'lecture',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
    courseTitle: 'Complete C# Unity 3D Game Development in Unity 6',
    itemTitle: '1. Welcome To The Course',
    duration: 'Lecture • 1m',
    progress: 75,
    completedLessons: 15,
    totalLessons: 20
  },
  {
    id: 2,
    type: 'lecture',
    thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
    courseTitle: 'Interview & Resume Mastery: From Resume to Job Offer',
    itemTitle: '1.1 - Course Introduction',
    duration: 'Lecture • 4m',
    progress: 45,
    completedLessons: 9,
    totalLessons: 20
  },
  {
    id: 3,
    type: 'quiz',
    courseTitle: 'Business Analyst Certificate',
    itemTitle: '1. Business Analyst',
    subtitle: 'Certification Assessment Part I',
    questions: 'Quiz • 35 questions',
    progress: 100,
    completedLessons: 15,
    totalLessons: 15
  }
]

const LearningCard: React.FC<{ item: LearningItem }> = ({ item }) => {
  // Generate slug from course title
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const courseSlug = generateSlug(item.courseTitle)

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
      {/* Image */}
      <div className="w-full relative h-48">
        {item.type === 'lecture' ? (
          <>
            <Image
              src={item.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop'}
              alt={item.courseTitle}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Play Button Overlay */}
            <Link href={`/MyLearning/userlearning/${courseSlug}`}>
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-gray-800 ml-1" fill="currentColor" />
                </div>
              </div>
            </Link>
          </>
        ) : (
          <div className="w-full h-full bg-linear-to-br from-pink-500 to-red-500 flex items-center justify-center">
            <div className="w-20 h-20 bg-red-700 rounded-full flex items-center justify-center">
              <HelpCircle className="w-12 h-12 text-white" />
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title Section */}
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2 line-clamp-1">
            {item.courseTitle}
          </p>
          <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2 min-h-12">
            {item.itemTitle}
            {item.subtitle && (
            <p className="text-sm font-bold text-gray-900 mt-2">
              {item.subtitle}
            </p>
          )}
          </h3>
          
        </div>

        {/* Progress Bar */}
        {item.progress !== undefined && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-gray-700 whitespace-nowrap">
                {item.progress}% Complete
              </span>
              {item.completedLessons !== undefined && item.totalLessons !== undefined && (
                <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                  {item.completedLessons}/{item.totalLessons} lessons
                </span>
              )}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-[#164E4B] h-2 rounded-full transition-all duration-300"
                style={{ width: `${item.progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Duration/Questions */}
        <div className="mt-auto">
          <p className="text-sm text-gray-500">
            {item.duration || item.questions}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Learn() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: false })

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-12 px-4 sm:px-6 lg:px-8 bg-white mt-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`flex items-center justify-between mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Continue Learnings 
          </h2>
          <Link 
            href="/MyLearning/userlearning"
            className="text-purple-600 hover:text-purple-700 underline font-medium text-sm md:text-base"
          >
            <button className="bg-green-800 text-white px-4 py-2 rounded-2xl hover:bg-green-900">View All</button>
          </Link>
        </div>

        {/* Learning Cards Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {learningItems.map((item) => (
            <LearningCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

