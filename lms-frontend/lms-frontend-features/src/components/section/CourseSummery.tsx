import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import CourseSummaryCard from "./CourseSummeryCard";


const CourseSummery = () => {

   const sampleData: CourseOutline = {
  courseTitle: "Mastering React & Next.js",
  instructor: "Safwan Hossain",
  chapters: [
    {
      id: 1,
      title: "Introduction",
      summary: "Overview of the course and project setup.",
      lessons: ["What is React?", "Project Setup", "Introduction to Next.js"],
    },
    {
      id: 2,
      title: "Components & Props",
      summary: "Learn about React components and props usage.",
      lessons: ["Functional Components", "Class Components", "Props in Depth"],
    },
    {
      id: 3,
      title: "State & Lifecycle",
      summary: "Understand React state and lifecycle methods.",
      lessons: ["useState Hook", "useEffect Hook", "Component Lifecycle"],
    },
  ],
};
    return (

        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <button className="">
                        <div className='relative cursor-pointer group'>




                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M2 8a1 1 0 0 1 1-1h18a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1m0 4a1 1 0 0 1 1-1h18a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1m1 3a1 1 0 1 0 0 2h12a1 1 0 1 0 0-2z"></path></svg>

                            <p className='absolute hidden group-hover:block -top-8 -right-3/5 bg-black text-white px-2 py-1 rounded '>Summary </p>

                        </div>
                    </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-6xl bg-white ">
                    <CourseSummaryCard  />

                </DialogContent>
            </form>
        </Dialog>

    );
};

export default CourseSummery;