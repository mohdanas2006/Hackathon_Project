import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
import { student } from '../../data/mockData';

export default function Hero() {
  return (
    <section className="gradient-subtle overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Badge color="brand" className="mb-4">ABTalks Hackathon · Problem Statement 1</Badge>
            <h1 className="text-balance text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              60 days of coding.
              <span className="block text-brand-600">One streak at a time.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              ABTalks is a structured 60-day challenge for students who want to build real skills, 
              grow a public portfolio, and develop the discipline top developers swear by.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button as={Link} to="/dashboard" size="lg" className="w-full sm:w-auto">
                Start the 60-Day Challenge
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
              <Button as="a" href="#how-it-works" variant="secondary" size="lg" className="w-full sm:w-auto">
                See how it works
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-success-500" />
                8,300+ students enrolled
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-streak-500">🔥</span>
                Avg. streak: 14 days
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-brand-500/10 blur-2xl" aria-hidden="true" />
            <Card className="relative overflow-hidden">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">Live preview</p>
                  <p className="text-sm font-semibold text-slate-800">Student Dashboard</p>
                </div>
                <Badge color="streak">Day 12</Badge>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                    {student.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Hey, {student.name}! 👋</p>
                    <p className="text-xs text-muted">{student.track}</p>
                  </div>
                  <div className="ml-auto text-right">
                    <p className="text-lg font-bold text-streak-500">🔥 {student.currentStreak}</p>
                    <p className="text-[10px] text-muted">day streak</p>
                  </div>
                </div>
                <ProgressBar value={student.completionPercent} label={`Day ${student.currentDay} of ${student.totalDays}`} />
                <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-3">
                  <p className="text-xs font-medium text-brand-700">Today&apos;s task</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-800">{student.currentDay}. Build a Responsive Portfolio Section</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
