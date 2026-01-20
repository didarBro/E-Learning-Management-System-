'use client'

import { useState, useMemo } from 'react'
import { useCart } from '@/context/CartContext'
import { Lock, Monitor, Database, Laptop } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/section/Navbar'

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart()
  const router = useRouter()
  
  const [selectedCountry, setSelectedCountry] = useState('Bangladesh')
  const [paymentMethod, setPaymentMethod] = useState<'cards' | 'paypal'>('cards')
  const [cardNumber, setCardNumber] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvc, setCvc] = useState('')
  const [nameOnCard, setNameOnCard] = useState('')
  const [saveCard, setSaveCard] = useState(true)

  // Calculate totals
  const originalTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.originalPrice || item.price || 0) * item.quantity, 0)
  }, [cartItems])

  const discountedTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0)
  }, [cartItems])

  const discountAmount = originalTotal - discountedTotal
  const discountPercentage = originalTotal > 0 ? Math.round((discountAmount / originalTotal) * 100) : 0

  const handlePay = () => {
    // Handle payment logic here
    console.log('Processing payment...')
    
    // Clear the cart after successful payment
    clearCart()
    
    // Navigate to payment success page
    router.push('/paydone/paycheck')
  }

  // Get course icon based on category
  const getCourseIcon = (category: string) => {
    if (category.toLowerCase().includes('data') || category.toLowerCase().includes('sql')) {
      return <Database className="w-5 h-5" />
    } else if (category.toLowerCase().includes('web') || category.toLowerCase().includes('react')) {
      return <Monitor className="w-5 h-5" />
    }
    return <Laptop className="w-5 h-5" />
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <Link 
            href="/shop/studetnshop"
            className="text-violet-600 hover:text-violet-700 font-medium"
          >
            Return to cart
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Checkout Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Billing Address Section */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Billing address</h2>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                  <option>Bangladesh</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>India</option>
                </select>
              </div>

              <p className="text-sm text-gray-600 mt-4">
                We are required by law to collect applicable transaction taxes for purchases made in certain tax jurisdictions.
              </p>
            </div>

            {/* Payment Method Section */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Payment method</h2>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Lock className="w-4 h-4" />
                  <span>Secure and encrypted</span>
                </div>
              </div>

              {/* Cards Option */}
              <div className="mb-6">
                <label className="flex items-start gap-4 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cards'}
                    onChange={() => setPaymentMethod('cards')}
                    className="mt-1 w-5 h-5 text-violet-600 focus:ring-violet-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="font-medium text-gray-900">Cards</span>
                      <div className="flex items-center gap-2">
                        <img src="https://www.udemy.com/staticx/udemy/images/v9/visa.svg" alt="Visa" className="h-6" />
                        <img src="https://www.udemy.com/staticx/udemy/images/v9/mastercard.svg" alt="Mastercard" className="h-6" />
                        <img src="https://www.udemy.com/staticx/udemy/images/v9/amex.svg" alt="American Express" className="h-6" />
                        <img src="https://www.udemy.com/staticx/udemy/images/v9/discover.svg" alt="Discover" className="h-6" />
                        <img src="https://www.udemy.com/staticx/udemy/images/v9/jcb.svg" alt="JCB" className="h-6" />
                      </div>
                    </div>

                    {paymentMethod === 'cards' && (
                      <div className="space-y-4 pl-9">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <label className="text-sm font-medium text-gray-700">Card number</label>
                            <button
                              type="button"
                              className="text-sm text-violet-600 hover:text-violet-700 font-medium"
                            >
                              Autofill link
                            </button>
                          </div>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="1234 5678 9012 3456"
                            className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Expiry date
                            </label>
                            <input
                              type="text"
                              value={expiryDate}
                              onChange={(e) => setExpiryDate(e.target.value)}
                              placeholder="MM/YY"
                              className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              CVC
                            </label>
                            <input
                              type="text"
                              value={cvc}
                              onChange={(e) => setCvc(e.target.value)}
                              placeholder="CVC"
                              className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Name on card
                          </label>
                          <input
                            type="text"
                            value={nameOnCard}
                            onChange={(e) => setNameOnCard(e.target.value)}
                            placeholder="Name on card"
                            className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-500"
                          />
                        </div>

                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={saveCard}
                            onChange={(e) => setSaveCard(e.target.checked)}
                            className="w-4 h-4 text-violet-600 focus:ring-violet-500 rounded"
                          />
                          <span className="text-sm text-gray-700">
                            Securely save this card for my later purchase
                          </span>
                        </label>
                      </div>
                    )}
                  </div>
                </label>
              </div>

              {/* PayPal Option */}
              <div>
                <label className="flex items-center gap-4 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'paypal'}
                    onChange={() => setPaymentMethod('paypal')}
                    className="w-5 h-5 text-violet-600 focus:ring-violet-500"
                  />
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-gray-900">PayPal</span>
                    <img src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_mark_111x69.jpg" alt="PayPal" className="h-8" />
                  </div>
                </label>
              </div>
            </div>

            {/* Order Details Section */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Order details ({cartItems.length} {cartItems.length === 1 ? 'course' : 'courses'})
              </h2>
              
              <div className="space-y-4">
                {cartItems.map((course) => (
                  <div key={course.cartItemId} className="flex items-start gap-4 pb-4 border-b border-gray-200 last:border-b-0">
                    <div className="w-10 h-10 rounded bg-violet-100 flex items-center justify-center text-violet-600 shrink-0">
                      {getCourseIcon(course.category)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 mb-1 line-clamp-1">
                        {course.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        {course.originalPrice && course.originalPrice > (course.price || 0) ? (
                          <>
                            <span className="text-gray-400 line-through text-sm">
                              ${course.originalPrice.toFixed(2)}
                            </span>
                            <span className="text-gray-900 font-semibold">
                              ${(course.price || 0).toFixed(2)}
                            </span>
                          </>
                        ) : (
                          <span className="text-gray-900 font-semibold">
                            ${(course.price || 0).toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order summary</h2>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Original Price:</span>
                  <span className="text-gray-900">${originalTotal.toFixed(2)}</span>
                </div>
                
                {discountAmount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      Discounts ({discountPercentage}% Off):
                    </span>
                    <span className="text-green-600 font-semibold">
                      -${discountAmount.toFixed(2)}
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-300 pt-4 mb-4">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900">
                    Total ({cartItems.length} {cartItems.length === 1 ? 'course' : 'courses'}):
                  </span>
                  <span className="text-xl font-bold text-gray-900">
                    ${discountedTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-600 mb-6">
                By completing your purchase, you agree to these{' '}
                <Link href="/terms" className="text-violet-600 hover:underline">
                  Terms of Use
                </Link>
                .
              </p>

              <button
                onClick={handlePay}
                className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-4 rounded-lg transition-colors flex items-center justify-center gap-2 mb-6"
              >
                <Lock className="w-5 h-5" />
                Pay ${discountedTotal.toFixed(2)}
              </button>

              {/* 30-Day Money-Back Guarantee */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-gray-900 mb-2">30-Day Money-Back Guarantee</h3>
                <p className="text-sm text-gray-600">
                  Not satisfied? Get a full refund within 30 days. Simple and straightforward!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

