// 'use client'

// import Image from 'next/image'
// import { Check, ArrowUp } from 'lucide-react'
// import { useState } from 'react'
// import { RiCheckboxCircleLine, RiCheckboxCircleFill } from 'react-icons/ri'
// import Link from 'next/link'

// export default function HeroSection() {
//   const [checkedItems, setCheckedItems] = useState({
//     freeCourse: false,
//     discountCourse: false,
//     onDemand: false
//   })

//   const toggleCheckbox = (key: keyof typeof checkedItems) => {
//     setCheckedItems(prev => ({
//       ...prev,
//       [key]: !prev[key]
//     }))
//   }
//   return (
//     <section 
//       id="home" 
//       className="relative overflow-hidden min-h-screen  flex items-center"
//       style={{
//         backgroundImage: 'url(/heroimg.png)',
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat'
//       }}
//     >
//       {/* Hero Content */}
//       <div className="relative z-10 px-4 sm:px-6 md:px-8 pb-4 sm:pb-6 md:pb-8 lg:pb-12 max-w-7xl mx-auto w-full">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16 items-center">
//           {/* Left Content */}
//           <div className="space-y-4 sm:space-y-5 md:space-y-6 text-center md:text-left md:-mt-40">
//             {/* Small Label */}
            

//             {/* Main Headline */}
//             <h1 className="text-gray-900 text-3xl sm:text-4xl md:text-5xl lg:text-xl xl:text-7xl font-bold leading-tight">
//               Your <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">Learning</span>
//               <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent"> Journey</span>{' '}
//               Starts Here.
//             </h1>

//             {/* Subtitle */}
//             <p className="text-gray-700 text-sm sm:text-base md:text-lg max-w-lg mx-auto md:mx-0">
//               Experience the future of payments: fast, secure, and tailored for the next generation&apos;s convenience and trust.
//             </p>

//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
//               <Link href="/register?type=instructor" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-4xl sm:rounded-4xl transition-colors duration-200 text-sm sm:text-base whitespace-nowrap">
//                 Join us as Instructor
//               </Link>
//               <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-4xl sm:rounded-4xl transition-colors duration-200 text-sm sm:text-base whitespace-nowrap">
//                 Join as Institute
//               </button>
//             </div>

//             {/* Checkboxes */}
//             <div className="flex flex-wrap justify-center md:justify-start gap-4 sm:gap-6 pt-2">
//               <label 
//                 className="flex items-center gap-2 cursor-pointer group"
//                 onClick={() => toggleCheckbox('freeCourse')}
//               >
//                 {checkedItems.freeCourse ? (
//                   <RiCheckboxCircleFill className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 transition-all duration-200" />
//                 ) : (
//                   <RiCheckboxCircleLine className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 transition-all duration-200 group-hover:text-blue-700" />
//                 )}
//                 <span className="text-gray-700 text-sm sm:text-base font-medium group-hover:text-gray-900">Free Course</span>
//               </label>
//               <label 
//                 className="flex items-center gap-2 cursor-pointer group"
//                 onClick={() => toggleCheckbox('discountCourse')}
//               >
//                 {checkedItems.discountCourse ? (
//                   <RiCheckboxCircleFill className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 transition-all duration-200" />
//                 ) : (
//                   <RiCheckboxCircleLine className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 transition-all duration-200 group-hover:text-blue-700" />
//                 )}
//                 <span className="text-gray-700 text-sm sm:text-base font-medium group-hover:text-gray-900">Discount Course</span>
//               </label>
//               <label 
//                 className="flex items-center gap-2 cursor-pointer group"
//                 onClick={() => toggleCheckbox('onDemand')}
//               >
//                 {checkedItems.onDemand ? (
//                   <RiCheckboxCircleFill className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 transition-all duration-200" />
//                 ) : (
//                   <RiCheckboxCircleLine className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 transition-all duration-200 group-hover:text-blue-700" />
//                 )}
//                 <span className="text-gray-700 text-sm sm:text-base font-medium group-hover:text-gray-900">On Demand</span>
//               </label>
//             </div>
//           </div>

//           {/* Right Content - Image Section */}
//           <div className="relative flex items-center -mt-10 justify-center h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px]">
//             {/* Floating Card - Top Right: Active Users */}
//             <div className="absolute top-4 sm:top-8 md:top-12 right-0 sm:right-4 md:right-8 z-20 bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl animate-pulse">
//               <div className="flex items-center gap-2 sm:gap-3">
//                 <div className="flex -space-x-2">
//                   <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-400 border-2 border-white"></div>
//                   <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-green-400 border-2 border-white"></div>
//                   <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-purple-400 border-2 border-white"></div>
//                 </div>
//                 <span className="text-gray-900 text-xs sm:text-sm font-semibold whitespace-nowrap">120K+ Active users</span>
//               </div>
//             </div>

//             {/* Floating Card - Middle Right: Green Checkmark */}
//             <div className="absolute top-1/2 right-2 sm:right-4 md:right-8 z-20 bg-green-500 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg sm:rounded-xl flex items-center justify-center shadow-xl animate-bounce">
//               <Check className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
//             </div>

//             {/* Floating Card - Bottom Right: Web Design Class */}
//             <div className="absolute bottom-16 sm:bottom-20 md:bottom-24 right-0 sm:right-4 md:right-8 z-20 bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl max-w-[180px] sm:max-w-[220px]">
//               <div className="flex items-center gap-2 sm:gap-3 mb-2">
//                 <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-300 border-2 border-gray-200"></div>
//                 <div>
//                   <p className="text-gray-900 text-xs sm:text-sm font-semibold">Web Design Class</p>
//                   <p className="text-gray-600 text-xs">Active users</p>
//                 </div>
//               </div>
//               <button className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs sm:text-sm font-semibold py-2 rounded-lg transition-colors">
//                 Join Now
//               </button>
//             </div>

//             {/* Floating Card - Bottom Left: Total Live Classes */}
//             <div className="absolute bottom-8 sm:bottom-12 md:bottom-16 left-0 sm:left-4 md:left-8 z-20 bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl max-w-[180px] sm:max-w-[220px]">
//               <p className="text-gray-900 text-xs sm:text-sm font-medium mb-1">Total Live Classes</p>
//               <p className="text-blue-600 text-xl sm:text-2xl md:text-3xl font-bold mb-1">5000+</p>
//               <p className="text-gray-600 text-xs mb-1">20th Nov, 2025</p>
//               <div className="flex items-center gap-1">
//                 <span className="text-green-600 text-xs sm:text-sm font-semibold">89%</span>
//                 <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
//               </div>
//             </div>

//             {/* Decorative Elements */}
//             <div className="absolute top-8 sm:top-12 md:top-16 left-4 sm:left-8 md:left-12 z-20 text-orange-500 text-2xl sm:text-3xl md:text-4xl animate-bounce">
//               ⭐
//             </div>

//             <div className="absolute top-1/3 left-2 sm:left-4 md:left-8 z-20 text-green-500 text-xl sm:text-2xl md:text-3xl">
//               ◆
//             </div>

//             <div className="absolute bottom-1/3 right-1/4 z-20 text-green-500 text-lg sm:text-xl md:text-2xl">
//               ◆
//             </div>

//             {/* Main Image Container */}
//             <div className="relative z-10 w-full max-w-[250px] sm:max-w-[300px] md:max-w-[400px] lg:max-w-[500px] mx-auto">
//               <div className="relative aspect-4/5 w-full">
//                 <Image
//                   src="/ChatGPT Image Nov 11, 2025, 11_50_41 AM.png"
//                   alt="Woman with laptop - Online learning"
//                   fill
//                   className="object-cover rounded-xl sm:rounded-2xl md:rounded-3xl"
//                   priority
//                   sizes="(max-width: 640px) 250px, (max-width: 768px) 300px, (max-width: 1024px) 400px, 500px"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }


"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="z-0 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        
        {/* Left Content Area */}
        <div className="bg-amber-50 flex flex-col justify-center px-6 sm:px-8 lg:px-12 py-16 lg:py-24 relative overflow-hidden">
          
          {/* Decorative swirls */}
          <div className="absolute top-20 right-10 w-32 h-32 opacity-20">
            <svg viewBox="0 0 100 100" className="w-full h-full text-orange-300">
              <path
                d="M20,50 Q30,20 50,30 T80,50 T50,70 T20,50"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div className="relative z-10">
            
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="text-teal-700">Build Your Skills on the </span>
              <span className="bg-orange-500 text-white px-2 py-1 rounded">Best</span>
              <span className="text-teal-700"> Platform</span>
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-lg mb-8 max-w-lg">
              Find Unlimited Courses That Match Your Niche to Hasten the Process of Developing Your Skills
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
              <button className="px-8 py-3 bg-teal-700 text-white rounded-md font-semibold hover:bg-teal-800 transition-colors">
                Get Started
              </button>
              <button className="flex items-center space-x-3 group">
                <div className="w-12 h-12 rounded-full border-2 border-orange-500 flex items-center justify-center group-hover:bg-orange-50 transition-colors">
                  <svg
                    className="w-6 h-6 text-orange-500 ml-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Video Play</span>
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-purple-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-pink-400 border-2 border-white"></div>
              </div>
              <span className="text-gray-700 font-medium">10.00+ Active Student</span>
            </div>
          </div>
        </div>

        {/* Right Image Area */}
        <div className="bg-teal-800 flex items-center justify-center px-6 sm:px-8 lg:px-12 py-16 lg:py-24 relative overflow-hidden">
          
          {/* Background Shapes */}
          <div className="absolute top-10 left-10 w-64 h-64 bg-orange-200 opacity-30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-white opacity-10 rounded-full"></div>

          {/* Decorative lines */}
          <div className="absolute top-1/4 right-1/4 w-32 h-32 opacity-20">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="1" />
              <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>

          {/* Floating Image Card */}
          <motion.div
            className="relative z-10"
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-64 h-80 sm:w-80 sm:h-96 bg-gradient-to-br from-yellow-300 via-pink-200 to-blue-200 rounded-2xl shadow-2xl relative overflow-hidden">
              <Image
                src="/amisabit.png"
                alt="Hero"
                fill
                priority
                className="object-cover rounded-2xl"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
