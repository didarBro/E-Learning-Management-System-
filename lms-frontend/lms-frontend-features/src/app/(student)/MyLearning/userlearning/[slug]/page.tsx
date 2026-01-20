'use client';
import CourseInstructor from "@/components/section/course_details/courseInstructor/CourseIntructor";
import ReviewSection from "@/components/section/course_details/CourseReviews";
import CourseTabs from "@/components/section/course_details/CourseTab";
import Overview from "@/components/section/course_details/Overview";
import Accordion from "@/components/ui/Accordion";
import Announcements from "@/components/ui/Announcements";
import VedioPlayer from "@/components/ui/VedioPlayer";
import { FileText, Star, User } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { RiNotification2Fill } from "react-icons/ri";

// --- TypeScript Interface Definitions ---

// Define the structure for a single lecture/lesson
interface Lecture {
  id: number;
  title: string;
  duration: string;
  isFree?: boolean;
  isLocked?: boolean;
  icon: 'play' | 'code'; // Use a specific set of strings for the icon
}

// Define the structure for a course section
interface Section {
  id: number;
  title: string;
  lectureCount: number;
  totalDuration: string;
  isExpanded: boolean;
  lectures: Lecture[];
}

// Define the structure for a course tab item
interface TabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

// --- Main Component ---

const CourseDetailsPage = () => {
  // Extract slug from URL parameters
  const { slug } = useParams<{ slug: string }>();
  // console.log(slug); // Log slug for debugging

  // Placeholder data for video list (could be fetched from an API)
  const videoList = [
    {
      title: "[NEW] Ultimate AWS Certified AI Practitioner AIF-C01",
      duration: "02:15",
      thumbnail: "/courses.png",
      videoUrl: "/How to create html file.mp4",
    },
    // ... other videos
  ];

  // State for the course curriculum sections
  const [sections, setSections] = useState<Section[]>([
    {
      id: 1,
      title: 'Getting Started with React',
      lectureCount: 6,
      totalDuration: '1h 25m',
      isExpanded: false,
      lectures: [
        { id: 1, title: 'Course Introduction and Overview', duration: '5:30', isFree: true, icon: 'play' },
        { id: 2, title: 'Setting Up Development Environment', duration: '12:45', isFree: true, icon: 'play' },
        { id: 3, title: 'Your First React Component', duration: '8:20', isLocked: true, icon: 'play' },
        { id: 4, title: 'Understanding JSX Syntax', duration: '15:30', isLocked: true, icon: 'play' },
        { id: 5, title: 'Props and Component Communication', duration: '18:45', isLocked: true, icon: 'play' },
        { id: 6, title: 'Exercise: Building a Profile Card', duration: '25:00', isLocked: true, icon: 'code' },
      ]
    },
    {
      id: 3,
      title: 'Getting Started with Next.js',
      lectureCount: 6,
      totalDuration: '1h 25m',
      isExpanded: false,
      lectures: [
        { id: 7, title: 'Next.js Introduction', duration: '5:30', isFree: true, icon: 'play' },
        { id: 8, title: 'Pages and Routing', duration: '12:45', isFree: true, icon: 'play' },
        { id: 9, title: 'Server Components', duration: '8:20', isLocked: true, icon: 'play' },
        { id: 10, title: 'Client Components', duration: '15:30', isLocked: true, icon: 'play' },
      ]
    },
    {
      id: 2,
      title: 'React Fundamentals',
      lectureCount: 18,
      totalDuration: '4h 30m',
      isExpanded: false,
      lectures: [] // Lectures for this section are empty for demonstration
    }
  ]);

  // Function to toggle the expanded state of an accordion section
  const toggleSection = (sectionId: number) => {
    setSections(sections.map(section =>
      section.id === sectionId
        ? { ...section, isExpanded: !section.isExpanded }
        : section
    ));
  };

  // State for the currently active tab (Overview, Instructor, etc.)
  const [activeTab, setActiveTab] = useState<string>("overview");

  // Tab configuration data
  const tabs: TabItem[] = [
    { id: "overview", label: "Overview", icon: <FileText size={16} /> },
    { id: "instructor", label: "Instructor", icon: <User size={16} /> },
    { id: "reviews", label: "Reviews", icon: <Star size={16} /> },
    { id: "Annousments", label: "Announcements", icon: <RiNotification2Fill size={16} /> },
  ];

  return (
    <div className="my-24 space-y-5 lg:max-w-7xl px-4 mx-auto">
      <h1 className="text-3xl font-bold">Complete C# Unity 3D Game Development in Unity 6 </h1>

      {/* Main Content Area: Video Player and Fixed Accordion */}
      <div className="flex flex-col lg:flex-row gap-5">
        
        {/* Left Side: Video Player and Course Tabs/Content */}
        <div className="w-full lg:w-3/4">
          <VedioPlayer previewVideo={videoList[0].videoUrl} />

          {/* Course Tabs and Content */}
          <div className='my-10'>
            <CourseTabs Tabs={tabs} setActiveTab={setActiveTab} activeTab={activeTab} />
          </div>

          {activeTab === "overview" && <Overview />}
          {activeTab === "instructor" && <CourseInstructor/>}
          {activeTab === "reviews" && <ReviewSection />}
          {activeTab === "Annousments" && <Announcements/>}
        </div>

        {/* Right Side: Fixed Accordion (Course Curriculum) */}
        {/* Key changes for fixed positioning: lg:sticky and top-10 */}
        <div className="w-full lg:w-1/4 lg:sticky lg:top-24 self-start">
          <Accordion slug={slug} sections={sections} toggleSection={toggleSection} />
        </div>

      </div>
    </div>
  );
};

// Export the component with a new, descriptive name
export default CourseDetailsPage;