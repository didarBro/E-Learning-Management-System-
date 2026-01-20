'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingCart, ArrowRight, Star, Clock, BookOpen } from 'lucide-react'

interface WishlistItem {
  id: number
  title: string
  instructor: string
  image: string
  price: number
  originalPrice?: number
  rating: number
  ratingsCount: number
  duration: number // in hours
  lectures: number
  badge?: string
}

export default function MyWishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([
    {
      id: 1,
      title: 'The Ultimate Guide to Creating an RPG Game in Unity 6',
      instructor: 'Unity Alex Dev',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
      price: 59.99,
      originalPrice: 199.99,
      rating: 4.8,
      ratingsCount: 3298,
      duration: 60.5,
      lectures: 203,
      badge: 'Highest Rated',
    },
    {
      id: 2,
      title: 'Microsoft Excel - The Complete Excel Data Analysis Course',
      instructor: 'Click Learning',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
      price: 19.99,
      originalPrice: 99.99,
      rating: 4.2,
      ratingsCount: 430,
      duration: 3,
      lectures: 28,
    },
    {
      id: 3,
      title: 'Complete C# Unity 3D Game Development in Unity 6',
      instructor: 'Rick Davidson, GameDev.tv Team',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
      price: 89.99,
      originalPrice: 199.99,
      rating: 4.7,
      ratingsCount: 12500,
      duration: 45.5,
      lectures: 180,
    },
    {
      id: 4,
      title: 'Interview & Resume Mastery: From Resume to Job Offer',
      instructor: 'Vipesh Singla, MBA, Certified SAFe Agile Coach',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
      price: 49.99,
      originalPrice: 99.99,
      rating: 4.5,
      ratingsCount: 8500,
      duration: 12.5,
      lectures: 95,
    },
    {
      id: 5,
      title: 'Business Analyst Certificate',
      instructor: 'Vipesh Singla, MBA, Certified SAFe Agile Coach',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80',
      price: 79.99,
      originalPrice: 149.99,
      rating: 4.8,
      ratingsCount: 15200,
      duration: 35.5,
      lectures: 142,
    },
    {
      id: 6,
      title: 'Advanced React Patterns and Best Practices',
      instructor: 'John Doe, Senior Frontend Developer',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
      price: 94.99,
      originalPrice: 179.99,
      rating: 4.9,
      ratingsCount: 21000,
      duration: 28.5,
      lectures: 115,
    },
  ])

  const removeItem = (id: number) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id))
  }

  const moveToCart = (item: WishlistItem) => {
    // This would typically add the item to cart via API
    // For now, we'll just show a message or navigate
    console.log('Moving to cart:', item)
    // You can implement actual cart functionality here
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 flex flex-col">
          {/* Header Section */}
          <div className="text-white pt-20 w-full bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-8">
              <div className="space-y-3">
                <h1 className="text-4xl text-black font-bold">My Wishlist</h1>
                <div className="border-b border-gray-300 pt-4"></div>
              </div>
            </div>
          </div>

          {/* Empty Wishlist State */}
          <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
            <div className="flex flex-col items-center justify-center text-center py-16">
              <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                <Heart className="w-12 h-12 text-gray-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
              <p className="text-gray-600 mb-8 max-w-md">
                Start building your wishlist! When you find a course you love, add it to your wishlist to save it for later.
              </p>
              <Link
                href="/"
                className="px-8 py-3 text-white rounded-md font-medium transition-colors hover:opacity-90 inline-flex items-center gap-2"
                style={{ backgroundColor: '#164E4B' }}
              >
                Browse Courses
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="flex-1 flex flex-col">
        {/* Header Section */}
        <div className="text-white pt-20 w-full ">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-8">
            <div className="space-y-3">
              <h1 className="text-4xl text-black font-bold">My Wishlist </h1>
              <div className="border-b border-gray-900 pt-4 w-50"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
            >
              {/* Course Image */}
              <div className="relative w-full h-48">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={192}
                  className="w-full h-full object-cover"
                  unoptimized
                />
                {/* Heart Icon - Top Right */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-colors group"
                  aria-label="Remove from wishlist"
                >
                  <Heart className="w-5 h-5 text-gray-700 group-hover:text-red-600 fill-red-600" />
                </button>
              </div>

              {/* Course Content */}
              <div className="p-4 flex flex-col flex-1">
                {/* Instructor */}
                <p className="text-sm text-gray-600 mb-2">{item.instructor}</p>

                {/* Title */}
                <h3 className="text-base font-semibold text-gray-900 mb-3 line-clamp-2 min-h-12">
                  {item.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-gray-900">{item.rating}</span>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(item.rating)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-600">
                    ({item.ratingsCount.toLocaleString()})
                  </span>
                </div>

                {/* Duration and Lectures */}
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{item.duration} total hours</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    <span>{item.lectures} lectures</span>
                  </div>
                </div>

                {/* Price and Badge */}
                <div className="mt-auto pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {item.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ${item.originalPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-xl font-bold text-gray-900">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Badge */}
                  {item.badge && (
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 text-xs font-semibold rounded-md bg-orange-100 text-orange-700">
                        {item.badge}
                      </span>
                    </div>
                  )}

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => moveToCart(item)}
                    className="w-full py-2.5 px-4 text-white rounded-md font-medium transition-colors hover:opacity-90 flex items-center justify-center gap-2"
                    style={{ backgroundColor: '#164E4B' }}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Shopping Link */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium transition-colors"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            Continue Shopping
          </Link>
        </div>
        </div>
      </div>
    </div>
  )
}

