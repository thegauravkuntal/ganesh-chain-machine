import { Link } from 'react-router-dom'

export default function Logo({ light = false, compact = false, className = '' }) {
  return (
    <Link to="/" className={`group flex shrink-0 items-center gap-3 ${className}`} aria-label="Ganesh Chain Machine home">
      <img
        src="/images/logo.jpg"
        alt="Ganesh Chain Machine"
        className={`${compact ? 'h-10' : 'h-14 sm:h-16'} w-auto max-h-[64px] object-contain ${light ? 'bg-white/95 p-1 rounded-md' : ''}`}
      />
      {!compact && (
        <span className="sr-only">Ganesh Chain Machine</span>
      )}
    </Link>
  )
}
