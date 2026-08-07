import { useState, useEffect } from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { todayTask, student } from '../../data/mockData';

export function DailyMomentum({ day }) {
  const { getDayProgress } = useApp();
  const progress = getDayProgress(day);
  const checkedCount = Object.values(progress.requirements || {}).filter(Boolean).length;
  const totalReqs = todayTask.requirements.length;
  const momentum = progress.proofSubmitted
    ? 100
    : progress.taskComplete
      ? 75
      : checkedCount > 0
        ? 25 + (checkedCount / totalReqs) * 50
        : 10;

  return (
    <Card className="border-brand-200 bg-gradient-to-br from-brand-50/80 to-white">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Daily Momentum</p>
          <h3 className="mt-1 font-semibold text-slate-900">Today&apos;s goal: Complete Day {day}</h3>
        </div>
        <Badge color="streak">🔥 {student.currentStreak} streak</Badge>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs text-muted">
          <span>Momentum</span>
          <span className="font-semibold text-brand-600">{Math.round(momentum)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-brand-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-streak-500 transition-all duration-500"
            style={{ width: `${momentum}%` }}
          />
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-brand-100 bg-white/80 p-3 text-sm text-slate-700">
        <p className="font-medium text-slate-900">Streak protection</p>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          Complete today&apos;s task and submit proof before midnight to keep your {student.currentStreak}-day streak alive.
          Missing a day resets your streak to zero — but you can always restart!
        </p>
      </div>

      {!progress.taskComplete && (
        <p className="mt-3 text-xs font-medium text-brand-700">
          💡 Tip: Check off requirements as you go to track momentum.
        </p>
      )}
    </Card>
  );
}

export function RequirementsChecklist({ day, requirements }) {
  const { getDayProgress, toggleRequirement } = useApp();
  const progress = getDayProgress(day);

  return (
    <Card>
      <h3 className="font-semibold text-slate-900">Requirements Checklist</h3>
      <ul className="mt-4 space-y-2">
        {requirements.map((req) => {
          const checked = progress.requirements?.[req.id] || false;
          return (
            <li key={req.id}>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-100 p-3 transition-colors hover:bg-slate-50 has-[:checked]:border-green-200 has-[:checked]:bg-green-50/50">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleRequirement(day, req.id)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                <span className={`text-sm ${checked ? 'text-slate-500 line-through' : 'text-slate-700'}`}>
                  {req.text}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

export function ProofOfWorkForm({ day }) {
  const { getDayProgress, submitProof, markTaskComplete } = useApp();
  const progress = getDayProgress(day);
  const [github, setGithub] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (progress.github) setGithub(progress.github);
    if (progress.linkedin) setLinkedin(progress.linkedin);
  }, [progress.github, progress.linkedin]);

  if (progress.proofSubmitted) {
    return <CompletionState day={day} github={progress.github} linkedin={progress.linkedin} />;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!github.trim() || !linkedin.trim()) {
      setError('Please fill in both GitHub and LinkedIn fields.');
      return;
    }
    if (!progress.taskComplete) {
      markTaskComplete(day);
    }
    submitProof(day, { github: github.trim(), linkedin: linkedin.trim() });
  }

  return (
    <Card>
      <h3 className="font-semibold text-slate-900">Proof of Work</h3>
      <p className="mt-1 text-sm text-muted">Submit your GitHub commit and LinkedIn post to complete Day {day}.</p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label htmlFor="github" className="block text-sm font-medium text-slate-700">
            GitHub Repository / Commit URL
          </label>
          <input
            id="github"
            type="url"
            value={github}
            onChange={(e) => { setGithub(e.target.value); setError(''); }}
            placeholder="https://github.com/anas-dev/portfolio-challenge/commit/abc123"
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <div>
          <label htmlFor="linkedin" className="block text-sm font-medium text-slate-700">
            LinkedIn Post URL
          </label>
          <input
            id="linkedin"
            type="url"
            value={linkedin}
            onChange={(e) => { setLinkedin(e.target.value); setError(''); }}
            placeholder="https://linkedin.com/posts/anas-dev_day12..."
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        {error && <p className="text-sm text-red-600" role="alert">{error}</p>}

        <div className="flex flex-col gap-2 sm:flex-row">
          {!progress.taskComplete && (
            <Button type="button" variant="secondary" onClick={() => markTaskComplete(day)} className="flex-1">
              Mark Task Complete
            </Button>
          )}
          {progress.taskComplete && (
            <div className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              Task marked complete
            </div>
          )}
          <Button type="submit" variant="success" className="flex-1">
            Submit Proof
          </Button>
        </div>
      </form>
    </Card>
  );
}

function CompletionState({ day, github, linkedin }) {
  return (
    <Card className="border-green-200 bg-green-50/50 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-3xl">🎉</div>
      <h3 className="mt-4 text-xl font-bold text-slate-900">Day {day} Complete!</h3>
      <p className="mt-2 text-sm text-slate-600">
        Great work! Your proof has been submitted. Your streak continues tomorrow.
      </p>
      <div className="mt-4 space-y-2 text-left text-sm">
        <p className="truncate rounded-lg bg-white px-3 py-2 text-muted">
          <span className="font-medium text-slate-700">GitHub:</span> {github}
        </p>
        <p className="truncate rounded-lg bg-white px-3 py-2 text-muted">
          <span className="font-medium text-slate-700">LinkedIn:</span> {linkedin}
        </p>
      </div>
      <Badge color="success" className="mt-4">Streak protected · Day {day} done</Badge>
    </Card>
  );
}
