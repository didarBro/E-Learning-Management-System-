import { Instructor } from "@/components/section/course_details/courseInstructor/CourseIntructor";

interface InstructorStats {
    rating: number;
    students: number;
    courses: number;
    reviews: number;
}



interface InstructorCardProps {
    instructor: Instructor;
    // Handler for the follow/unfollow button
    onFollowToggle?: (name: string) => void;
}

interface Lecture {
  id: number;
  title: string;
  duration: string;
  isFree?: boolean;
  isLocked?: boolean;
  icon: 'play' | 'code';
}
interface Section {
  id: number;
  title: string;
  lectureCount: number;
  totalDuration: string;
  lectures: Lecture[];
  isExpanded: boolean;
}

//
  interface Chapter {
  id: number;
  title: string;
  lessons?: string[]; // optional: list of lesson names
  summary?: string;
}

 interface CourseOutline {
  courseTitle: string;
  instructor: string;
  chapters: Chapter[];
}

  interface TabItem  {
      id: string;
      label: string;
      icon?: ReactNode;
    };


 export interface CourseTag {
  id: string;
  name: string;
}

export interface CourseData {
  id: string;
  slug: string;
  description: string;
  learningOutcomesList: string[];
  requirements: string[];
  tags: CourseTag[];
  totalDurationMinutes: number;
  totalLectures: number;
  totalSections: number;
  averageRating: number;
  ratingCount: number;
  totalStudents: number;
}
