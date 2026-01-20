'use client'

import React from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

interface Topic {
  id: number
  name: string
}

const topics: Topic[] = [
  { id: 1, name: 'Unity' },
  { id: 2, name: 'Business Analysis' },
  { id: 3, name: 'Game Development Fundamentals' },
  { id: 4, name: 'C# (programming language)' },
  { id: 5, name: 'Business Intelligence (BI)' },
  { id: 6, name: 'Unreal Engine' },
  { id: 7, name: 'Business Analytics' },
  { id: 8, name: 'Unreal Engine Blueprints' },
  { id: 9, name: '3D Game Development' },
  { id: 10, name: 'Data Analysis' },
]

export default function TopicsRecommended() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: false })

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
             Recommended For You
          </h2>
        </div>

        {/* Topics Grid */}
        <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {topics.map((topic) => (
            <div
              key={topic.id}
              className="bg-white border border-gray-300 rounded-lg px-4 py-4 hover:border-gray-400 hover:shadow-md transition-all duration-200 cursor-pointer min-h-[80px] flex items-center justify-center"
            >
              <h3 className="text-gray-900 font-medium text-sm md:text-base text-center leading-tight">
                {topic.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

