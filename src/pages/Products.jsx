import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { ArrowRight, Filter, Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHero } from '../components/ui/bits'
import ProductCard from '../components/products/ProductCard'
import WhatsAppIcon from '../components/ui/WhatsAppIcon'
import usePageTitle from '../hooks/usePageTitle'
import { categories, products } from '../data/products'
import { defaultWaMessage, waLink } from '../data/site'

const sortOptions = [
  { value: 'featured', label: 'Featured first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
]

export default function Products() {
  usePageTitle('Products')
  const [params, setParams] = useSearchParams()
  const activeCategory = params.get('category') || 'all'
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const setCategory = (slug) => {
    const next = new URLSearchParams(params)
    if (slug === 'all') next.delete('category')
    else next.set('category', slug)
    setParams(next)
    setFiltersOpen(false)
  }

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = products.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory
      const matchesQuery =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.short.toLowerCase().includes(term) ||
        product.categoryName.toLowerCase().includes(term)
      return matchesCategory && matchesQuery
    })

    return [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating') return b.rating - a.rating
      return Number(b.featured) - Number(a.featured) || b.rating - a.rating
    })
  }, [activeCategory, query, sort])

  const activeName =
    activeCategory === 'all'
      ? 'All Machines'
      : categories.find((category) => category.slug === activeCategory)?.name || 'Machines'

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#a89e93]">Categories</p>
        <div className="mt-3 space-y-1.5">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
              activeCategory === 'all'
                ? 'bg-[#1a1410] text-white'
                : 'text-mist hover:bg-surface'
            }`}
          >
            All Machines
            <span className="text-[10px] opacity-70">{products.length}</span>
          </button>
          {categories.map((category) => {
            const count = products.filter((product) => product.category === category.slug).length
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => setCategory(category.slug)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                  activeCategory === category.slug
                    ? 'bg-[#1a1410] text-white'
                    : 'text-mist hover:bg-surface'
                }`}
              >
                <span className="truncate">{category.name}</span>
                <span className="text-[10px] opacity-70">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="rounded-2xl bg-[#2b2018] p-5">
        <p className="font-display text-sm font-bold text-white">Need help choosing?</p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#a89e93]">
          Tell us your chain type and size. We will help you select the right gold chain making machine.
        </p>
        <a
          href={waLink(defaultWaMessage)}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1fb959]"
        >
          <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
        </a>
        <Link
          to="/contact"
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-line transition hover:border-accent-light/50 hover:text-accent-light"
        >
          Send Enquiry <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )

  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="Gold jewellery chain making machines"
        text="Explore our range of gold chain making machines including box, curb, ball, rope, soldering and faceting machines."
        image="/images/slider1.jpg"
        crumbs={['Products']}
      />

      <section className="container-x py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">{filterPanel}</div>
          </aside>

          <div className="lg:col-span-9">
            <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-3 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-2 rounded-xl bg-[#faf8f5] px-3.5">
                <Search className="h-4 w-4 shrink-0 text-[#a89e93]" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search machines..."
                  className="w-full bg-transparent py-2.5 text-sm text-ink-2 outline-none placeholder:text-[#a89e93]"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                    <X className="h-4 w-4 text-[#a89e93] hover:text-[#5a4a3d]" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFiltersOpen((open) => !open)}
                  className="flex items-center gap-2 rounded-xl border border-line px-3.5 py-2.5 text-xs font-semibold text-[#5a4a3d] lg:hidden"
                >
                  <Filter className="h-4 w-4" /> Filters
                </button>
                <div className="flex items-center gap-2 rounded-xl border border-line px-3 py-2">
                  <SlidersHorizontal className="h-4 w-4 text-[#a89e93]" />
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    className="bg-transparent text-xs font-medium text-[#5a4a3d] outline-none"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {filtersOpen && (
              <div className="mt-3 rounded-2xl border border-line bg-white p-4 lg:hidden">
                {filterPanel}
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">{activeName}</h2>
                <p className="mt-1 text-xs text-[#7a7067]">
                  Showing {filtered.length} of {products.length} machines
                </p>
              </div>
              {(activeCategory !== 'all' || query) && (
                <button
                  type="button"
                  onClick={() => {
                    setCategory('all')
                    setQuery('')
                  }}
                  className="text-xs font-semibold text-accent-dark hover:underline"
                >
                  Reset filters
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-[#d6cdc2] bg-[#faf8f5] py-20 text-center">
                <p className="font-display text-lg font-bold text-ink">No machines found</p>
                <p className="mx-auto mt-2 max-w-sm text-sm text-[#7a7067]">
                  Try a different keyword or category. We also provide guidance for custom requirements.
                </p>
                <Link to="/contact" className="btn-primary mt-5">
                  Share Your Requirement <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            <div className="mt-10 rounded-2xl border border-[#ead9c5] bg-[#faf6f1] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
                <p className="font-display text-base font-bold text-ink">
                  Prices are indicative — get an exact quotation
                </p>
                <p className="mt-1 text-xs leading-relaxed text-mist">
                  Final pricing depends on machine model, specifications and delivery location. Contact us for the best price.
                </p>
              </div>
              <Link to="/contact" className="btn-dark mt-4 shrink-0 sm:mt-0">
                Request Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
