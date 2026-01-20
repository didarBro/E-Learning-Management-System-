
const CourseDescription = ({description}:{description:string}) => {
    return (
        <div>
            <h1 className='text-3xl font-bold mb-3'>Course Description</h1>
            <p className='text-[16px] max-w-4xl text-gray-500 '>
               {description}
            </p>
        </div>
    );
};

export default CourseDescription;