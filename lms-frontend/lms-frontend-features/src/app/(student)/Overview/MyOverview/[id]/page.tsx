'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { GraduationCap, Award, Calendar, Users, Star, Clock, BookOpen, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react'
import Footer from '@/components/section/Footer'

interface Course {
  id: number
  title: string
  description: string
  students: number
  duration: string
  level: string
  rating: number
  thumbnail: string
}

interface Degree {
  title: string
  institution: string
  year: string
  field: string
}

interface InstructorData {
  id: number
  name: string
  title: string
  profileImage: string
  bio: string
  experience: string
  totalStudents: number
  totalCourses: number
  rating: number
  degrees: Degree[]
  courses: Course[]
}

// Mock data for instructors
const instructorsData: { [key: string]: InstructorData } = {
  '1': {
    id: 1,
    name: 'Emilee Logan',
    title: 'Master of Education Degree',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    bio: 'Expert in modern web technologies with 10+ years of experience teaching students worldwide. Passionate about creating engaging learning experiences.',
    experience: '10+ Years',
    totalStudents: 45000,
    totalCourses: 12,
    rating: 4.9,
    degrees: [
      {
        title: 'Master of Education',
        institution: 'Harvard University',
        year: '2013',
        field: 'Educational Technology'
      },
      {
        title: 'Bachelor of Science',
        institution: 'MIT',
        year: '2010',
        field: 'Computer Science'
      },
      {
        title: 'Ph.D. in Instructional Design',
        institution: 'Stanford University',
        year: '2016',
        field: 'Learning Sciences'
      }
    ],
    courses: [
      {
        id: 1,
        title: 'Complete Web Development Bootcamp',
        description: 'Learn HTML, CSS, JavaScript, React, Node.js and build real-world projects from scratch.',
        students: 12500,
        duration: '40 hours',
        level: 'Beginner',
        rating: 4.9,
        thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop'
      },
      {
        id: 2,
        title: 'Advanced React & Redux',
        description: 'Master React hooks, context API, Redux toolkit, and build scalable applications.',
        students: 8900,
        duration: '30 hours',
        level: 'Advanced',
        rating: 4.8,
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop'
      },
      {
        id: 3,
        title: 'Modern JavaScript ES6+',
        description: 'Deep dive into ES6+ features, async/await, promises, and modern JavaScript patterns.',
        students: 10200,
        duration: '25 hours',
        level: 'Intermediate',
        rating: 4.9,
        thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&h=600&fit=crop'
      },
      {
        id: 4,
        title: 'Full Stack Next.js Development',
        description: 'Build production-ready applications with Next.js 14, TypeScript, and modern tools.',
        students: 9800,
        duration: '35 hours',
        level: 'Advanced',
        rating: 4.9,
        thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop'
      },
      {
        id: 5,
        title: 'UI/UX Design for Developers',
        description: 'Learn design principles, Figma, and create beautiful user interfaces that users love.',
        students: 7600,
        duration: '20 hours',
        level: 'Beginner',
        rating: 4.7,
        thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop'
      }
    ]
  },
  '2': {
    id: 2,
    name: 'Donald Logan',
    title: 'Senior Full Stack Developer',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop',
    bio: 'Passionate educator teaching React, Node.js, and cloud technologies. Former tech lead at major tech companies.',
    experience: '12+ Years',
    totalStudents: 68000,
    totalCourses: 15,
    rating: 4.8,
    degrees: [
      {
        title: 'Master of Computer Science',
        institution: 'Carnegie Mellon University',
        year: '2011',
        field: 'Software Engineering'
      },
      {
        title: 'Bachelor of Engineering',
        institution: 'UC Berkeley',
        year: '2008',
        field: 'Computer Engineering'
      }
    ],
    courses: [
      {
        id: 6,
        title: 'Node.js Backend Development',
        description: 'Build scalable backend APIs with Node.js, Express, MongoDB, and authentication.',
        students: 15200,
        duration: '45 hours',
        level: 'Intermediate',
        rating: 4.8,
        thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop'
      },
      {
        id: 7,
        title: 'Cloud Architecture with AWS',
        description: 'Master AWS services, serverless architecture, and cloud deployment strategies.',
        students: 13800,
        duration: '50 hours',
        level: 'Advanced',
        rating: 4.9,
        thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop'
      },
      {
        id: 8,
        title: 'Docker & Kubernetes Mastery',
        description: 'Learn containerization, orchestration, and deploy applications at scale.',
        students: 11500,
        duration: '38 hours',
        level: 'Advanced',
        rating: 4.8,
        thumbnail: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&h=600&fit=crop'
      },
      {
        id: 9,
        title: 'GraphQL Complete Guide',
        description: 'Build modern APIs with GraphQL, Apollo Server, and integrate with React.',
        students: 9200,
        duration: '28 hours',
        level: 'Intermediate',
        rating: 4.7,
        thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=600&fit=crop'
      },
      {
        id: 10,
        title: 'Microservices Architecture',
        description: 'Design and implement microservices with modern patterns and best practices.',
        students: 8900,
        duration: '42 hours',
        level: 'Advanced',
        rating: 4.8,
        thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'
      }
    ]
  }
}

// Add default data for other instructors
for (let i = 3; i <= 8; i++) {
  instructorsData[i.toString()] = {
    id: i,
    name: `Instructor ${i}`,
    title: 'Expert Educator',
    profileImage: `https://images.unsplash.com/photo-${1500000000000 + i}?w=400&h=600&fit=crop`,
    bio: 'Experienced professional with passion for teaching and helping students achieve their goals.',
    experience: `${5 + i}+ Years`,
    totalStudents: 20000 + (i * 5000),
    totalCourses: 8 + i,
    rating: 4.5 + (i % 5) * 0.1,
    degrees: [
      {
        title: 'Master Degree',
        institution: 'Top University',
        year: '2015',
        field: 'Computer Science'
      },
      {
        title: 'Bachelor Degree',
        institution: 'State University',
        year: '2012',
        field: 'Information Technology'
      }
    ],
    courses: [
      {
        id: i * 10 + 1,
        title: 'Course Title 1',
        description: 'Comprehensive course covering important topics and practical skills.',
        students: 5000 + i * 100,
        duration: '30 hours',
        level: 'Intermediate',
        rating: 4.7,
        thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop'
      },
      {
        id: i * 10 + 2,
        title: 'Course Title 2',
        description: 'Advanced techniques and real-world project implementations.',
        students: 4500 + i * 100,
        duration: '25 hours',
        level: 'Advanced',
        rating: 4.8,
        thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop'
      },
      {
        id: i * 10 + 3,
        title: 'Course Title 3',
        description: 'Beginner-friendly introduction to essential concepts.',
        students: 6000 + i * 100,
        duration: '20 hours',
        level: 'Beginner',
        rating: 4.6,
        thumbnail: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&h=600&fit=crop'
      },
      {
        id: i * 10 + 4,
        title: 'Course Title 4',
        description: 'Practical projects and hands-on learning experience.',
        students: 5500 + i * 100,
        duration: '35 hours',
        level: 'Intermediate',
        rating: 4.7,
        thumbnail: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&h=600&fit=crop'
      },
      {
        id: i * 10 + 5,
        title: 'Course Title 5',
        description: 'Master advanced concepts with expert guidance.',
        students: 4800 + i * 100,
        duration: '40 hours',
        level: 'Advanced',
        rating: 4.9,
        thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop'
      }
    ]
  }
}

const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
      {/* Course Thumbnail */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageError ? 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop' : course.thumbnail}
          alt={course.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          onError={() => setImageError(true)}
          unoptimized={imageError}
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-semibold text-gray-800">{course.level}</span>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-teal-600 transition-colors">
          {course.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {course.description}
        </p>

        {/* Course Stats */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{course.students.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{course.rating}</span>
          </div>
        </div>

        {/* Enroll Button */}
        <button className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-xl transition-colors">
          View Course
        </button>
      </div>
    </div>
  )
}

export default function InstructorOverviewPage() {
  const params = useParams()
  const instructorId = params.id as string
  const instructor = instructorsData[instructorId]

  const [currentSlide, setCurrentSlide] = useState(0)
  const [imageError, setImageError] = useState(false)

  if (!instructor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Instructor Not Found</h1>
          <Link href="/instructor/ourinstructor" className="text-teal-600 hover:underline">
            Back to Instructors
          </Link>
        </div>
      </div>
    )
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % instructor.courses.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + instructor.courses.length) % instructor.courses.length)
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-teal-50 to-gray-50">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link 
          href="/instructor/ourinstructor"
          className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Instructors
        </Link>
      </div>

      {/* Instructor Profile Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            
            {/* Left Section - Degrees */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
                  {instructor.name}
                </h1>
                <p className="text-xl text-teal-600 font-medium mb-4">
                  {instructor.title}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {instructor.bio}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-md text-center">
                  <div className="text-3xl font-bold text-teal-600 mb-1">
                    {instructor.totalStudents.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Students</div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-md text-center">
                  <div className="text-3xl font-bold text-teal-600 mb-1">
                    {instructor.totalCourses}
                  </div>
                  <div className="text-sm text-gray-600">Courses</div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-md text-center">
                  <div className="text-3xl font-bold text-teal-600 mb-1">
                    {instructor.rating}
                  </div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
              </div>

              {/* Education/Degrees */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-teal-100 rounded-xl">
                    <GraduationCap className="w-6 h-6 text-teal-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Education & Degrees</h2>
                </div>

                <div className="space-y-4">
                  {instructor.degrees.map((degree, index) => (
                    <div 
                      key={index}
                      className="flex gap-4 p-4 bg-gradient-to-r from-teal-50 to-transparent rounded-xl border-l-4 border-teal-500 hover:shadow-md transition-shadow"
                    >
                      <div className="flex-shrink-0">
                        <div className="p-2 bg-white rounded-lg shadow-sm">
                          <Award className="w-6 h-6 text-teal-600" />
                        </div>
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-bold text-gray-900 text-lg mb-1">
                          {degree.title}
                        </h3>
                        <p className="text-teal-600 font-medium mb-1">
                          {degree.institution}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {degree.year}
                          </span>
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            {degree.field}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="bg-gradient-to-r from-teal-600 to-teal-500 rounded-2xl p-6 shadow-lg text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-teal-100 mb-2">Teaching Experience</p>
                    <p className="text-3xl font-bold">{instructor.experience}</p>
                  </div>
                  <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm">
                    <Award className="w-10 h-10" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Profile Picture */}
            <div className="space-y-6">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={imageError ? `https://ui-avatars.com/api/?name=${encodeURIComponent(instructor.name)}&background=14b8a6&color=ffffff&size=800&bold=true` : instructor.profileImage}
                  alt={instructor.name}
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                  unoptimized={imageError}
                  priority
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Carousel Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Courses by {instructor.name.split(' ')[0]}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore the comprehensive courses designed to help you master new skills and advance your career
            </p>
          </div>

          {/* Carousel */}
          <div className="relative">
            {/* Cards Container */}
            <div className="overflow-hidden">
              <div 
                className="flex gap-6 transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${currentSlide * (320 + 24)}px)`
                }}
              >
                {instructor.courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white hover:bg-gray-50 text-gray-800 p-4 rounded-full shadow-xl hover:shadow-2xl transition-all z-10 group"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white hover:bg-gray-50 text-gray-800 p-4 rounded-full shadow-xl hover:shadow-2xl transition-all z-10 group"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>

            {/* Slide Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {instructor.courses.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    currentSlide === index 
                      ? 'bg-teal-600 w-8' 
                      : 'bg-gray-300 w-2 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

