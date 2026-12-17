import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Search, X } from 'lucide-react'
import { products, formatINR } from '../../data/products'

const popular = ['Roller Chain', 'Sprocket', 'Conveyor', 'Lifting Chain', 'CNC Machine']

export default function SearchOverlay({ onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    inputRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    return products
      .filter(
        (product) =>
          product.name.toLowerCase().includes(term) ||
          product.categoryName.toLowerCase().includes(term) ||
          product.short.toLowerCase().includes(term),
      )
      .slice(0, 6)
  }, [query])

  const openProduct = (slug) => {
    onClose()
    navigate(`/products/${slug}`)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] overflow-y-auto bg-[#1a1410]/70 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.25 }}
        onClick={(event) => event.stopPropagation()}
        className="mx-auto mt-10 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl sm:mt-20"
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-accent" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search machines, chains, sprockets..."
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-[#a89e93]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[#a89e93] transition hover:bg-surface hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          {query.trim() === '' ? (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a89e93]">
                Popular searches
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {popular.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-mist transition hover:border-accent-light hover:text-accent-dark"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-1">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => openProduct(product.slug)}
                  className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-[#faf8f5]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-14 w-14 shrink-0 rounded-lg object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-wide text-accent-dark">
                      {product.categoryName}
                    </span>
                    <span className="block truncate text-sm font-semibold text-ink">
                      {product.name}
                    </span>
                    <span className="block text-xs text-[#7a7067]">{formatINR(product.price)} {product.unit}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#a89e93]" />
                </button>
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-sm text-[#7a7067]">
              No products found for “{query}”. Try a different keyword.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-surface bg-[#faf8f5] px-5 py-3 text-xs text-[#a89e93]">
          <span>Type to search · Esc to close</span>
          <button
            type="button"
            onClick={() => {
              onClose()
              navigate('/products')
            }}
            className="font-semibold text-mist transition hover:text-accent-dark"
          >
            View all products
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
