import React from 'react';

const InstructorAbout:React.FC<{title:string,description:string}> = ({title,description}) => {
    return (
        <div className=' border border-gray-200 bg-white rounded-xl p-8'>

            <h1 className='text-2xl font-bold mb-5'>{title}</h1>
            <p className='text-gray-600 leading-7 font-medium'>{description}</p>
            
        </div>
    );
};

export default InstructorAbout;