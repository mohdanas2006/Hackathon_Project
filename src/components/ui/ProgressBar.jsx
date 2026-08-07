export default function ProgressBar({ value, max = 100, label, showLabel = true, size = 'md', className = '' }) {
  const percent = Math.min(100, Math.round((value / max) * 100));

  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-3.5' };

  return (
    <div className={className}>
      {showLabel && label && (
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">{label}</span>
          <span className="font-semibold text-brand-600">{percent}%</span>
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-slate-100 ${heights[size]}`}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
      >
        <div
          className={`${heights[size]} rounded-full bg-gradient-to-r from-brand-500 to-brand-600 transition-all duration-500 ease-out`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
