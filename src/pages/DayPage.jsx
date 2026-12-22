import { Link, useParams } from 'react-router-dom';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { getChallenge, student } from '../data/mockData';
import { parseChallengeDay } from '../utils/dayNumber';
import { DailyMomentum, RequirementsChecklist, ProofOfWorkForm } from '../components/day/DayComponents';

export default function DayPage() {
  const { dayNum } = useParams();
  const day = parseChallengeDay(dayNum, student.totalDays, 12);
  const challenge = getChallenge(day);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
        <Link to="/dashboard" className="hover:text-brand-600 transition-colors">Dashboard</Link>
        <span>/</span>
        <span className="font-medium text-slate-700">Day {day}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge color="brand">Day {day} of {student.totalDays}</Badge>
            <Badge color="muted">{challenge.difficulty}</Badge>
            <Badge color="muted">⏱ {challenge.estimatedTime}</Badge>
          </div>
          <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">{challenge.title}</h1>
          <p className="mt-1 text-sm text-muted">{challenge.subtitle}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Task description */}
          <Card>
            <h2 className="font-semibold text-slate-900">Task Description</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{challenge.description}</p>

            <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50/50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">What to build</p>
              <p className="mt-2 text-sm font-medium text-slate-800">{challenge.buildGoal}</p>
            </div>
          </Card>

          <RequirementsChecklist day={day} requirements={challenge.requirements} />

          {/* Tips */}
          <Card>
            <h3 className="font-semibold text-slate-900">Helpful Tips</h3>
            <ul className="mt-4 space-y-3">
              {challenge.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                    {i + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </Card>

          <ProofOfWorkForm day={day} />
        </div>

        <div className="space-y-6">
          <DailyMomentum day={day} />

          {/* Difficulty card */}
          <Card>
            <h3 className="font-semibold text-slate-900">Challenge Info</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Difficulty</dt>
                <dd className="font-medium text-slate-800">{challenge.difficulty}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Estimated time</dt>
                <dd className="font-medium text-slate-800">{challenge.estimatedTime}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Track</dt>
                <dd className="font-medium text-slate-800">{student.track}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Requirements</dt>
                <dd className="font-medium text-slate-800">{challenge.requirements.length} items</dd>
              </div>
            </dl>
          </Card>

          {/* Previous / Next */}
          <Card>
            <h3 className="font-semibold text-slate-900">Navigation</h3>
            <div className="mt-3 flex flex-col gap-2">
              {day > 1 && (
                <Link to={`/day/${day - 1}`} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50">
                  ← Day {day - 1}
                </Link>
              )}
              {day < student.totalDays && (
                <Link to={`/day/${day + 1}`} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50">
                  Day {day + 1} →
                </Link>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
