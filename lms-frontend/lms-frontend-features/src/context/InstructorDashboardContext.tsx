'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

export type CourseStatus = 'Draft' | 'Published' | 'Archived'

export interface Course {
  id: string
  title: string
  category: string
  level: string
  duration: string
  students: number
  status: CourseStatus
  updatedAt: string
  description: string
}

export interface AssignmentSubmission {
  id: string
  name: string
  submittedAt: string
  score: number
}

export interface Assignment {
  id: string
  courseId: string
  title: string
  dueDate: string
  averageScore: number
  submissions: AssignmentSubmission[]
  status: 'Open' | 'Closed'
}

export interface StudentEngagementRecord {
  id: string
  name: string
  courseId: string
  courseTitle: string
  progress: number
  lastActive: string
  completionRate: number
  interactionScore: number
}

type CreateCoursePayload = Omit<Course, 'id' | 'updatedAt'>

interface InstructorDashboardContextValue {
  courses: Course[]
  assignments: Assignment[]
  studentEngagement: StudentEngagementRecord[]
  addCourse: (course: CreateCoursePayload) => string
  updateCourse: (id: string, updates: Partial<CreateCoursePayload>) => void
  deleteCourse: (id: string) => void
  getCourseById: (id: string) => Course | undefined
}

const InstructorDashboardContext = createContext<InstructorDashboardContextValue | null>(null)

const courseSeeds: Course[] = [
  {
    id: 'c-101',
    title: 'Modern React & TypeScript Bootcamp',
    category: 'Web Development',
    level: 'Intermediate',
    duration: '18h',
    students: 420,
    status: 'Published',
    updatedAt: '2024-11-10T10:00:00.000Z',
    description: 'Build production-ready frontends with React 18, Hooks, state machines, testing, and deployment best practices.',
  },
  {
    id: 'c-102',
    title: 'Data Visualization with Python',
    category: 'Data Science',
    level: 'Advanced',
    duration: '12h',
    students: 275,
    status: 'Draft',
    updatedAt: '2024-12-02T15:30:00.000Z',
    description: 'Tell compelling stories with data using Pandas, Plotly, Altair, and dashboarding patterns for stakeholders.',
  },
  {
    id: 'c-103',
    title: 'Agile Product Delivery Masterclass',
    category: 'Product Management',
    level: 'Beginner',
    duration: '9h',
    students: 312,
    status: 'Published',
    updatedAt: '2024-11-28T09:15:00.000Z',
    description: 'Practical framework to launch features faster using agile rituals, outcome mapping, and iterative discovery.',
  },
]

const assignmentSeeds: Assignment[] = [
  {
    id: 'a-201',
    courseId: 'c-101',
    title: 'Component Architecture Challenge',
    dueDate: '2025-01-08',
    averageScore: 86,
    status: 'Open',
    submissions: [
      { id: 's-1', name: 'Alex Kim', submittedAt: '2024-12-01', score: 92 },
      { id: 's-2', name: 'Priya Patel', submittedAt: '2024-12-02', score: 88 },
    ],
  },
  {
    id: 'a-202',
    courseId: 'c-102',
    title: 'Insight Dashboard Storyboard',
    dueDate: '2025-01-15',
    averageScore: 0,
    status: 'Open',
    submissions: [],
  },
  {
    id: 'a-203',
    courseId: 'c-103',
    title: 'Sprint Planning Simulation',
    dueDate: '2024-12-18',
    averageScore: 79,
    status: 'Closed',
    submissions: [
      { id: 's-3', name: 'Drew West', submittedAt: '2024-11-30', score: 81 },
      { id: 's-4', name: 'Lena Ortiz', submittedAt: '2024-11-29', score: 77 },
    ],
  },
]

const engagementSeeds: StudentEngagementRecord[] = [
  {
    id: 'e-1',
    name: 'Alex Kim',
    courseId: 'c-101',
    courseTitle: 'Modern React & TypeScript Bootcamp',
    progress: 78,
    lastActive: '2h ago',
    completionRate: 72,
    interactionScore: 88,
  },
  {
    id: 'e-2',
    name: 'Priya Patel',
    courseId: 'c-101',
    courseTitle: 'Modern React & TypeScript Bootcamp',
    progress: 92,
    lastActive: '1d ago',
    completionRate: 90,
    interactionScore: 93,
  },
  {
    id: 'e-3',
    name: 'Marcus Reid',
    courseId: 'c-102',
    courseTitle: 'Data Visualization with Python',
    progress: 34,
    lastActive: '3h ago',
    completionRate: 28,
    interactionScore: 64,
  },
  {
    id: 'e-4',
    name: 'Lena Ortiz',
    courseId: 'c-103',
    courseTitle: 'Agile Product Delivery Masterclass',
    progress: 61,
    lastActive: '5h ago',
    completionRate: 58,
    interactionScore: 71,
  },
]

export function InstructorDashboardProvider({ children }: { children: React.ReactNode }) {
  const [courses, setCourses] = useState<Course[]>(courseSeeds)
  const [assignments, setAssignments] = useState<Assignment[]>(assignmentSeeds)
  const [studentEngagement, setStudentEngagement] = useState<StudentEngagementRecord[]>(engagementSeeds)

  const addCourse = (payload: CreateCoursePayload) => {
    const newCourse: Course = {
      ...payload,
      id: crypto.randomUUID(),
      updatedAt: new Date().toISOString(),
    }
    setCourses((prev) => [newCourse, ...prev])
    return newCourse.id
  }

  const updateCourse = (id: string, updates: Partial<CreateCoursePayload>) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id
          ? { ...course, ...updates, updatedAt: new Date().toISOString() }
          : course,
      ),
    )
  }

  const deleteCourse = (id: string) => {
    setCourses((prev) => prev.filter((course) => course.id !== id))
    setAssignments((prev) => prev.filter((assignment) => assignment.courseId !== id))
    setStudentEngagement((prev) => prev.filter((record) => record.courseId !== id))
  }

  const getCourseById = useCallback(
    (id: string) => courses.find((course) => course.id === id),
    [courses],
  )

  const contextValue = useMemo(
    () => ({
      courses,
      assignments,
      studentEngagement,
      addCourse,
      updateCourse,
      deleteCourse,
      getCourseById,
    }),
    [courses, assignments, studentEngagement, getCourseById],
  )

  return (
    <InstructorDashboardContext.Provider value={contextValue}>
      {children}
    </InstructorDashboardContext.Provider>
  )
}

export const useInstructorDashboard = () => {
  const context = useContext(InstructorDashboardContext)
  if (!context) {
    throw new Error('useInstructorDashboard must be used within InstructorDashboardProvider')
  }
  return context
}


