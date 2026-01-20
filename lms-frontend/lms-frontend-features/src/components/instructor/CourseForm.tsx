'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { Course, CourseStatus, useInstructorDashboard } from '@/context/InstructorDashboardContext'

interface CourseFormProps {
  mode: 'create' | 'edit'
  courseId?: string
}

const statusOptions: CourseStatus[] = ['Draft', 'Published', 'Archived']

export default function CourseForm({ mode, courseId }: CourseFormProps) {
  const router = useRouter()
  const { addCourse, updateCourse, getCourseById } = useInstructorDashboard()
  const existingCourse = useMemo(() => (courseId ? getCourseById(courseId) : undefined), [courseId, getCourseById])

  const [formState, setFormState] = useState({
    title: '',
    category: '',
    level: '',
    duration: '',
    students: 0,
    status: 'Draft' as CourseStatus,
    description: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (mode === 'edit' && courseId) {
      if (existingCourse) {
        setFormState({
          title: existingCourse.title,
          category: existingCourse.category,
          level: existingCourse.level,
          duration: existingCourse.duration,
          students: existingCourse.students,
          status: existingCourse.status,
          description: existingCourse.description,
        })
      } else {
        setError('Unable to locate this course. It may have been deleted.')
      }
    }
  }, [courseId, mode, existingCourse])

  const handleChange = (field: keyof typeof formState, value: string) => {
    setFormState((prev) => ({
      ...prev,
      [field]: field === 'students' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      if (mode === 'create') {
        const newCourse: Omit<Course, 'id' | 'updatedAt'> = {
          ...formState,
        }
        addCourse(newCourse)
      } else if (mode === 'edit' && courseId) {
        updateCourse(courseId, formState)
      }
      router.push('/instructor/dashboard/course-management')
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Something went wrong')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-10">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.5em] text-slate-400">
          {mode === 'create' ? 'Create Course' : 'Edit Course'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          {mode === 'create' ? 'Add a new course' : `Update ${existingCourse?.title ?? 'course'}`}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Describe the learning outcomes, pick a status, and you can update or delete it later any time.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Course title</span>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-slate-900 focus:outline-none"
              type="text"
              value={formState.title}
              onChange={(event) => handleChange('title', event.target.value)}
              placeholder="Modern React & TypeScript Bootcamp"
              required
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Category</span>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-slate-900 focus:outline-none"
              type="text"
              value={formState.category}
              onChange={(event) => handleChange('category', event.target.value)}
              placeholder="Web Development"
              required
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Level</span>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-slate-900 focus:outline-none"
              type="text"
              value={formState.level}
              onChange={(event) => handleChange('level', event.target.value)}
              placeholder="Beginner / Intermediate / Advanced"
              required
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Duration</span>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-slate-900 focus:outline-none"
              type="text"
              value={formState.duration}
              onChange={(event) => handleChange('duration', event.target.value)}
              placeholder="12h"
              required
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Current enrollment</span>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-slate-900 focus:outline-none"
              type="number"
              min={0}
              value={formState.students}
              onChange={(event) => handleChange('students', event.target.value)}
              placeholder="0"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Status</span>
            <select
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-slate-900 focus:outline-none"
              value={formState.status}
              onChange={(event) => handleChange('status', event.target.value)}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Short description</span>
          <textarea
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-slate-900 focus:outline-none"
            rows={6}
            value={formState.description}
            onChange={(event) => handleChange('description', event.target.value)}
            placeholder="Tell learners what outcomes to expect..."
            required
          />
        </label>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            className="rounded-2xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-900 hover:text-slate-900"
            onClick={() => router.back()}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === 'create' ? 'Create course' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  )
}


