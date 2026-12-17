import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Cog, Home, Search } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page Not Found')

  return (
    <section className="relative overflow-hidden bg-[#2b2018] py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-x relative text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-2xl border border-white/10 bg-white/5 text-accent-light">
          <Cog className="h-10 w-10 animate-float-slow" />
        </span>
        <p className="mt-8 font-display text-7xl font-extrabold tracking-tight text-white sm:text-8xl">
          4<span className="text-accent-light">0</span>4
        </p>
        <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
          This page is not in the assembly line
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#a89e93]">
          The page you are looking for may have been moved, renamed or is still under construction.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            <Home className="h-4 w-4" /> Back to Home
          </Link>
          <Link to="/products" className="btn-light">
            Browse Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <Link
          to="/contact"
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#a89e93] transition hover:text-accent-light"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Need help? Contact our team
        </Link>
        <p className="mt-10 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-mist">
          <Search className="h-3 w-3" /> Error 404 · Page not found
        </p>
      </div>
    </section>
  )
}
