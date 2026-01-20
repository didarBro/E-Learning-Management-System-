'use client'

import { Activity, GraduationCap, LineChart, Sparkles } from 'lucide-react'
import { useInstructorDashboard } from '@/context/InstructorDashboardContext'

const gradientCard =
  'rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-[0_25px_80px_-40px_rgba(15,23,42,.5)] backdrop-blur'

export default function InstructorDashboardPage() {
  const { courses, assignments, studentEngagement } = useInstructorDashboard()

  const publishedCourses = courses.filter((course) => course.status === 'Published').length
  const totalLearners = courses.reduce((sum, course) => sum + course.students, 0)
  const activeAssignments = assignments.filter((assignment) => assignment.status === 'Open').length
  const avgCompletion =
    studentEngagement.length === 0
      ? 0
      : Math.round(
          studentEngagement.reduce((sum, record) => sum + record.completionRate, 0) /
            studentEngagement.length,
        )

  const topCourses = [...courses]
    .sort((a, b) => b.students - a.students)
    .slice(0, 3)

  const upcomingAssignments = assignments
    .filter((assignment) => assignment.status === 'Open')
    .slice(0, 3)

  const highImpactStudents = studentEngagement
    .sort((a, b) => b.interactionScore - a.interactionScore)
    .slice(0, 4)

  return (
    <div className="space-y-8">
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <article className={`${gradientCard}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
            Active learners
          </p>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-4xl font-bold text-slate-900">{totalLearners}</p>
              <p className="text-sm text-emerald-600">+18% vs last month</p>
            </div>
            <GraduationCap className="h-12 w-12 text-slate-300" />
          </div>
        </article>

        <article className={`${gradientCard}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
            Published courses
          </p>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-4xl font-bold text-slate-900">{publishedCourses}</p>
              <p className="text-sm text-slate-500">Ready for enrollment</p>
            </div>
            <Sparkles className="h-12 w-12 text-slate-300" />
          </div>
        </article>

        <article className={`${gradientCard}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
            Open assessments
          </p>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-4xl font-bold text-slate-900">{activeAssignments}</p>
              <p className="text-sm text-slate-500">Awaiting submissions</p>
            </div>
            <ClipboardIcon />
          </div>
        </article>

        <article className={`${gradientCard}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
            Completion rate
          </p>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-4xl font-bold text-slate-900">{avgCompletion}%</p>
              <p className="text-sm text-emerald-600">Trending upward</p>
            </div>
            <LineChart className="h-12 w-12 text-slate-300" />
          </div>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-6">
        <div className="lg:col-span-4">
          <div className={`${gradientCard}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                  Top courses
                </p>
                <h2 className="text-xl font-semibold text-slate-900">Momentum for this week</h2>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {topCourses.map((course) => (
                <div
                  key={course.id}
                  className="flex items-start justify-between rounded-2xl border border-slate-100 p-4"
                >
                  <div>
                    <p className="text-base font-semibold text-slate-900">{course.title}</p>
                    <p className="text-sm text-slate-500">{course.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-900">{course.students}</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">learners</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className={`${gradientCard}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
              Upcoming assessments
            </p>
            <div className="mt-4 space-y-4">
              {upcomingAssignments.map((assignment) => (
                <div key={assignment.id} className="rounded-2xl border border-slate-100 p-4">
                  <p className="text-sm font-semibold text-slate-900">{assignment.title}</p>
                  <p className="text-sm text-slate-500">
                    Due {new Date(assignment.dueDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
              {upcomingAssignments.length === 0 && (
                <p className="text-sm text-slate-500">No pending assignments this week.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={`${gradientCard}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
              High impact students
            </p>
            <h2 className="text-xl font-semibold text-slate-900">Most engaged learners</h2>
          </div>
          <Activity className="h-10 w-10 text-slate-300" />
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {highImpactStudents.map((record) => (
            <div key={record.id} className="rounded-2xl border border-slate-100 p-4">
              <p className="text-base font-semibold text-slate-900">{record.name}</p>
              <p className="text-sm text-slate-500">{record.courseTitle}</p>
              <div className="mt-3 space-y-2 text-sm text-slate-500">
                <ProgressBar label="Progress" value={record.progress} />
                <ProgressBar label="Completion" value={record.completionRate} intent="emerald" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function ProgressBar({
  label,
  value,
  intent = 'slate',
}: {
  label: string
  value: number
  intent?: 'slate' | 'emerald'
}) {
  const colors = intent === 'emerald' ? 'bg-emerald-500' : 'bg-slate-900'
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="mt-1 h-2 rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${colors}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function ClipboardIcon() {
  return (
    <div className="rounded-2xl bg-slate-100 p-3 text-slate-400">
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <path
          d="M16 4h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect
          x="8"
          y="2"
          width="8"
          height="4"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M9 10h6M9 14h6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}


