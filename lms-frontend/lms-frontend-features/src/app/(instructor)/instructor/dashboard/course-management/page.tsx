'use client'

import Link from 'next/link'
import { FileEdit, Plus, Trash2 } from 'lucide-react'
import { useInstructorDashboard } from '@/context/InstructorDashboardContext'

export default function CourseManagementPage() {
  const { courses, deleteCourse } = useInstructorDashboard()

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-700 px-6 py-8 text-white shadow-2xl sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-white/60">Courses</p>
          <h1 className="mt-2 text-3xl font-bold">Course Management</h1>
          <p className="mt-2 text-sm text-white/70">
            Keep everything organized in a list-first workflow. Add, edit, or archive courses in seconds.
          </p>
        </div>
        <Link
          href="/instructor/dashboard/course-management/new"
          className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
        >
          <Plus className="h-4 w-4" />
          Add course
        </Link>
      </header>

      <section className="space-y-4">
        {courses.map((course) => (
          <article
            key={course.id}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-semibold text-slate-900">{course.title}</h2>
                  <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                    {course.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-500">{course.description}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                  <span>{course.category}</span>
                  <span>•</span>
                  <span>{course.level}</span>
                  <span>•</span>
                  <span>{course.duration}</span>
                  <span>•</span>
                  <span>{course.students} learners</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Link
                  href={`/instructor/dashboard/course-management/${course.id}/edit`}
                  className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-900 hover:text-slate-900"
                >
                  <FileEdit className="h-4 w-4" />
                  Edit
                </Link>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-2xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:border-red-500 hover:text-red-700"
                  onClick={() => deleteCourse(course.id)}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-xs uppercase tracking-[0.35em] text-slate-400">
              <span>Updated {new Date(course.updatedAt).toLocaleDateString()}</span>
            </div>
          </article>
        ))}

        {courses.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white/70 p-10 text-center">
            <p className="text-lg font-semibold text-slate-900">No courses yet</p>
            <p className="mt-2 text-sm text-slate-500">
              Start by creating your first course. Everything will show up here in a list.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}


