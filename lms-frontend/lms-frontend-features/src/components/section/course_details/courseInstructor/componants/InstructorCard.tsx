// 1. Define TypeScript Interfaces for structure and type safety

import { InstructorCardProps } from "@/types/global";


// Helper function to format large numbers (e.g., 125000 -> 125,000)
const formatNumber = (num: number): string => {
    if (num >= 1000) {
        return (num / 1000).toLocaleString() + '';
    }
    return num.toString();
};


 const InstructorCard = ({ instructor, onFollowToggle }: InstructorCardProps) => {

    // Icon from Lucide React (simulated)
    const StarIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500 fill-yellow-500 mr-1">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    );

    return (
        <div className="bg-white lg:min-w-3xl  p-6 md:p-8 rounded-xl  border border-gray-200 transition-all duration-300 ">

            {/* Container for Image, Details, Stats, and Buttons - Responsive Grid Layout */}
            <div className="flex flex-col md:flex-row md:space-x-8">

                {/* 1. Profile Image Section */}
                <div className="flex justify-center md:block mb-6 md:mb-0 md:flex-shrink-0">
                    <img
                        src={instructor.profile}
                        alt={''}
                        className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-white shadow-md transition-transform duration-300 hover:scale-105"
                        // Placeholder fallback in case the image fails to load
                        onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "https://placehold.co/128x128/9CA3AF/FFFFFF?text=P";
                        }}
                    />
                </div>

                {/* 2. Main Content Area */}
                <div className="flex-grow flex flex-col">

                    {/* Name and Title */}
                    <div className="text-center md:text-left mb-4">
                        <h2 className="text-3xl font-bold text-gray-900 leading-tight">{instructor.firstName+' '+instructor.lastName}</h2>
                        <p className="text-lg text-gray-600 font-medium mt-1">{instructor.instructorProfile.headline}</p>
                    </div>

                    {/* Statistics Section - Responsive Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 pt-4 border-t border-gray-100">

                        {/* Instructor Rating */}
                        <div className="flex flex-col items-center sm:items-start">
                            <div className="flex items-center text-xl font-extrabold text-gray-800">
                                <StarIcon />
                                <span>{instructor.instructorProfile.averageRating}</span>
                            </div>
                            <span className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Rating</span>
                        </div>

                        {/* Students */}
                        <div className="flex flex-col items-center sm:items-start">
                            <div className="text-xl font-extrabold text-gray-800">{formatNumber(instructor.instructorProfile.totalStudents)}</div>
                            <span className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Students</span>
                        </div>

                        {/* Courses */}
                        <div className="flex flex-col items-center sm:items-start">
                            <div className="text-xl font-extrabold text-gray-800">{instructor.instructorProfile.totalCoursesCreated}</div>
                            <span className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Courses</span>
                        </div>

                        {/* Reviews */}
                        <div className="flex flex-col items-center sm:items-start">
                            <div className="text-xl font-extrabold text-gray-800">{formatNumber(instructor.instructorProfile.ratingCount)}</div>
                            <span className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Reviews</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-center md:justify-start space-x-4 mt-2">

                        <button
                            // onClick={() => onFollowToggle(name)}
                            className={`px-6 py-2.5 text-sm font-semibold rounded-lg shadow-md transition-colors duration-200 focus:outline-none focus:ring-4 ${false
                                    ? 'bg-white text-emerald-600 border border-emerald-600 hover:bg-emerald-50 focus:ring-emerald-200'
                                    : 'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-300'
                                }`}
                        >
                            {false ? 'Following' : 'Follow Instructor'}
                        </button>

                        <button className="px-6 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg shadow-md hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-gray-200">
                            View Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default InstructorCard;