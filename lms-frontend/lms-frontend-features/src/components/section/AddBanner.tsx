'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

interface CourseSlide {
  id: number
  title: string
  subtitle: string
  description: string
  image: string
  price: number
  rating: number
  students: number
}

const slides: CourseSlide[] = [
  {
    id: 1,
    title: 'Complete Web Development Bootcamp',
    subtitle: 'Master HTML, CSS, JavaScript & React',
    description: 'Learn modern web development from scratch and build real-world projects',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop',
    price: 99,
    rating: 4.8,
    students: 12500
  },
  {
    id: 2,
    title: 'Advanced Python & Data Science',
    subtitle: 'Machine Learning & AI Fundamentals',
    description: 'Dive deep into data science, machine learning, and artificial intelligence',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop',
    price: 129,
    rating: 4.9,
    students: 8900
  },
  {
    id: 3,
    title: 'Full Stack Development Mastery',
    subtitle: 'Node.js, Express, MongoDB & More',
    description: 'Build complete full-stack applications with modern technologies',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop',
    price: 149,
    rating: 4.7,
    students: 15200
  },
  {
    id: 4,
    title: 'UI/UX Design Complete Course',
    subtitle: 'Figma, Adobe XD & Design Principles',
    description: 'Master user interface and user experience design from concept to prototype',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=600&fit=crop',
    price: 89,
    rating: 4.8,
    students: 11200
  }
]

export default function AddBanner() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: false })
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="relative pt-28 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
       

        {/* Carousel Container */}
        <div className={`relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Slides */}
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="min-w-full relative"
              >
                <div className="relative h-[400px] md:h-[500px]">
                  {/* Background Image */}
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    sizes="100vw"
                    priority={slide.id === 1}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>

                  {/* Content */}
                  <div className="relative z-10 h-full flex items-center px-8 md:px-16">
                    <div className="max-w-2xl text-white">
                      <div className="mb-4">
                        <span className="inline-block bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
                          New Course
                        </span>
                      </div>
                      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
                        {slide.title}
                      </h2>
                      <p className="text-xl md:text-2xl text-gray-200 mb-4">
                        {slide.subtitle}
                      </p>
                      <p className="text-gray-300 text-base md:text-lg mb-6">
                        {slide.description}
                      </p>
                      
                      {/* Course Stats */}
                      <div className="flex items-center gap-6 mb-6">
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-400 text-lg font-bold">{slide.rating}</span>
                          <span className="text-gray-300">⭐</span>
                        </div>
                        <div className="text-gray-300">
                          {slide.students.toLocaleString()} Students
                        </div>
                        <div className="text-green-400 font-bold text-xl">
                          ${slide.price}
                        </div>
                      </div>

                      {/* CTA Button */}
                     
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? 'bg-white w-8'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

