import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { PageHero } from '../components/ui/bits'
import usePageTitle from '../hooks/usePageTitle'
import { galleryCategories, galleryItems } from '../data/gallery'

export default function Gallery() {
  usePageTitle('Gallery')
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const visible = useMemo(
    () => (active === 'All' ? galleryItems : galleryItems.filter((item) => item.category === active)),
    [active],
  )

  useEffect(() => {
    if (lightbox === null) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'ArrowRight') setLightbox((current) => (current + 1) % visible.length)
      if (event.key === 'ArrowLeft')
        setLightbox((current) => (current - 1 + visible.length) % visible.length)
    }

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, visible.length])

  const current = lightbox !== null ? visible[lightbox] : null

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Our machines and workshop"
        text="Photos of our gold jewellery chain making machines, products and workshop."
        image="/images/about1.jpg"
        crumbs={['Gallery']}
      />

      <section className="container-x py-12 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Machine gallery</h2>
            <p className="mt-1 text-xs text-[#7a7067]">
              {visible.length} photos — Click any image to view full size
            </p>
          </div>

          <div className="no-scrollbar flex w-full gap-2 overflow-x-auto pb-1 sm:w-auto">
            {galleryCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActive(category)
                  setLightbox(null)
                }}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active === category
                    ? 'bg-[#1a1410] text-white shadow'
                    : 'border border-line bg-white text-mist hover:border-accent-light hover:text-accent-dark'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (index % 6) * 0.04 }}
              onClick={() => setLightbox(index)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink text-left"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover opacity-90 transition-all duration-700 group-hover:scale-110 group-hover:opacity-60"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#1a1410]/90 via-[#1a1410]/10 to-transparent" />
              <span className="absolute right-3 top-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-white/90 text-ink-2 opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-light">
                  {item.category}
                </span>
                <span className="mt-1 block font-display text-base font-bold text-white">
                  {item.title}
                </span>
                <span className="mt-0.5 block text-[11px] text-[#d6cdc2]">{item.desc}</span>
              </span>
            </motion.button>
          ))}
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl bg-[#2b2018]">
          <div className="relative grid gap-6 p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="relative lg:col-span-8">
              <span className="kicker text-accent-light">Visit Us</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                See our machines before you decide
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#d6cdc2]">
                Visit us in Agra and see our gold jewellery chain making machines. Our team will
                guide you with machine selection, operation and after-sales support.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link to="/contact" className="btn-primary">
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/products" className="btn-light">
                Browse Machines
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] flex flex-col bg-[#1a1410]/95 p-4 backdrop-blur-sm sm:p-8"
          >
            <div className="flex items-center justify-between text-white">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-light">
                  {current.category}
                </p>
                <p className="mt-1 font-display text-base font-bold">{current.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close image"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent-light hover:text-accent-light"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-4 py-4">
              <motion.img
                key={current.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={current.src}
                alt={current.title}
                onClick={(event) => event.stopPropagation()}
                className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    setLightbox((lightbox - 1 + visible.length) % visible.length)
                  }}
                  aria-label="Previous image"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent-light hover:text-accent-light"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="min-w-[60px] text-center text-xs text-[#a89e93]">{lightbox + 1} / {visible.length}</span>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    setLightbox((lightbox + 1) % visible.length)
                  }}
                  aria-label="Next image"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent-light hover:text-accent-light"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <p className="text-center text-[11px] text-[#a89e93]">
              {current.desc} • {lightbox + 1} / {visible.length} • Use arrow keys to browse
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
