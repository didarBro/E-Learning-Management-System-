// 'use client';

// import React, { useState } from 'react';
// import Image from 'next/image';
// import { Star, BookOpen, Users } from 'lucide-react';
// import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// interface Instructor {
//   id: number;
//   name: string;
//   title: string;
//   profileImage: string;
//   courses: number;
//   students: number;
// }

// const instructors: Instructor[] = [
//   {
//     id: 1,
//     name: 'Emilee Logan',
//     title: 'Master of Education Degree',
//     profileImage: '/instructor1.jpg',
//     courses: 8,
//     students: 30,
//   },
//   {
//     id: 2,
//     name: 'Donald Logan',
//     title: 'Master of Education Degree',
//     profileImage: '/instructor2.jpg',
//     courses: 8,
//     students: 30,
//   },
//   {
//     id: 3,
//     name: 'Oliver Porter',
//     title: 'Master of Education Degree',
//     profileImage: '/instructor3.jpg',
//     courses: 8,
//     students: 30,
//   },
//   {
//     id: 4,
//     name: 'Nahla Jones',
//     title: 'Master of Education Degree',
//     profileImage: '/instructor4.jpg',
//     courses: 8,
//     students: 30,
//   },
// ];

// const InstructorCard: React.FC<{ instructor: Instructor }> = ({ instructor }) => {
//   const [imageError, setImageError] = useState(true); // Start with placeholder
//   const placeholderUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(instructor.name)}&background=e5e7eb&color=6b7280&size=200&bold=true`;

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 min-h-[300px] border-2 border-gray-200">
//       <div className="p-6 flex flex-col items-center text-center">
//         {/* Profile Picture */}
//         <div className="w-24 h-24 sm:w-28 sm:h-28 mb-4 relative">
//           <Image
//             src={imageError ? placeholderUrl : instructor.profileImage}
//             alt={instructor.name}
//             fill
//             className="rounded-full object-cover border-2 border-gray-200"
//             onError={() => setImageError(true)}
//             unoptimized={imageError}
//             sizes="(max-width: 640px) 96px, 112px"
//           />
//         </div>

//         {/* Name */}
//         <h3 className="text-lg font-bold text-gray-900 mb-1">
//           {instructor.name}
//         </h3>

//         {/* Title */}
//         <p className="text-gray-600 text-sm mb-3">
//           {instructor.title}
//         </p>

//         {/* Rating Stars */}
//         <div className="flex items-center justify-center mb-4">
//           {[...Array(5)].map((_, i) => (
//             <Star
//               key={i}
//               size={16}
//               className="text-orange-500 fill-orange-500"
//             />
//           ))}
//         </div>

//         {/* Statistics */}
//         <div className="flex flex-col gap-2 w-full mt-2">
//           <div className="flex items-center justify-center gap-2 text-gray-900 text-sm">
//             <BookOpen size={16} className="text-gray-700" />
//             <span>{instructor.courses} courses</span>
//           </div>
//           <div className="flex items-center justify-center gap-2 text-gray-900 text-sm">
//             <Users size={16} className="text-gray-700" />
//             <span>{instructor.students} students</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const IndustryExpert = () => {
//   // Duplicate instructors for seamless loop
//   const duplicatedInstructors = [...instructors, ...instructors];
//   const { ref, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: true });

//   return (
//     <section ref={ref as React.RefObject<HTMLElement>} className="bg-white py-16 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Section Title */}
//         <div className={`mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//           <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
//             Industry Experts
//           </h2>
//           <p className="text-gray-600 text-lg">
//             Learn from the best instructors in the field
//           </p>
//         </div>

//         {/* Marquee Container */}
//         <div className="overflow-hidden">
//           <div className="flex gap-6 lg:gap-8 animate-marquee">
//             {duplicatedInstructors.map((instructor, index) => (
//               <div key={`${instructor.id}-${index}`} className="shrink-0 w-[280px] sm:w-[300px] lg:w-[320px]">
//                 <InstructorCard instructor={instructor} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default IndustryExpert;



"use client";

import React, { useState } from 'react';

interface Instructor {
  id: number;
  name: string;
  role: string;
  description: string;
  image: string;
  social: {
    facebook?: string;
    twitter?: string;
    behance?: string;
    linkedin?: string;
  };
}

const IndustryExperts: React.FC = () => {
  const instructors: Instructor[] = [
    {
      id: 1,
      name: "Isabella F. Monroe",
      role: "CTO",
      description: "We offer a wide range of digital marketing services that cater to business of all sizes.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
      social: {
        facebook: "#",
        twitter: "#",
        behance: "#",
        linkedin: "#"
      }
    },
    {
      id: 2,
      name: "John Smith",
      role: "Lead Developer",
      description: "Expert in full-stack development with over 10 years of experience in building scalable applications.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop",
      social: {
        facebook: "#",
        twitter: "#",
        behance: "#",
        linkedin: "#"
      }
    },
    {
      id: 3,
      name: "Sarah Johnson",
      role: "Design Director",
      description: "Creative professional specializing in user experience and interface design for modern web applications.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop",
      social: {
        facebook: "#",
        twitter: "#",
        behance: "#",
        linkedin: "#"
      }
    },
    {
      id: 4,
      name: "Michael Chen",
      role: "Data Scientist",
      description: "Passionate about machine learning and data analytics, helping businesses make data-driven decisions.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop",
      social: {
        facebook: "#",
        twitter: "#",
        behance: "#",
        linkedin: "#"
      }
    },
    {
      id: 5,
      name: "Emily Davis",
      role: "Product Manager",
      description: "Strategic thinker with expertise in product development and agile methodologies.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop",
      social: {
        facebook: "#",
        twitter: "#",
        behance: "#",
        linkedin: "#"
      }
    },
    {
      id: 6,
      name: "David Wilson",
      role: "DevOps Engineer",
      description: "Specializing in cloud infrastructure and CI/CD pipelines for modern software development.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop",
      social: {
        facebook: "#",
        twitter: "#",
        behance: "#",
        linkedin: "#"
      }
    }
  ];

  // Duplicate instructors for seamless marquee loop
  const duplicatedInstructors = [...instructors, ...instructors];

  return (
    <section className="bg-white py-16 lg:py-24 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          {/* AVENGERS Brand */}
          <div className="mb-4">
            <span className="text-sm font-bold text-gray-800 uppercase tracking-widest">
              AVENGERS
            </span>
          </div>

          {/* Main Title with Yellow-Green Underline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-teal-700 mb-2">
            Industry{" "}
            <span className="relative inline-block">
              experts
              <svg
                className="absolute bottom-0 left-0 w-full h-3"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,8 Q50,4 100,8 T200,8"
                  stroke="#A3E635"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* Marquee Container */}
        <div className="relative">
          <div className="overflow-hidden">
            <div className="flex animate-marquee gap-6 w-fit">
              {duplicatedInstructors.map((instructor, index) => (
                <InstructorCard key={`${instructor.id}-${index}`} instructor={instructor} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const InstructorCard: React.FC<{ instructor: Instructor }> = ({ instructor }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex-shrink-0 w-80 h-96 bg-white rounded-lg shadow-md overflow-hidden transition-all duration-500 ease-in-out cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        zIndex: isHovered ? 10 : 1
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M20,20 L50,10 L80,20 L90,50 L80,80 L50,90 L20,80 L10,50 Z"
            fill="currentColor"
            className="text-teal-700"
          />
        </svg>
      </div>

      {/* Card Content */}
      <div className="relative h-full flex flex-col">
        {/* Collapsed State - Just Headshot */}
        <div className={`flex-1 flex items-center justify-center p-4 transition-opacity duration-500 ${isHovered ? 'opacity-0 absolute inset-0' : 'opacity-100'}`}>
          <img
            src={instructor.image}
            alt={instructor.name}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        {/* Expanded State - Headshot + Details */}
        <div className={`flex-1 flex p-4 gap-4 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}>
          {/* Left Side - Headshot */}
          <div className="flex-shrink-0 w-32 h-full">
            <img
              src={instructor.image}
              alt={instructor.name}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Right Side - Details */}
          <div className="flex-1 flex flex-col justify-between py-2">
            <div>
              {/* Role */}
              <div className="mb-2">
                <span className="text-xs font-semibold text-teal-500 uppercase tracking-wide">
                  {instructor.role}
                </span>
              </div>

              {/* Name */}
              <h3 className="text-xl font-bold text-teal-700 mb-3">
                {instructor.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {instructor.description}
              </p>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-2">
              {instructor.social.facebook && (
                <a
                  href={instructor.social.facebook}
                  className="w-8 h-8 bg-teal-700 rounded flex items-center justify-center text-white hover:bg-teal-800 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-xs font-bold">f</span>
                </a>
              )}
              {instructor.social.twitter && (
                <a
                  href={instructor.social.twitter}
                  className="w-8 h-8 bg-teal-700 rounded flex items-center justify-center text-white hover:bg-teal-800 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-xs font-bold">X</span>
                </a>
              )}
              {instructor.social.behance && (
                <a
                  href={instructor.social.behance}
                  className="w-8 h-8 bg-teal-700 rounded flex items-center justify-center text-white hover:bg-teal-800 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-xs font-bold">Be</span>
                </a>
              )}
              {instructor.social.linkedin && (
                <a
                  href={instructor.social.linkedin}
                  className="w-8 h-8 bg-teal-700 rounded flex items-center justify-center text-white hover:bg-teal-800 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-xs font-bold">in</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustryExperts;
