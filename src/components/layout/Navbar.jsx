import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Search, ShoppingCart, User, X, Phone, ArrowRight } from 'lucide-react'
import Logo from '../ui/Logo'
import { navLinks, site } from '../../data/site'
import { useCart } from '../../context/CartContext'

export default function Navbar({ onSearchOpen }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { count, openCart } = useCart()
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setMobileOpen(false) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/95 backdrop-blur-md">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-accent-dark' : 'text-mist hover:text-[#1a1410]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-light transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onSearchOpen}
            aria-label="Search products"
            className="grid h-10 w-10 place-items-center rounded-xl text-mist transition hover:bg-surface hover:text-[#1a1410]"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open cart"
            className="relative grid h-10 w-10 place-items-center rounded-xl text-mist transition hover:bg-surface hover:text-[#1a1410]"
          >
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </button>

          <Link
            to="/login"
            className="ml-1 hidden items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-[#5a4a3d] transition hover:border-accent-light hover:text-accent-dark sm:flex"
          >
            <User className="h-4 w-4" />
            Login
          </Link>

          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-dark xl:flex"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-xl text-[#5a4a3d] transition hover:bg-surface lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

    </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#1a1410]/45"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28, ease: 'easeOut' }}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-[340px] flex-col border-l border-line bg-white shadow-2xl"
            >
              <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
                <span className="font-display text-sm font-bold text-ink">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-xl text-mist transition hover:bg-surface hover:text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4">
                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          isActive
                            ? 'bg-[#faf6f1] text-accent-dark'
                            : 'text-[#5a4a3d] hover:bg-[#faf8f5]'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4">
                  <Link
                    to="/login"
                    className="btn-outline justify-center py-2.5 text-sm"
                    onClick={() => setMobileOpen(false)}
                  >
                    <User className="h-4 w-4" /> Login
                  </Link>
                  <a href={site.phoneHref} className="btn-primary justify-center py-2.5 text-sm">
                    <Phone className="h-4 w-4" /> Call Now
                  </a>
                </div>
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white"
                >
                  Get a Quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
