'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, ShoppingCart, ArrowRight } from 'lucide-react'

interface CartItem {
  id: number
  title: string
  instructor: string
  image: string
  price: number
  originalPrice?: number
  rating: number
  students: number
}

export default function MyCartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      title: 'Complete C# Unity 3D Game Development in Unity 6',
      instructor: 'Rick Davidson, GameDev.tv Team',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
      price: 89.99,
      originalPrice: 199.99,
      rating: 4.7,
      students: 12500,
    },
    {
      id: 2,
      title: 'Interview & Resume Mastery: From Resume to Job Offer',
      instructor: 'Vipesh Singla, MBA, Certified SAFe Agile Coach',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
      price: 49.99,
      originalPrice: 99.99,
      rating: 4.5,
      students: 8500,
    },
    {
      id: 3,
      title: 'Business Analyst Certificate',
      instructor: 'Vipesh Singla, MBA, Certified SAFe Agile Coach',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80',
      price: 79.99,
      originalPrice: 149.99,
      rating: 4.8,
      students: 15200,
    },
  ])

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0)
  const totalSavings = cartItems.reduce((sum, item) => sum + (item.originalPrice || 0) - item.price, 0)
  const total = subtotal

  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 flex flex-col">
          {/* Header Section */}
          <div className="text-white pt-20 w-full bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-8">
              <div className="space-y-3">
                <h1 className="text-4xl text-black font-bold">Shopping Cart</h1>
                <div className="border-b border-gray-300 pt-4"></div>
              </div>
            </div>
          </div>

          {/* Empty Cart State */}
          <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
            <div className="flex flex-col items-center justify-center text-center py-16">
              <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                <ShoppingCart className="w-12 h-12 text-gray-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
              <p className="text-gray-600 mb-8 max-w-md">
                Keep shopping to find a course! When you add a course, it will appear here.
              </p>
              <Link
                href="/"
                className="px-8 py-3 text-white rounded-md font-medium transition-colors hover:opacity-90 inline-flex items-center gap-2"
                style={{ backgroundColor: '#164E4B' }}
              >
                Continue Shopping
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
              <h1 className="text-4xl text-black font-bold">My Cart</h1>
              <p className="text-gray-600">{cartItems.length} {cartItems.length === 1 ? 'course' : 'courses'} in your cart</p>
              <div className="border-b border-gray-900 pt-4 w-40"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Course Image */}
                  <div className="relative w-full sm:w-48 h-48 sm:h-auto shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={300}
                      height={200}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>

                  {/* Course Details */}
                  <div className="flex-1 p-4 sm:p-6 flex flex-col">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">{item.instructor}</p>

                      {/* Rating and Students */}
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center gap-1">
                          <span className="font-semibold text-yellow-600">{item.rating}</span>
                          <span className="text-yellow-500">★</span>
                        </div>
                        <span>({item.students.toLocaleString()} students)</span>
                      </div>

                      {/* Price */}
                      <div className="flex items-center gap-3 mb-4">
                        {item.originalPrice && (
                          <span className="text-lg text-gray-400 line-through">
                            ${item.originalPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-2xl font-bold text-gray-900">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="self-start flex items-center gap-2 text-red-600 hover:text-red-700 font-medium text-sm transition-colors mt-4"
                    >
                      <Trash2 className="w-4 h-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal:</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                {totalSavings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>You saved:</span>
                    <span className="font-semibold">${totalSavings.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-gray-300 pt-3 mt-3">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                className="w-full py-3 px-6 text-white rounded-md font-semibold transition-colors hover:opacity-90 mb-4"
                style={{ backgroundColor: '#164E4B' }}
              >
                Checkout
              </button>

              {/* Security Note */}
              <p className="text-xs text-gray-600 text-center">
                🔒 Secure checkout. 30-day money-back guarantee.
              </p>

              {/* Promo Code */}
              <div className="mt-6 pt-6 border-t border-gray-300">
                <p className="text-sm font-medium text-gray-900 mb-2">Have a promo code?</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                  <button
                    className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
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

