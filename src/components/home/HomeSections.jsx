import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Check,
  Cog,
  FileText,
  Mail,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
  Wrench,
} from 'lucide-react'
import { Reveal, SectionHeading, Stars } from '../ui/bits'
import ProductCard from '../products/ProductCard'
import EnquiryForm from '../forms/EnquiryForm'
import WhatsAppIcon from '../ui/WhatsAppIcon'
import { categories, products } from '../../data/products'
import { galleryItems } from '../../data/gallery'
import { testimonials } from '../../data/testimonials'
import { certifications, defaultWaMessage, site, stats, waLink } from '../../data/site'

const marqueeItems = [
  'All Gold Jewellery Chain Making Machines',
  'Box • Curb • Rope • Ball Chain Machines',
  'Precision Manufacturing',
  'Strong & Durable Build',
  'Easy Operation',
  'After-Sales Service Support',
  'Custom Machine Solutions',
  'Made in Agra, India',
]

export function TrustMarquee() {
  const items = [...marqueeItems, ...marqueeItems]

  return (
    <section className="overflow-hidden border-y border-white/10 bg-[#2b2018] py-4">
      <div
        className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap"
        style={{ maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)' }}
      >
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a89e93]"
          >
            <BadgeCheck className="h-4 w-4 shrink-0 text-accent" />
            {item}
            <span className="ml-7 h-1 w-1 rounded-full bg-accent/50" />
          </span>
        ))}
      </div>
    </section>
  )
}

export function Categories() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24">
      <div className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#faf6f1]/60 blur-3xl" />

      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              kicker="Our Machine Range"
              title="Complete solutions for gold chain making"
              text="From box chain to rope chain, soldering to diamond cutting — explore our complete range of gold jewellery chain making machines."
              align="left"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/products" className="btn-outline shrink-0">
              View All Machines <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal key={category.slug} delay={index * 0.05}>
              <Link
                to={`/products?category=${category.slug}`}
                className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-2xl bg-ink p-6"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1410] via-[#1a1410]/45 to-transparent" />
                <div className="absolute inset-0 border border-white/0 transition-colors duration-500 group-hover:border-accent-light/40" />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-light/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#1a1410]">
                    {category.count} {category.count === 1 ? 'Machine' : 'Machines'}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white transition-colors group-hover:text-[#d4a46a]">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#d6cdc2]">
                    {category.blurb}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-light">
                    Explore machine
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FeaturedProducts() {
  const tabs = [{ slug: 'all', name: 'All Machines' }, ...categories.slice(0, 5)]
  const [active, setActive] = useState('all')

  const visible = products
    .filter((product) => (active === 'all' ? product.featured : product.category === active))
    .slice(0, 8)

  return (
    <section className="relative overflow-hidden bg-[#faf8f5] py-16 sm:py-24">
      <div className="absolute inset-0 bg-grid opacity-[0.35]" />
      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            kicker="Our Products"
            title="Gold chain making machines built for performance"
            text="Every machine is built with quality materials, tested for smooth operation and backed by reliable after-sales support."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1 sm:justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.slug}
                type="button"
                onClick={() => setActive(tab.slug)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  active === tab.slug
                    ? 'bg-[#1a1410] text-white shadow-lg'
                    : 'border border-line bg-white text-mist hover:border-accent-light hover:text-accent-dark'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 0.05}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/products" className="btn-dark">
            View All Machines <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function BannerSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#2b2018]">
            <img
              src="/images/slider2.jpg"
              alt="Gold chain making machine"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2b2018] via-[#2b2018]/92 to-[#2b2018]/45" />
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

            <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14">
              <div className="lg:col-span-7">
                <span className="kicker text-accent-light">
                  <Sparkles className="h-3.5 w-3.5" /> Custom Machine Solutions
                </span>
                <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                  Need the right machine for your chain design?
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#d6cdc2]">
                  Share your chain type, size and production requirement. We will help you choose the
                  right gold jewellery chain making machine for your business.
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {[
                    'Expert machine guidance',
                    'All types of gold chain machines',
                    'Installation & operation support',
                    'Reliable after-sales service',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-line">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-primary">
                    Discuss Your Requirement <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={waLink('Hello Ganesh Chain Machine, I need guidance for a gold chain making machine. Please help me.')}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-light"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4a46a]">
                    Why Ganesh Chain Machine
                  </p>
                  <div className="mt-4 space-y-4">
                    {[
                      { label: 'Product Range', value: 'All Gold Chain Machines' },
                      { label: 'Machine Quality', value: 'Strong & Precise Build' },
                      { label: 'Support', value: 'Installation & Service' },
                      { label: 'Location', value: 'Agra, Uttar Pradesh' },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 last:border-0 last:pb-0"
                      >
                        <span className="text-xs text-[#a89e93]">{row.label}</span>
                        <span className="text-right text-sm font-semibold text-white">{row.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-2 rounded-xl bg-accent-light/15 px-3 py-2.5 text-[11px] font-medium text-[#ead9c5]">
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    Trusted machines for jewellery manufacturers.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Reveal delay={0.05}>
            <Link
              to="/gallery"
              className="group flex items-center gap-5 rounded-2xl border border-line bg-[#faf8f5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a46a] hover:shadow-xl"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#1a1410] text-accent-light">
                <FileText className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-bold text-ink">
                  Machine photos &amp; workshop gallery
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[#7a7067]">
                  See our gold chain making machines and workshop setup.
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#a89e93] transition-transform group-hover:translate-x-1 group-hover:text-accent" />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              to="/contact"
              className="group flex items-center gap-5 rounded-2xl border border-line bg-[#faf8f5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a46a] hover:shadow-xl"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent-light text-[#1a1410]">
                <Wrench className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-bold text-ink">
                  Machine service, support &amp; guidance
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[#7a7067]">
                  Get help with machine selection, installation and after-sales support.
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#a89e93] transition-transform group-hover:translate-x-1 group-hover:text-accent-dark" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function AboutPreview() {
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/images/about1.jpg"
                alt="Ganesh Chain Machine workshop"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 right-2 hidden w-44 overflow-hidden rounded-2xl border-4 border-white bg-ink shadow-2xl sm:-bottom-6 sm:-right-6 sm:block sm:w-60">
              <img
                src="/images/slider1.jpg"
                alt="Gold chain making machine"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="absolute left-3 top-3 rounded-2xl bg-accent px-3 py-2.5 shadow-xl sm:left-4 sm:top-4 sm:px-4 sm:py-3">
              <p className="font-display text-2xl font-extrabold leading-none text-white sm:text-3xl">15+</p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white/85 sm:text-[10px]">
                Years Experience
              </p>
            </div>

            <div className="absolute -bottom-6 left-4 hidden items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-xl sm:flex">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                <BadgeCheck className="h-4 w-4" />
              </span>
              <span className="text-[11px] font-semibold leading-tight text-[#5a4a3d]">
                Trusted Quality
                <br />
                <span className="text-[#a89e93]">Gold chain machines</span>
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <SectionHeading
              kicker="About Ganesh Chain Machine"
              title="Trusted name in gold chain making machines"
              text="Ganesh Chain Machine is based in Agra and specializes in manufacturing all types of gold jewellery chain making machines. We focus on quality, precision and customer satisfaction."
              align="left"
            />

            <p className="mt-4 text-sm leading-relaxed text-[#7a7067]">
              Led by <strong className="text-ink">Mukesh Sharma (CMD)</strong> and{' '}
              <strong className="text-ink">Sachin Sharma (Co-Founder)</strong>, we help jewellery
              manufacturers choose the right machines for their production needs — with practical
              guidance and dependable support.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                'All types of gold chain machines',
                'Strong & precision-built machines',
                'Honest guidance & support',
                'Service after machine delivery',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#faf6f1] text-accent-dark">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm font-medium text-[#5a4a3d]">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-extrabold text-ink">{stat.value}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase leading-snug tracking-wide text-[#a89e93]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="btn-primary">
                More About Us <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={site.phoneHref} className="btn-outline">
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const whyUs = [
  {
    icon: Cog,
    title: 'Precision-built machines',
    text: 'Our machines are built for accurate chain making, smooth operation and consistent output.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality you can trust',
    text: 'Every machine is checked for performance and durability before delivery.',
  },
  {
    icon: Award,
    title: 'Experienced team',
    text: 'Years of experience in gold jewellery chain making machine manufacturing and support.',
  },
  {
    icon: Truck,
    title: 'Pan-India delivery',
    text: 'We supply machines to jewellery manufacturers across India with safe dispatch.',
  },
  {
    icon: Wrench,
    title: 'Service & support',
    text: 'We provide installation guidance, machine support and after-sales assistance.',
  },
  {
    icon: Users,
    title: 'Customer-first approach',
    text: 'We help you choose the right machine based on your chain type and production need.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#2b2018] py-16 sm:py-24">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  kicker="Why Choose Us"
                  title="Built for quality. Backed by support."
                  text="Jewellery manufacturers choose Ganesh Chain Machine for reliable machines, honest guidance and dependable service."
                  align="left"
                  dark
                />

                <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src="/images/why-choos.jpg"
                    alt="Why choose Ganesh Chain Machine"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {certifications.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#d6cdc2]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href={waLink(defaultWaMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary mt-7"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Talk to Our Team
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {whyUs.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-light/40 hover:bg-white/[0.07]">
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-light/15 text-accent-light transition-colors duration-300 group-hover:bg-accent-light group-hover:text-[#1a1410]">
                        <item.icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-xs font-bold text-white/20">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#a89e93]">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15}>
              <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-accent-light/30 bg-accent-light/10 p-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-light text-[#1a1410]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-white">
                      Need help selecting the right machine?
                    </p>
                    <p className="mt-0.5 text-xs text-[#d6cdc2]">
                      Tell us your chain type and size — we will guide you to the best machine.
                    </p>
                  </div>
                </div>
                <Link to="/contact" className="btn-primary shrink-0 py-2.5 text-xs">
                  Get Free Advice <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export function GalleryPreview() {
  const preview = galleryItems.slice(0, 6)

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              kicker="Machine Gallery"
              title="Our machines and workshop"
              text="A closer look at our gold jewellery chain making machines, products and workshop."
              align="left"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/gallery" className="btn-outline shrink-0">
              Open Full Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid auto-rows-[190px] grid-cols-2 gap-4 sm:auto-rows-[220px] lg:grid-cols-4">
          {preview.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 0.05}
              className={index === 0 ? 'col-span-2 row-span-2' : ''}
            >
              <Link
                to="/gallery"
                className="group relative block h-full overflow-hidden rounded-2xl bg-ink"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-85 transition-all duration-700 group-hover:scale-110 group-hover:opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1410]/90 via-[#1a1410]/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-light">
                    {item.category}
                  </span>
                  <p className="mt-1 font-display text-sm font-bold text-white">{item.title}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#faf8f5] py-16 sm:py-24">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            kicker="Client Feedback"
            title="Trusted by jewellery manufacturers"
            text="Our customers value our machine quality, honest guidance and dependable after-sales support."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 0.08}>
              <figure className="relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <Quote className="h-8 w-8 text-[#ead9c5]" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-mist">
                  "{testimonial.quote}"
                </blockquote>
                <div className="mt-5">
                  <Stars rating={testimonial.rating} />
                </div>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-surface pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1a1410] font-display text-xs font-bold text-accent-light">
                    {testimonial.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{testimonial.name}</span>
                    <span className="block text-[11px] text-[#7a7067]">{testimonial.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-line bg-white p-6 sm:grid-cols-4">
            {[
              { icon: Building2, value: '500+', label: 'Machines delivered' },
              { icon: Award, value: '50+', label: 'Machine models' },
              { icon: Truck, value: 'India', label: 'Supply network' },
              { icon: ShieldCheck, value: '100%', label: 'Quality focus' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#faf6f1] text-accent-dark">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-lg font-extrabold text-ink">{item.value}</p>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#a89e93]">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function EnquiryCTA() {
  return (
    <section className="relative overflow-hidden bg-[#1a1410] py-16 sm:py-24">
      <img
        src="/images/slider3.jpg"
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a1410] via-[#1a1410]/95 to-[#1a1410]/70" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="container-x relative grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="lg:py-6">
            <span className="kicker text-accent-light">
              <Mail className="h-3.5 w-3.5" /> Get In Touch
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tell us which chain machine you need.
              <br />
              <span className="text-accent-light">We&apos;ll guide you with the right solution.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#d6cdc2]">
              Share your requirement and our team will respond with machine details, pricing and
              support information.
            </p>

            <div className="mt-8 space-y-3">
              {[
                {
                  icon: Phone,
                  label: 'Call Mukesh Sharma (CMD)',
                  value: site.phone,
                  href: site.phoneHref,
                },
                {
                  icon: Phone,
                  label: 'Call Sachin Sharma (Co-Founder)',
                  value: site.altPhone,
                  href: site.altPhoneHref,
                },
                {
                  icon: Mail,
                  label: 'Email us',
                  value: site.email,
                  href: `mailto:${site.email}`,
                },
                {
                  icon: MapPin,
                  label: 'Visit us',
                  value: site.address,
                  href: site.mapLink,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Visit us' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-accent-light/40 hover:bg-white/[0.08]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-light/15 text-accent-light">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#a89e93]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium leading-relaxed text-white">
                      {item.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <a
              href={waLink(defaultWaMessage)}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-[#1fb959]"
            >
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#faf6f1] text-accent-dark">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-ink">Request a quotation</h3>
                <p className="text-[11px] text-[#7a7067]">All fields marked * are required</p>
              </div>
            </div>
            <div className="mt-6">
              <EnquiryForm compact />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
