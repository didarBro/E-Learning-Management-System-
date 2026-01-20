'use client'

import { useMemo } from 'react'
import Image from 'next/image'
import { X, ShoppingCart, Star, BookOpen, Clock } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'

export default function StudentShopPage() {
  const { cartItems, removeFromCart } = useCart()

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0)
  }, [cartItems])

  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + tax

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">SHOPPING CART</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Course List */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((course) => (
              <div key={course.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Course Image */}
                  <div className="relative w-full sm:w-32 h-40 sm:h-32 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                    {course.thumbnail ? (
                      <Image
                        src={course.thumbnail}
                        alt={course.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 128px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-teal-400 to-teal-600">
                        <BookOpen className="w-12 h-12 text-white opacity-50" />
                      </div>
                    )}
                  </div>

                  {/* Course Details */}
                  <div className="flex-1 flex flex-col sm:flex-row sm:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 uppercase">
                        {course.title}
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-4">
                        {course.originalPrice && course.originalPrice > (course.price || 0) ? (
                          <div className="flex items-center gap-2">
                            <span className="text-gray-400 line-through text-sm">
                              ${course.originalPrice.toFixed(2)}
                            </span>
                            <span className="text-gray-900 font-semibold text-lg">
                              ${(course.price || 0).toFixed(2)}
                            </span>
                          </div>
                        ) : (
                          <span className="text-gray-900 font-semibold text-lg">
                            ${(course.price || 0).toFixed(2)}
                          </span>
                        )}
                      </div>

                      {/* Course Options */}
                      <div className="flex flex-wrap gap-4 mb-4">
                        {/* Category */}
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500 uppercase">Category</span>
                          <select className="border border-gray-300 rounded px-3 py-1 text-sm text-gray-900 bg-white">
                            <option>{course.category}</option>
                          </select>
                        </div>

                        {/* Level */}
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500 uppercase">Level</span>
                          <select className="border border-gray-300 rounded px-3 py-1 text-sm text-gray-900 bg-white">
                            <option>{course.level || 'All Levels'}</option>
                          </select>
                        </div>

                        {/* Duration */}
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-gray-500" />
                          <span className="text-sm text-gray-600">{course.duration || 'N/A'}</span>
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={`${
                                i < Math.floor(course.rating || 4.5)
                                  ? 'text-yellow-400 fill-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">
                          ({course.totalRatings || 0} reviews)
                        </span>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(String(course.id))}
                      className="self-start sm:self-center text-gray-400 hover:text-gray-900 transition-colors"
                      aria-label="Remove course"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {cartItems.length === 0 && (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">Your cart is empty</p>
              </div>
            )}
          </div>

          {/* Right Panel - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">ORDER SUMMARY</h2>
              
              {/* Itemized List */}
              <div className="space-y-3 mb-6">
                {cartItems.map((course) => (
                  <div key={course.id} className="flex justify-between text-sm">
                    <span className="text-gray-700 font-medium">{course.title}</span>
                    <span className="text-gray-900 font-semibold">
                      ${((course.price || 0) * course.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-gray-300 my-4"></div>

              {/* Sales Tax */}
              <div className="flex justify-between mb-4">
                <span className="text-sm text-gray-600 uppercase">Sales Tax</span>
                <span className="text-sm text-gray-600">Included</span>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-300 my-4"></div>

              {/* Total */}
              <div className="flex justify-between mb-6">
                <span className="text-lg font-bold text-gray-900 uppercase">Total</span>
                <span className="text-lg font-bold text-gray-900">${total.toFixed(2)}</span>
              </div>

              {/* Checkout Button */}
              <Link 
                href="/checkout/newcheck"
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-4 rounded-lg transition-colors uppercase flex items-center justify-center"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
