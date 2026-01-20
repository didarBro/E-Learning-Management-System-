"use client";

import { useCart } from '@/context/CartContext'
import { toast } from 'sonner'



export default function CourseOfferCard({ course }: any) {
  const { addToCart } = useCart()

  if (!course) return null;

  const handleBuyNow = () => {
    addToCart(course)
    toast.success('Course added to cart!')
  }

  // Calculate discount %
  const discountPercent = course.discountedPrice
    ? Math.round(((course.price - course.discountedPrice) / course.price) * 100)
    : 0;

    console.log(course.thumbnailUrl,"course in offer card");

  return (
    <div className="max-w-md  mx-auto max-h-fit my-10 bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200">
      {/* Course Preview */}
      <div className="relative">
        <img
          src={ course?.thumbnailUrl?? "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop"}
          alt={course.title}
          className="w-full min-w-40 h-48 object-cover"
        />
        <div className="bg-black opacity-40 absolute w-full h-full top-0 "></div>
        {/* <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/80 rounded-full p-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="w-10 h-10 text-teal-700"
              viewBox="0 0 16 16"
            >
              <path d="M6.79 5.093a.5.5 0 0 1 .5-.866l4.5 2.598a.5.5 0 0 1 0 .866l-4.5 2.598a.5.5 0 0 1-.5-.866L10.527 8 6.79 5.093z" />
              <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H2z" />
            </svg>
          </div>
        </div> */}
      </div>

      {/* Course Info */}
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl flex items-center gap-3 font-bold text-gray-900">
            ${Math.round(course.discountedPrice ?? course.price)}
             <div className="text-gray-400 text-xl line-through">
                ${Math.round(course.price)}
              </div>
          </div>
          {discountPercent > 0 && (
            <>
             
              <div className="text-red-500 font-semibold bg-red-100 text-sm px-2 py-1 rounded-md">
                {discountPercent}% off
              </div>
            </>
          )}
        </div>

        <p className="text-gray-600 mt-2">Limited time offer!</p>

        {/* Buttons */}
        <div className="mt-4 flex flex-col gap-3">
          <button
            onClick={handleBuyNow}
            className="bg-teal-800 hover:bg-teal-900 text-white py-3 rounded-lg font-semibold transition-all"
          >
            Buy Now
          </button>
          <button className="border-2 border-teal-800 text-teal-800 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-all">
            Add to Wishlist
          </button>
        </div>

        {/* Benefits / Features */}
        <ul className="mt-6 space-y-2 text-gray-700 text-sm">
          {course?.tags?.map((tag: any, index: number) => (
            <li key={index} className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                strokeWidth={2}
                stroke="currentColor"
                viewBox="0 0 24 24"
                className="w-4 h-4 text-teal-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {tag.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
