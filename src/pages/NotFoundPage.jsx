import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
        Page not found
      </p>
      <h1 className="mt-3 text-5xl font-bold tracking-tight text-slate-900">404</h1>
      <p className="mt-4 max-w-md text-base leading-7 text-muted">
        This page may have moved, or the link may be incorrect. Head back to the
        challenge dashboard to continue your progress.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          Go to home
        </Link>
        <Link
          to="/dashboard"
          className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          Open dashboard
        </Link>
      </div>
    </main>
  );
}
