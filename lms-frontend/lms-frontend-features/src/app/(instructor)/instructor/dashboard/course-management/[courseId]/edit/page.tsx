'use client'

import CourseForm from '@/components/instructor/CourseForm'

export default function EditCoursePage({ params }: { params: { courseId: string } }) {
  return <CourseForm mode="edit" courseId={params.courseId} />
}


