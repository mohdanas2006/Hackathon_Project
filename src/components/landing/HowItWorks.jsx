import { howItWorks } from '../../data/mockData';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-slate-200/60 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">How ABTalks works</h2>
          <p className="mt-3 text-slate-600">
            A simple daily loop designed to turn consistency into a portfolio recruiters notice.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((item) => (
            <li key={item.step} className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-brand text-sm font-bold text-white shadow-sm">
                {item.step}
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
