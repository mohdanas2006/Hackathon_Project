import { Link, useLocation } from 'react-router-dom';
import Button from '../ui/Button';

export default function Header({ variant = 'landing' }) {
  const location = useLocation();
  const isApp = variant === 'app';

  return (
    <header className={`sticky top-0 z-40 border-b border-slate-200/60 bg-white/90 backdrop-blur-md ${isApp ? 'lg:pl-0' : ''}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 group" aria-label="ABTalks home">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-brand text-sm font-bold text-white shadow-sm transition-transform group-hover:scale-105">
            AB
          </div>
          <div className="leading-tight">
            <span className="block text-base font-bold text-slate-900">ABTalks</span>
            {isApp && <span className="hidden text-xs text-muted sm:block">60-Day Challenge</span>}
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {!isApp && (
            <>
              <a href="#tracks" className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600">Tracks</a>
              <a href="#how-it-works" className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600">How it works</a>
              <a href="#benefits" className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600">Benefits</a>
            </>
          )}
          {isApp && (
            <>
              <Link to="/dashboard" className={`text-sm font-medium transition-colors ${location.pathname === '/dashboard' ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'}`}>
                Dashboard
              </Link>
              <Link to="/day/12" className={`text-sm font-medium transition-colors ${location.pathname.startsWith('/day') ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'}`}>
                Today&apos;s Task
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {isApp ? (
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700" aria-label="Student avatar">
              A
            </div>
          ) : (
            <Button as={Link} to="/dashboard" size="sm">
              Go to Dashboard
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
