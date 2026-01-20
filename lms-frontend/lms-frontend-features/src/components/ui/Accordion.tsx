import { ChevronDown, ChevronRight, Code, Lock, PlayCircle } from 'lucide-react';
import React from 'react';
import { CoursePriview } from '../section/course_details/CourseContent/CoursePriview';
import CourseSummery from '../section/CourseSummery';



const Accordion: React.FC<{ sections: Section[], toggleSection: (sectionId: number) => void, slug: string, isPriview?: string }> = ({ sections, toggleSection, slug, isPriview = false }) => {
  const handleSummery = () => {
    alert("Summary clicked");
  }
  return (
    <div className="space-y-4 cursor-pointer  w-full">
      {sections.map((section) => (
        <div key={section.id} className="border border-gray-200 rounded-lg overflow-hidden">
          {/* Section Header */}
          <div className="w-full flex items-center cursor-pointer justify-between p-4 sm:p-5 bg-gray-50 hover:bg-gray-100 transition-colors">
            <button
              onClick={() => toggleSection(section.id)}
              className="flex w-full justify-baseline items-center flex-1 min-w-0"
            >
              <div className='flex items-center gap-3 flex-1 min-w-0'>
                {/* arrow button */}
                <div className="flex-shrink-0">
                  {section.isExpanded ? (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-600" />
                  )}
                </div>
                {/* title and time  */}
                <div className="text-left min-w-0 flex-1">
                  <h3 className="font-semibold text-gray-900 text-base sm:text-lg truncate">
                    {section.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    {section.lectureCount} lectures • {section.totalDuration}
                  </p>
                </div>
              </div>
            </button>

            {!isPriview && <CourseSummery/>}
          </div>

          {/* Lectures List */}
          {section.isExpanded && section.lectures.length > 0 && (
            <div className="bg-white ">
              {section.lectures.map((lecture) => (
                <div
                  key={lecture.id}
                  className="flex cursor-pointer items-center justify-between p-4 sm:p-5 border-t border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                    <div className="flex-shrink-0">
                      {lecture.icon === 'play' ? (
                        <PlayCircle className="w-5 h-5 text-gray-600" />
                      ) : (
                        <Code className="w-5 h-5 text-gray-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 text-sm sm:text-base">
                        {lecture.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs sm:text-sm text-gray-600">
                          {lecture.duration}
                        </span>
                        {isPriview && lecture.isFree && (
                          <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded font-medium">
                            Free
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 ml-2">
                    {isPriview && lecture.isFree && (
                      // <button  className="text-blue-600 hover:text-blue-700 font-medium text-sm whitespace-nowrap">
                      //   Preview
                      // </button>
                      <CoursePriview text={"Preview"} slug={slug} />
                    )}
                    { lecture.isLocked && (
                      <Lock className="w-4 h-4 text-gray-400" />
                    )}
               

                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;