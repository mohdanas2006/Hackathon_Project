import Card from '../ui/Card';
import { benefits } from '../../data/mockData';

export default function Benefits() {
  return (
    <section id="benefits" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Why daily streaks matter</h2>
          <p className="mt-3 text-slate-600">
            Motivation fades. Systems don&apos;t. ABTalks turns daily coding into a habit with real accountability.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <Card key={benefit.title} hover className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl" role="img" aria-hidden="true">
                {benefit.icon}
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">{benefit.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{benefit.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
