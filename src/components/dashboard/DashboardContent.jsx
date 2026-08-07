import Card from '../ui/Card';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';
import Button from '../ui/Button';
import { Link } from 'react-router-dom';
import { student, recentActivity, challengeDays, dashboardStates } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export default function DashboardContent() {
  const { dashboardState, setDashboardState } = useApp();
  const state = dashboardStates[dashboardState];
  const streak = state.streak ?? student.currentStreak;
  const isEmpty = state.emptyProfile;
  const isMissed = state.missedDay;
  const isFirstDay = dashboardState === 'firstDay';

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* State switcher — demo control for hackathon judges */}
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Dashboard state preview">
        {Object.entries(dashboardStates).map(([key, val]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={dashboardState === key}
            onClick={() => setDashboardState(key)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${dashboardState === key ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'}`}
          >
            {val.label}
          </button>
        ))}
      </div>

      {/* Greeting + Streak */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {isFirstDay ? `Welcome, ${student.name}! 🎉` : `Hey, ${student.name}! 👋`}
          </h1>
          <p className="mt-1 text-sm text-muted">{student.track}</p>
        </div>
        <Card className={`flex items-center gap-4 sm:min-w-[180px] ${isMissed ? 'border-amber-200 bg-amber-50/50' : ''}`}>
          <div className="text-3xl" role="img" aria-label="Streak fire">{isMissed ? '💔' : isFirstDay ? '✨' : '🔥'}</div>
          <div>
            <p className="text-2xl font-bold text-slate-900">{streak}</p>
            <p className="text-xs text-muted">{isFirstDay ? 'Start your streak' : isMissed ? 'Streak reset' : 'Day streak'}</p>
          </div>
        </Card>
      </div>

      {/* Status banner */}
      {(isMissed || isFirstDay || isEmpty) && (
        <div className={`mt-4 rounded-xl border px-4 py-3 text-sm ${isMissed ? 'border-amber-200 bg-amber-50 text-amber-900' : isEmpty ? 'border-slate-200 bg-slate-50 text-slate-700' : 'border-brand-200 bg-brand-50 text-brand-800'}`}>
          {state.message}
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Today's task */}
          <Card>
            <div className="flex items-start justify-between gap-3">
              <div>
                <Badge color="brand">Today&apos;s Task</Badge>
                <h2 className="mt-2 text-lg font-bold text-slate-900">Day {student.currentDay}: Build a Responsive Portfolio Section</h2>
                <p className="mt-1 text-sm text-muted">HTML, CSS & Flexbox/Grid · ~2–3 hours</p>
              </div>
              <Badge color={isMissed ? 'warning' : 'streak'}>Day {student.currentDay}/{student.totalDays}</Badge>
            </div>
            <Button as={Link} to="/day/12" className="mt-4 w-full sm:w-auto" variant="streak">
              Continue Day {student.currentDay}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
          </Card>

          {/* Progress */}
          <Card>
            <h3 className="font-semibold text-slate-900">Challenge Progress</h3>
            <div className="mt-4">
              <ProgressBar
                value={isFirstDay ? 0 : student.completionPercent}
                label={`Day ${isFirstDay ? 1 : student.currentDay} of ${student.totalDays}`}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-lg font-bold text-brand-600">{isFirstDay ? 0 : student.currentDay}</p>
                <p className="text-[11px] text-muted">Days done</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-lg font-bold text-brand-600">{isFirstDay ? 0 : student.completionPercent}%</p>
                <p className="text-[11px] text-muted">Complete</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-lg font-bold text-streak-500">{streak}</p>
                <p className="text-[11px] text-muted">Streak</p>
              </div>
            </div>
          </Card>

          {/* Recent activity */}
          <Card>
            <h3 className="font-semibold text-slate-900">Recent Activity</h3>
            {isFirstDay ? (
              <p className="mt-4 text-sm text-muted">No activity yet. Complete your first task to get started!</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {recentActivity.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition-colors hover:bg-slate-50">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-100 text-xs font-bold text-green-700">
                      D{item.day}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-800">{item.title}</p>
                      <p className="text-xs text-muted">{item.time}</p>
                    </div>
                    <Badge color="success">Done</Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Achievement */}
          <Card className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-2xl">🏅</div>
            <h3 className="mt-3 font-semibold text-slate-900">{isFirstDay ? 'New Challenger' : student.achievement}</h3>
            <p className="mt-1 text-xs text-muted">
              {isFirstDay
                ? 'Complete Day 1 to earn your first badge'
                : `Next: ${student.nextAchievement} at ${student.nextAchievementAt} days`}
            </p>
          </Card>

          {/* Proof status */}
          <Card>
            <h3 className="font-semibold text-slate-900">Proof of Work</h3>
            {isEmpty ? (
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-dashed border-slate-300 p-4 text-center">
                  <p className="text-sm text-muted">No profiles connected</p>
                  <button type="button" className="mt-2 text-sm font-semibold text-brand-600 hover:text-brand-700">
                    Connect GitHub & LinkedIn
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <ProofStatusItem
                  platform="GitHub"
                  status={isFirstDay ? 'pending' : 'done'}
                  detail={isFirstDay ? 'Not submitted yet' : 'Day 11 commit verified'}
                  icon="gh"
                />
                <ProofStatusItem
                  platform="LinkedIn"
                  status={isFirstDay ? 'pending' : 'done'}
                  detail={isFirstDay ? 'Not posted yet' : 'Day 11 post published'}
                  icon="in"
                />
                <ProofStatusItem
                  platform="Today"
                  status="pending"
                  detail="Day 12 proof pending"
                  icon="📋"
                />
              </div>
            )}
          </Card>

          {/* Challenge days timeline */}
          <Card>
            <h3 className="font-semibold text-slate-900">Challenge Days</h3>
            <ul className="mt-4 space-y-2">
              {challengeDays.map((d) => (
                <li key={d.day}>
                  <Link
                    to={d.status === 'current' ? '/day/12' : '#'}
                    className={`flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors ${d.status === 'current' ? 'bg-brand-50 font-semibold text-brand-700' : d.status === 'completed' ? 'text-slate-600 hover:bg-slate-50' : 'text-muted'}`}
                  >
                    <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${d.status === 'completed' ? 'bg-green-100 text-green-700' : d.status === 'current' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                      {d.status === 'completed' ? '✓' : d.day}
                    </span>
                    <span className="flex-1 truncate">Day {d.day}: {d.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ProofStatusItem({ platform, status, detail, icon }) {
  const isDone = status === 'done';
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
      <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${icon === 'gh' ? 'bg-slate-900 text-white' : icon === 'in' ? 'bg-blue-600 text-white' : 'bg-slate-100'}`}>
        {icon === 'gh' ? 'GH' : icon === 'in' ? 'in' : icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800">{platform}</p>
        <p className="truncate text-xs text-muted">{detail}</p>
      </div>
      <Badge color={isDone ? 'success' : 'warning'}>{isDone ? 'Done' : 'Pending'}</Badge>
    </div>
  );
}
