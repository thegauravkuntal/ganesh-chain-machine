import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ kicker, title, text, align = 'center', dark = false }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center'
  return (
    <div className={`flex flex-col ${alignment} ${align === 'center' ? 'mx-auto max-w-2xl' : ''}`}>
      {kicker && <span className={`kicker ${dark ? 'text-accent-light' : ''}`}>{kicker}</span>}
      <h2
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? 'text-white' : ''
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-sm leading-relaxed sm:text-base ${dark ? 'text-[#a89e93]' : 'text-[#7a7067]'}`}>
          {text}
        </p>
      )}
    </div>
  )
}

export function Stars({ rating = 5, className = 'h-4 w-4' }) {
  return (
    <span className="flex items-center gap-0.5 text-accent-light">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 20 20"
          className={`${className} ${star <= Math.round(rating) ? 'fill-current' : 'fill-line'}`}
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.2 1 5.8L10 15l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  )
}

export function PageHero({ eyebrow, title, text, image = '/images/factory.jpg', crumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-[#1a1410]">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a1410] via-[#1a1410]/85 to-[#1a1410]/30" />
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="container-x relative py-16 sm:py-24">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#a89e93]">
          <Link to="/" className="transition hover:text-accent-light">
            Home
          </Link>
          {crumbs.map((crumb) => (
            <span key={crumb} className="flex items-center gap-2">
              <ChevronRight className="h-3 w-3" />
              <span className="text-[#d6cdc2]">{crumb}</span>
            </span>
          ))}
        </nav>
        {eyebrow && <span className="kicker text-accent-light">{eyebrow}</span>}
        <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {text && <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#d6cdc2] sm:text-base">{text}</p>}
      </div>
    </section>
  )
}
