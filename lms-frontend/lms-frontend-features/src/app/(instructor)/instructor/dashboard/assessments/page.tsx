'use client'

import { useMemo, useState } from 'react'
import { CalendarDays, Search } from 'lucide-react'
import { useInstructorDashboard } from '@/context/InstructorDashboardContext'

export default function AssessmentsPage() {
  const { assignments, courses } = useInstructorDashboard()
  const [selectedCourse, setSelectedCourse] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredAssignments = useMemo(() => {
    const query = searchTerm.toLowerCase().trim()
    return assignments.filter((assignment) => {
      const course = courses.find((courseItem) => courseItem.id === assignment.courseId)
      const matchesCourse = selectedCourse === 'all' || assignment.courseId === selectedCourse
      const matchesQuery =
        query.length === 0 ||
        course?.title.toLowerCase().includes(query) ||
        assignment.submissions.some((submission) => submission.name.toLowerCase().includes(query))
      return matchesCourse && matchesQuery
    })
  }, [assignments, courses, selectedCourse, searchTerm])

  return (
    <div className="space-y-8">
      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Assessments</p>
            <h1 className="text-3xl font-bold text-slate-900">Assignments overview</h1>
            <p className="mt-2 text-sm text-slate-500">
              View every assignment by course, filter by learners or course names, and jump into grading faster.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
            <label className="flex-1 text-sm font-semibold text-slate-600">
              Course
              <select
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                value={selectedCourse}
                onChange={(event) => setSelectedCourse(event.target.value)}
              >
                <option value="all">All courses</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex-1 text-sm font-semibold text-slate-600">
              Search
              <div className="mt-2 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 focus-within:border-slate-900">
                <Search className="h-4 w-4" />
                <input
                  type="text"
                  placeholder="Course or student name"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </label>
          </div>
        </div>
      </header>

      <section className="space-y-4">
        {filteredAssignments.map((assignment) => {
          const course = courses.find((courseItem) => courseItem.id === assignment.courseId)
          return (
            <article key={assignment.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-semibold text-slate-900">{assignment.title}</h2>
                    <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                      {assignment.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">{course?.title}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-2 text-slate-600">
                      <CalendarDays className="h-4 w-4" />
                      Due {new Date(assignment.dueDate).toLocaleDateString()}
                    </span>
                    <span>Average score: {assignment.averageScore || '—'}</span>
                    <span>Submissions: {assignment.submissions.length}</span>
                  </div>
                </div>
                <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-900 hover:text-slate-900">
                  View details
                </button>
              </div>
              {assignment.submissions.length > 0 && (
                <div className="mt-5 space-y-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Recent submissions</p>
                  <div className="grid gap-3 md:grid-cols-2">
                    {assignment.submissions.map((submission) => (
                      <div key={submission.id} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm">
                        <p className="font-semibold text-slate-900">{submission.name}</p>
                        <div className="mt-1 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                          <span>Submitted {submission.submittedAt}</span>
                          <span>Score {submission.score}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          )
        })}

        {filteredAssignments.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white/70 p-10 text-center">
            <p className="text-lg font-semibold text-slate-900">No assignments match this filter</p>
            <p className="mt-2 text-sm text-slate-500">
              Try another course or search for a different student name.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}


