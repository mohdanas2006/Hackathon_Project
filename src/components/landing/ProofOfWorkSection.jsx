import Card from '../ui/Card';
import Badge from '../ui/Badge';

export default function ProofOfWorkSection() {
  return (
    <section className="border-y border-slate-200/60 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Badge color="brand" className="mb-4">Proof of work</Badge>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              GitHub commits + LinkedIn posts = your public resume
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Every completed day requires two things: code pushed to GitHub and a LinkedIn post 
              sharing what you learned. Recruiters see your consistency. Peers see your growth.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                GitHub commit with a descriptive message for each day
              </li>
              <li className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                LinkedIn post documenting your build and learnings
              </li>
              <li className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Tracked automatically on your dashboard
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <Card className="border-slate-800 bg-slate-900 text-white">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.395-.135-.345-.72-1.395-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.515.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.635.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
                github.com/anas-dev/portfolio-challenge
              </div>
              <p className="mt-3 font-mono text-sm text-green-400">+ feat: add responsive portfolio section (Day 12)</p>
              <p className="mt-1 text-xs text-slate-500">Committed 2 hours ago · 3 files changed</p>
            </Card>

            <Card>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">in</div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Anas · Day 12 Update</p>
                  <p className="text-xs text-muted">Just now</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Day 12 of my 60-day coding challenge! Built a fully responsive portfolio section 
                with CSS Grid. Mobile-first design is a game changer. #ABTalks #60DayChallenge
              </p>
              <div className="mt-3 flex gap-2">
                <Badge color="success">Posted</Badge>
                <Badge color="muted">47 reactions</Badge>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
