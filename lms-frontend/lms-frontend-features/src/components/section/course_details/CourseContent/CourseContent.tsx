import React, { useState } from 'react';
import { ChevronDown, ChevronRight, PlayCircle, Lock, Code } from 'lucide-react';
import { CoursePriview } from './CoursePriview';
import Accordion from '@/components/ui/Accordion';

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

const CourseContent: React.FC<{slug: string}> = ({slug}) => {
  const [sections, setSections] = useState<Section[]>([
    {
      id: 1,
      title: 'Getting Started with React',
      lectureCount: 12,
      totalDuration: '2h 15m',
      isExpanded: true,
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
      lectureCount: 12,
      totalDuration: '2h 15m',
      isExpanded: true,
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
      id: 2,
      title: 'React Fundamentals',
      lectureCount: 18,
      totalDuration: '4h 30m',
      isExpanded: false,
      lectures: []
    }
  ]);

  const toggleSection = (sectionId: number) => {
    setSections(sections.map(section => 
      section.id === sectionId 
        ? { ...section, isExpanded: !section.isExpanded }
        : section
    ));
  };

  return (
    <div className="my-10 w-full space-y-5 ">
      <div className=" rounded-lg">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Course Content
          </h2>
          <div className="flex flex-wrap gap-2 sm:gap-4 text-sm sm:text-base text-gray-600">
            <span>5 sections</span>
            <span>•</span>
            <span>89 lectures</span>
            <span>•</span>
            <span>22h 5m total length</span>
          </div>
        </div>

        {/* Sections */}
        <Accordion isPriview='true' slug={slug} sections={sections} toggleSection={toggleSection} />
     
      </div>
    </div>
  );
};

export default CourseContent;