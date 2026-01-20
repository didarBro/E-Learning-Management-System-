'use client'

import React from 'react'
import Image from 'next/image'
import { Star, BookOpen, Users } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

interface CourseRecommendation {
  id: number
  courseTitle1: string
  courseTitle2: string
  rating: number
  reviews: number
  lectures: number
  students: number
  price: number
  thumbnail: string
}

const recommendations: CourseRecommendation[] = [
  {
    id: 1,
    courseTitle1: 'Complete Web Development Course - Web Development',
    courseTitle2: 'Complete Node.js Backend Development',
    rating: 5,
    reviews: 8756,
    lectures: 187,
    students: 88,
    price: 88,
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    courseTitle1: 'Complete Web Development Course - Web Development',
    courseTitle2: 'Complete Node.js Backend Development',
    rating: 5,
    reviews: 8756,
    lectures: 187,
    students: 88,
    price: 88,
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    courseTitle1: 'Complete Web Development Course - Web Development',
    courseTitle2: 'Complete Node.js Backend Development',
    rating: 5,
    reviews: 8756,
    lectures: 187,
    students: 88,
    price: 88,
    thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop'
  }
]

const RecommendationCard: React.FC<{ recommendation: CourseRecommendation }> = ({ recommendation }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-md relative overflow-hidden hover:shadow-lg transition-shadow">
      {/* Thumbnail Section */}
      <div className="relative w-full h-48 bg-white">
        <Image
          src={recommendation.thumbnail}
          alt={recommendation.courseTitle1}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Price Tag - Green Starburst */}
        <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full font-bold text-sm transform rotate-12">
          ${recommendation.price}
        </div>
      </div>

      {/* Course Info Section */}
      <div className="p-4">
        {/* Course Titles */}
        <h3 className="text-gray-900 font-semibold text-sm mb-1">
          {recommendation.courseTitle1}
        </h3>
        <h4 className="text-gray-900 font-semibold text-sm mb-3">
          {recommendation.courseTitle2}
        </h4>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className="text-yellow-400 fill-yellow-400"
            />
          ))}
          <span className="text-gray-600 text-xs ml-1">
            ({recommendation.reviews.toLocaleString()} Reviews)
          </span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-gray-600 text-xs">
          <div className="flex items-center gap-1">
            <BookOpen size={14} />
            <span>{recommendation.lectures} lectures</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} />
            <span>{recommendation.students} Students</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LearnNext() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: false })

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className={`mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            What to Learn Next
          </h2>
          <p className="text-gray-600 text-lg">
            Discover courses recommended for you
          </p>
        </div>

        {/* Recommendation Cards Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {recommendations.map((recommendation) => (
            <RecommendationCard key={recommendation.id} recommendation={recommendation} />
          ))}
        </div>
      </div>
    </section>
  )
}

