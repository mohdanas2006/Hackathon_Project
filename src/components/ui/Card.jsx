export default function Card({ children, className = '', padding = true, hover = false }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white card-shadow ${padding ? 'p-5' : ''} ${hover ? 'transition-shadow duration-200 hover:card-shadow hover:border-slate-300/80' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
