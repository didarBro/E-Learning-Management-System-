// 'use client';

// import React, { useEffect, useRef, useState } from 'react';
// import { CheckCircle, ArrowRight } from 'lucide-react';

// const BecomeIns: React.FC = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const sectionRef = useRef<HTMLElement>(null);

//   const benefits = [
//     'Share your expertise with thousands of learners',
//     'Earn money by teaching what you love',
//     'Build your reputation as an industry expert',
//     'Flexible schedule - teach on your own time',
//     'Access to comprehensive teaching resources',
//     'Support from our dedicated instructor team',
//   ];

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setIsVisible(true);
//           }
//         });
//       },
//       {
//         threshold: 0.2,
//         rootMargin: '0px 0px -100px 0px',
//       }
//     );

//     const currentRef = sectionRef.current;
//     if (currentRef) {
//       observer.observe(currentRef);
//     }

//     return () => {
//       if (currentRef) {
//         observer.unobserve(currentRef);
//       }
//     };
//   }, []);

//   return (
//     <section ref={sectionRef} className="bg-white py-16 px-6 md:px-8 lg:px-12">
//       <div className="max-w-7xl mx-auto">
//         {/* Header Section */}
//         <div className={`mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//             Become an Instructor
//           </h2>
//           <p className="text-gray-500 text-sm md:text-base max-w-2xl">
//             Join our community of expert instructors and share your knowledge with learners worldwide. 
//             Start teaching today and make a meaningful impact on thousands of students.
//           </p>
//         </div>

//         {/* Banner Section */}
//         <div className={`bg-linear-to-r from-blue-600 to-cyan-600 rounded-2xl overflow-hidden shadow-xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//           <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
//             {/* Left Side - Content */}
//             <div className="flex flex-col justify-center text-white">
//               <h3 className="text-2xl md:text-3xl font-bold mb-4">
//                 Start Teaching Today
//               </h3>
//               <p className="text-blue-50 text-base md:text-lg mb-6 leading-relaxed">
//                 Create engaging courses, reach students globally, and build your teaching career with our platform. 
//                 We provide all the tools and support you need to succeed.
//               </p>
              
//               {/* Benefits List */}
//               <div className="space-y-3 mb-6">
//                 {benefits.map((benefit, index) => (
//                   <div
//                     key={index}
//                     className={`flex items-start gap-3 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
//                     style={{
//                       animationDelay: `${0.5 + index * 0.1}s`,
//                     }}
//                   >
//                     <CheckCircle className="w-5 h-5 text-white shrink-0 mt-0.5" />
//                     <span className="text-blue-50 text-sm md:text-base">{benefit}</span>
//                   </div>
//                 ))}
//               </div>

//               {/* CTA Button */}
//               <button
//                 className={`self-start bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-all duration-300 flex items-center gap-2 group ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
//                 style={{
//                   animationDelay: '1.1s',
//                 }}
//               >
//                 Get Started
//                 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//               </button>
//             </div>

//             {/* Right Side - Visual/Image Placeholder */}
//             <div className="flex items-center justify-center">
//               <div className="w-full h-full min-h-[300px] bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
//                 <div className="text-center text-white p-8">
//                   <div className="text-6xl mb-4">📚</div>
//                   <p className="text-xl font-semibold mb-2">Share Your Knowledge</p>
//                   <p className="text-blue-50">Join thousands of instructors making a difference</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* How It Works Section */}
      
//       </div>
//     </section>
//   );
// };

// export default BecomeIns;



import React from 'react';
import { BookOpen, Users } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  price: number;
  rating: number;
  lessons: number;
  students: string;
  instructor: string;
  category: string;
  image: string;
}

const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  return (
    <div className="bg-white  rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-56 object-cover"
        />
        <span className="absolute bottom-4 right-4 bg-yellow-300 text-teal-900 px-3 py-1 rounded font-semibold text-sm">
          PRICE: ${course.price}
        </span>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-4 h-4 fill-current text-yellow-400"
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>
        
        <h3 className="text-teal-900 font-bold text-lg mb-4 min-h-[56px]">
          {course.title}
        </h3>
        
        <div className="flex items-center gap-6 mb-4 text-gray-600 text-sm">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-teal-700" />
            <span>{course.lessons} LESSONS</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-teal-700" />
            <span>{course.students} STUDENTS</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-semibold">
              {course.instructor.split(' ').map(n => n[0]).join('')}
            </div>
            <span className="font-semibold text-gray-800 text-sm">
              {course.instructor}
            </span>
          </div>
          <span className="text-teal-700 font-semibold text-xs uppercase tracking-wide">
            {course.category}
          </span>
        </div>
      </div>
    </div>
  );
};

const PopularCourses: React.FC = () => {
  const courses: Course[] = [
    {
      id: 1,
      title: "The IBM Data Science Professional Certificate",
      price: 39,
      rating: 5,
      lessons: 30,
      students: "110+",
      instructor: "RONALD D.",
      category: "TECHNOLOGY",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      title: "The Coursera Full-Stack Development Specialization",
      price: 39,
      rating: 5,
      lessons: 30,
      students: "110+",
      instructor: "RONALD D.",
      category: "TECHNOLOGY",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      title: "The Adobe Creative Cloud Mastery Certification",
      price: 39,
      rating: 5,
      lessons: 30,
      students: "110+",
      instructor: "RONALD D.",
      category: "TECHNOLOGY",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFFBEB] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-4">
            <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
            <span className="text-teal-700 font-semibold text-sm uppercase tracking-wide">
              Popular Courses
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-teal-900 mb-2">
            Industry experts courses
          </h1>
          <div className="w-32 h-1 bg-yellow-300 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularCourses;