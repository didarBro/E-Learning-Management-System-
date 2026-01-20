'use client'

import React, { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Users, Search, TrendingUp, ChevronDown, ChevronRight, ChevronLeft, Heart } from 'lucide-react'
import Footer from '@/components/section/Footer'

interface Instructor {
  id: number
  name: string
  title: string
  profileImage: string
  courses: number
  students: number
  rating: number
  category: string
  bio: string
  experience: string
}

const instructorsData: Instructor[] = [
  {
    id: 1,
    name: 'Emilee Logan',
    title: 'Master of Education Degree',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    courses: 12,
    students: 45000,
    rating: 4.9,
    category: 'Web Development',
    bio: 'Expert in modern web technologies with 10+ years of experience',
    experience: '10+ Years'
  },
  {
    id: 2,
    name: 'Donald Logan',
    title: 'Senior Full Stack Developer',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop',
    courses: 15,
    students: 68000,
    rating: 4.8,
    category: 'Full Stack',
    bio: 'Passionate educator teaching React, Node.js, and cloud technologies',
    experience: '12+ Years'
  },
  {
    id: 3,
    name: 'Oliver Porter',
    title: 'Data Science Specialist',
    profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop',
    courses: 9,
    students: 32000,
    rating: 4.7,
    category: 'Data Science',
    bio: 'Machine Learning expert with industry-leading research background',
    experience: '8+ Years'
  },
  {
    id: 4,
    name: 'Nahla Jones',
    title: 'UI/UX Design Expert',
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop',
    courses: 11,
    students: 55000,
    rating: 4.9,
    category: 'Design',
    bio: 'Award-winning designer teaching modern UI/UX principles',
    experience: '9+ Years'
  },
  {
    id: 5,
    name: 'Sarah Johnson',
    title: 'Mobile App Developer',
    profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop',
    courses: 8,
    students: 28000,
    rating: 4.6,
    category: 'Mobile Development',
    bio: 'iOS and Android expert with published apps in the App Store',
    experience: '7+ Years'
  },
  {
    id: 6,
    name: 'Michael Chen',
    title: 'DevOps Engineer',
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop',
    courses: 10,
    students: 38000,
    rating: 4.8,
    category: 'DevOps',
    bio: 'Cloud infrastructure specialist with AWS and Azure certifications',
    experience: '11+ Years'
  },
  {
    id: 7,
    name: 'Emily Rodriguez',
    title: 'Cybersecurity Expert',
    profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop',
    courses: 7,
    students: 25000,
    rating: 4.7,
    category: 'Security',
    bio: 'Certified ethical hacker teaching security best practices',
    experience: '8+ Years'
  },
  {
    id: 8,
    name: 'David Kim',
    title: 'Python & AI Specialist',
    profileImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=600&fit=crop',
    courses: 14,
    students: 72000,
    rating: 4.9,
    category: 'Python',
    bio: 'AI researcher and educator specializing in Python and TensorFlow',
    experience: '13+ Years'
  }
]

const categories = ['All', 'Entrepreneurship', 'Education', 'Arts / Creatives', 'Media / Production', 'Law', 'Recreational', 'Information Technology', 'Web Development', 'Data Science', 'Design', 'Mobile Development']

const InstructorCard: React.FC<{ instructor: Instructor }> = ({ instructor }) => {
  const [imageError, setImageError] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const placeholderUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(instructor.name)}&background=164e4b&color=ffffff&size=400&bold=true`

  // Truncate bio to show first part
  const truncatedBio = instructor.bio.length > 50 
    ? instructor.bio.substring(0, 50) + '...' 
    : instructor.bio

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group aspect-[3/4]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={imageError ? placeholderUrl : instructor.profileImage}
          alt={instructor.name}
          fill
          className="object-cover"
          onError={() => setImageError(true)}
          unoptimized={imageError}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Gradient Overlay at Bottom for Text Readability */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/60 via-black/40 to-transparent"></div>

      {/* Heart Icon - Top Right */}
      <button
        onClick={() => setIsLiked(!isLiked)}
        className="absolute top-4 right-4 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        aria-label="Like instructor"
      >
        <Heart 
          className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} 
        />
      </button>

      {/* Content Overlay - Single Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 pb-5 z-10">
        {/* Name with Flag */}
        <div className="flex items-center gap-2 mb-1.5">
          <Link 
            href={`/Overview/MyOverview/${instructor.id}`}
            className="text-lg font-bold text-white hover:text-green-500 transition-colors cursor-pointer"
          >
            {instructor.name}
          </Link>
          {/* Flag Icon */}
          <span className="text-base">🇨🇦</span>
        </div>

        {/* Title */}
        <p className="text-sm text-white/90 mb-2 font-medium">
          {instructor.title}
        </p>

        {/* Description */}
        <p className="text-xs text-white/80 line-clamp-2 mb-3 leading-relaxed">
          {truncatedBio}
        </p>

        {/* Group Icon with Count - Bottom Left */}
        <div className="flex items-center gap-1.5 text-white mt-auto">
          <Users className="w-4 h-4" />
          <span className="text-sm font-medium">{instructor.students.toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}

export default function OurInstructorPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const filterScrollRef = React.useRef<HTMLDivElement>(null)

  // Filter instructors based on search and category
  const filteredInstructors = useMemo(() => {
    return instructorsData.filter(instructor => {
      const matchesSearch = 
        instructor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        instructor.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        instructor.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        instructor.bio.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory = selectedCategory === 'All' || instructor.category === selectedCategory
      
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section 
        className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 md:py-32"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&h=1080&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto w-full text-center">
          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Meet Our Expert Instructors
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto">
            Learn from industry professionals with years of real-world experience and passion for teaching
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
            <input
              type="text"
              placeholder="Search instructors by name or expertise..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-6 pr-14 py-4 md:py-5 bg-white rounded-full text-gray-900 text-base md:text-lg focus:ring-4 focus:ring-white/50 focus:outline-none shadow-xl transition-all"
            />
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white/50" style={{
        backgroundImage: 'radial-gradient(circle, #e5e7eb 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0'
      }}>
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 inline-flex items-center gap-2">
              Expert Instructors
              <span className="text-lg font-normal text-gray-600">({filteredInstructors.length})</span>
              <span className="w-2 h-2 bg-orange-500 rounded-full ml-1"></span>
            </h2>
          </div>

          {/* Horizontal Scrollable Filter Buttons */}
          <div className="relative">
            <div 
              ref={filterScrollRef}
              className="flex gap-3 overflow-x-auto pb-2 scroll-smooth px-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-full border-2 bg-white text-gray-900 font-medium text-sm whitespace-nowrap transition-all duration-200 hover:border-gray-400 ${
                    selectedCategory === category
                      ? 'border-gray-400 shadow-sm'
                      : 'border-gray-200'
                  }`}
                >
                  {/* Active Indicator Dot */}
                  {selectedCategory === category && (
                    <span className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                  <span>{category}</span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>
              ))}
            </div>

            {/* Left Scroll Indicator Button */}
            <button
              onClick={() => {
                if (filterScrollRef.current) {
                  filterScrollRef.current.scrollBy({ left: -200, behavior: 'smooth' })
                }
              }}
              className="absolute left-0 top-0 bottom-2 w-10 h-10 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors z-10"
              aria-label="Scroll filters left"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

            {/* Right Scroll Indicator Button */}
            <button
              onClick={() => {
                if (filterScrollRef.current) {
                  filterScrollRef.current.scrollBy({ left: 200, behavior: 'smooth' })
                }
              }}
              className="absolute right-0 top-0 bottom-2 w-10 h-10 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors z-10"
              aria-label="Scroll filters right"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </section>

      {/* Instructors Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Results Count */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal-600" />
              <span className="text-gray-700 font-medium">
                {filteredInstructors.length} {filteredInstructors.length === 1 ? 'Instructor' : 'Instructors'} Found
              </span>
            </div>
            {(searchQuery || selectedCategory !== 'All') && (
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('All')
                }}
                className="text-teal-600 hover:text-teal-700 font-medium text-sm"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Instructors Grid */}
          {filteredInstructors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {filteredInstructors.map((instructor) => (
                <InstructorCard key={instructor.id} instructor={instructor} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No instructors found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    
    </div>
  )
}

