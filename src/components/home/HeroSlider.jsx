import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Phone, ShieldCheck, Star } from 'lucide-react'
import { stats } from '../../data/site'

const slides = [
  {
    image: '/images/slider1.jpg',
    tag: 'Ganesh Chain Machine • Agra, India',
    title: 'Gold jewellery chain',
    accent: 'making machines.',
    text: 'High-precision machines for making all types of gold jewellery chains. Built for smooth performance, fine finish and long-lasting production.',
    cta: 'Explore Machines',
  },
  {
    image: '/images/slider2.jpg',
    tag: 'Automatic • Accurate • Reliable',
    title: 'Automatic production.',
    accent: 'Perfect chain finish.',
    text: 'From box and curb to rope and ball chains — our machines deliver consistent output, strong joints and beautiful finishing for every design.',
    cta: 'View All Products',
  },
  {
    image: '/images/slider3.jpg',
    tag: 'Quality Build • Service Support',
    title: 'Strong machines for',
    accent: 'growing businesses.',
    text: 'Ganesh Chain Machine provides durable gold chain making solutions with expert guidance, easy operation and dependable after-sales support.',
    cta: 'Get a Quote',
  },
]

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const slide = slides[index]

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [index])

  const goTo = (next) => setIndex((next + slides.length) % slides.length)

  return (
    <section className="relative flex min-h-[560px] flex-col overflow-hidden bg-[#8a7a6a] sm:min-h-[640px] lg:min-h-[760px]">
      <AnimatePresence>
        <motion.img
          key={slide.image}
          src={slide.image}
          alt={slide.title}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[#2b2018]/82 via-[#2b2018]/60 to-[#2b2018]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2b2018]/65 via-transparent to-[#2b2018]/15" />
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="container-x relative flex flex-1 items-center py-16 lg:py-20">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-light/30 bg-accent-light/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d6c9b8]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {slide.tag}
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {slide.title}
                <br />
                <span className="text-accent-light">{slide.accent}</span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#eadfce] sm:text-base">
                {slide.text}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/products" className="btn-primary">
                  {slide.cta} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-light">
                  <Phone className="h-4 w-4" />
                  Request a Quote
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#d6cdc2]">
                <span className="flex items-center gap-1.5">
                  <span className="flex text-accent-light">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                  <strong className="text-white">Trusted Quality</strong>
                </span>
                <span className="hidden h-3 w-px bg-white/20 sm:block" />
                <span>All Gold Jewellery Chain Machines</span>
                <span className="hidden h-3 w-px bg-white/20 sm:block" />
                <span>Pan-India Support</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute right-8 top-1/2 hidden w-64 -translate-y-1/2 xl:block">
          <div className="animate-float-slow rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#d6c9b8]">
              <ShieldCheck className="h-4 w-4" />
              Ganesh Chain Machine
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#eadfce]">
              Complete solutions for gold jewellery chain making — from machine setup to service support.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
              <div>
                <p className="font-display text-2xl font-extrabold text-white">50+</p>
                <p className="text-[10px] uppercase tracking-wider text-[#d6cdc2]">Machine models</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-white">500+</p>
                <p className="text-[10px] uppercase tracking-wider text-[#d6cdc2]">Deliveries</p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 right-4 flex items-center gap-3 sm:bottom-8 sm:gap-4 lg:right-8">
          <span className="hidden font-display text-xs font-semibold text-white/60 sm:inline">
            0{index + 1} <span className="text-white/25">/ 0{slides.length}</span>
          </span>
          <div className="flex items-center gap-2">
            {slides.map((_, dot) => (
              <button
                key={dot}
                type="button"
                onClick={() => setIndex(dot)}
                aria-label={`Go to slide ${dot + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  dot === index ? 'w-8 bg-accent-light' : 'w-4 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
          <div className="hidden items-center gap-1 sm:flex">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent-light hover:text-accent-light"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white transition hover:border-accent-light hover:text-accent-light"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x grid grid-cols-2 gap-x-4 gap-y-5 py-5 sm:grid-cols-4 sm:gap-y-6 sm:py-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 sm:justify-center">
              <p className="font-display text-2xl font-extrabold text-accent-light sm:text-3xl">
                {stat.value}
              </p>
              <p className="max-w-[110px] text-[10px] font-semibold uppercase leading-snug tracking-wider text-[#d6cdc2]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-0.5 w-full bg-white/10">
        <motion.div
          key={index}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 6.5, ease: 'linear' }}
          className="h-full bg-accent-light"
        />
      </div>
    </section>
  )
}
