import { Link } from 'react-router-dom';
import Button from '../ui/Button';

export default function LandingCTA() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl gradient-brand px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggIGQ9Ik0zNiAzNGg2djZIMzR6TTAgMzRoNnY2SDB6TTAgMGg2djZIMHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to start your streak?</h2>
            <p className="mx-auto mt-3 max-w-md text-brand-100">
              Join thousands of students building real projects, one day at a time.
            </p>
            <Button as={Link} to="/dashboard" variant="secondary" size="lg" className="mt-8 border-0 bg-white text-brand-700 hover:bg-brand-50">
              Start the 60-Day Challenge
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200/60 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-brand text-xs font-bold text-white">AB</div>
          <span className="text-sm font-semibold text-slate-800">ABTalks</span>
        </div>
        <p className="text-xs text-muted">Hackathon prototype · Mock data · No backend</p>
        <p className="text-xs text-muted">© 2026 ABTalks</p>
      </div>
    </footer>
  );
}
