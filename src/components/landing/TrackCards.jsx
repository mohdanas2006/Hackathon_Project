import { useState } from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { tracks } from '../../data/mockData';

export default function TrackCards() {
  const [selected, setSelected] = useState('frontend');

  return (
    <section id="tracks" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Choose your track</h2>
          <p className="mt-3 text-slate-600">
            Every track follows the same 60-day rhythm — daily tasks, proof of work, and streak tracking.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map((track) => {
            const isSelected = selected === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelected(track.id)}
                className="text-left"
                aria-pressed={isSelected}
              >
                <Card
                  hover
                  className={`h-full transition-all duration-200 ${isSelected ? 'border-brand-400 ring-2 ring-brand-500/20' : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-2xl" role="img" aria-hidden="true">{track.icon}</span>
                    {track.popular && <Badge color="streak">Popular</Badge>}
                  </div>
                  <h3 className="mt-3 font-semibold text-slate-900">{track.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{track.description}</p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-muted">
                    <span>{track.days} days</span>
                    <span>·</span>
                    <span>{track.students} students</span>
                  </div>
                </Card>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
