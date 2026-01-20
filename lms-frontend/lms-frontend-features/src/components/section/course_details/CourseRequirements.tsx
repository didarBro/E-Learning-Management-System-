import { Check, ChevronRight } from 'lucide-react';
import React from 'react';

const CourseRequirements = ({requirements}:{requirements:string[]}) => {

 
    return (
        <div>
            <h1 className='text-3xl font-bold mb-3'>Requirements</h1>
            {
                requirements?.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                         <ChevronRight  className=" text-gray-500 w-5 h-5 mt-1" />
                        <p className="text-gray-500 text-[16px]">{item}</p>
                    </div>
                ))
            }

        </div>
    );
};

export default CourseRequirements;