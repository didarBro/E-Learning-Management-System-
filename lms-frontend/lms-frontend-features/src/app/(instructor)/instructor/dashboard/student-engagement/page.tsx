'use client'

import { useMemo, useState } from 'react'
import { Flame, Users } from 'lucide-react'
import { useInstructorDashboard } from '@/context/InstructorDashboardContext'

export default function StudentEngagementPage() {
  const { studentEngagement, courses } = useInstructorDashboard()
  const [selectedCourse, setSelectedCourse] = useState<string>('all')

  const filteredRecords = useMemo(() => {
    if (selectedCourse === 'all') return studentEngagement
    return studentEngagement.filter((record) => record.courseId === selectedCourse)
  }, [selectedCourse, studentEngagement])

  const avgProgress =
    filteredRecords.length === 0
      ? 0
      : Math.round(filteredRecords.reduce((sum, record) => sum + record.progress, 0) / filteredRecords.length)

  const avgInteraction =
    filteredRecords.length === 0
      ? 0
      : Math.round(
          filteredRecords.reduce((sum, record) => sum + record.interactionScore, 0) / filteredRecords.length,
        )

  return (
    <div className="space-y-8">
      <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Engagement</p>
            <h1 className="text-3xl font-bold text-slate-900">Student Engagement</h1>
            <p className="mt-2 text-sm text-slate-500">
              Track how learners interact with your material and intervene before momentum drops.
            </p>
          </div>
          <label className="w-full max-w-xs text-sm font-semibold text-slate-600">
            Filter by course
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
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-slate-200 bg-slate-900/90 p-6 text-white shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/60">Average progress</p>
          <div className="mt-6 flex items-end justify-between">
            <div>
              <p className="text-5xl font-bold">{avgProgress}%</p>
              <p className="mt-1 text-sm text-white/70">Learners moving steadily</p>
            </div>
            <Users className="h-12 w-12 text-white/50" />
          </div>
        </article>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Interaction score</p>
          <div className="mt-6 flex items-end justify-between">
            <div>
              <p className="text-5xl font-bold text-slate-900">{avgInteraction}</p>
              <p className="mt-1 text-sm text-slate-500">Forum replies, submissions, reviews</p>
            </div>
            <Flame className="h-12 w-12 text-amber-400" />
          </div>
        </article>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Learners</p>
            <h2 className="text-xl font-semibold text-slate-900">Engagement list view</h2>
          </div>
          <p className="text-sm text-slate-500">{filteredRecords.length} tracked students</p>
        </div>
        <div className="mt-6 divide-y divide-slate-100">
          {filteredRecords.map((record) => (
            <article key={record.id} className="py-4">
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <p className="text-base font-semibold text-slate-900">{record.name}</p>
                  <p className="text-sm text-slate-500">{record.courseTitle}</p>
                </div>
                <div className="flex flex-1 flex-wrap gap-4 text-sm text-slate-600">
                  <Chip label="Progress" value={`${record.progress}%`} />
                  <Chip label="Completion" value={`${record.completionRate}%`} />
                  <Chip label="Interaction" value={record.interactionScore.toString()} />
                  <Chip label="Last active" value={record.lastActive} />
                </div>
                <button className="rounded-2xl border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 transition hover:border-slate-900 hover:text-slate-900">
                  Nudge
                </button>
              </div>
            </article>
          ))}

          {filteredRecords.length === 0 && (
            <div className="py-12 text-center text-sm text-slate-500">
              No engagement data for this filter yet.
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function Chip({ label, value }: { label: string; value: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-2xl border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
      <span className="uppercase tracking-[0.35em] text-slate-400">{label}</span>
      <span>{value}</span>
    </span>
  )
}


