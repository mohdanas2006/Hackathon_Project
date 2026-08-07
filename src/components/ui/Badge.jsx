const colors = {
  brand: 'bg-brand-100 text-brand-700',
  streak: 'bg-orange-100 text-orange-700',
  success: 'bg-green-100 text-green-700',
  warning: 'bg-amber-100 text-amber-800',
  muted: 'bg-slate-100 text-slate-600',
  danger: 'bg-red-100 text-red-700',
};

export default function Badge({ children, color = 'brand', className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors[color]} ${className}`}>
      {children}
    </span>
  );
}
