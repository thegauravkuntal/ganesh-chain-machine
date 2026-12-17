import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Check,
  Cog,
  Factory,
  Handshake,
  Phone,
  Settings,
  ShieldCheck,
  Target,
  Users,
  Wrench,
} from 'lucide-react'
import { PageHero, Reveal, SectionHeading } from '../components/ui/bits'
import usePageTitle from '../hooks/usePageTitle'
import { certifications, site, stats } from '../data/site'

const timeline = [
  {
    year: 'Beginning',
    title: 'Started with a clear goal',
    text: 'Ganesh Chain Machine started with a focus on building reliable gold jewellery chain making machines for local manufacturers.',
  },
  {
    year: 'Growth',
    title: 'Expanded machine range',
    text: 'We added more machine models for box, curb, ball and rope chains to serve different jewellery production needs.',
  },
  {
    year: 'Quality',
    title: 'Focus on precision',
    text: 'Improved machine build quality, finishing and performance checks to deliver consistent results for customers.',
  },
  {
    year: 'Support',
    title: 'Service & guidance',
    text: 'Built strong customer relationships by providing machine guidance, installation help and after-sales support.',
  },
  {
    year: 'Today',
    title: 'Trusted by manufacturers',
    text: 'Today Ganesh Chain Machine supplies all types of gold jewellery chain making machines to customers across India.',
  },
]

const capabilities = [
  {
    icon: Cog,
    title: 'Precision Manufacturing',
    text: 'Machines built with accurate parts for smooth and reliable chain production.',
    stat: 'Quality build',
  },
  {
    icon: Factory,
    title: 'All Chain Machine Types',
    text: 'Solutions for box, curb, ball, rope, soldering and faceting requirements.',
    stat: 'Complete range',
  },
  {
    icon: Settings,
    title: 'Custom Solutions',
    text: 'We guide customers to the right machine based on chain design and size.',
    stat: 'As per need',
  },
  {
    icon: ShieldCheck,
    title: 'Performance Checking',
    text: 'Machines are checked for smooth operation before dispatch.',
    stat: 'Tested',
  },
  {
    icon: Wrench,
    title: 'Service Support',
    text: 'Support for installation, operation guidance and after-sales service.',
    stat: 'Reliable help',
  },
  {
    icon: Users,
    title: 'Experienced Team',
    text: 'A practical team that understands jewellery chain manufacturing needs.',
    stat: 'Expert guidance',
  },
]

const values = [
  {
    icon: Target,
    title: 'Our mission',
    text: 'To provide reliable and high-quality gold jewellery chain making machines that help manufacturers grow their production.',
  },
  {
    icon: Handshake,
    title: 'Our promise',
    text: 'Honest guidance, quality machines and support you can count on before and after delivery.',
  },
  {
    icon: Award,
    title: 'Our standard',
    text: 'We focus on strong build quality, smooth performance and customer satisfaction in every machine.',
  },
]

const leaders = [
  {
    initials: 'MS',
    name: 'Mukesh Sharma',
    role: 'CMD',
    text: 'Leads Ganesh Chain Machine with a strong focus on product quality, customer trust and long-term relationships.',
    phone: '+91 97694 94017',
  },
  {
    initials: 'SS',
    name: 'Sachin Sharma',
    role: 'Co-Founder',
    text: 'Manages operations and customer support, ensuring the right machine solutions and timely service for every client.',
    phone: '+91 81260 91120',
  },
]

export default function About() {
  usePageTitle('About Us')

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Trusted name in gold chain making machines"
        text="Ganesh Chain Machine manufactures all types of gold jewellery chain making machines with a focus on precision, durability and customer support."
        image="/images/about1.jpg"
        crumbs={['About Us']}
      />

      <section className="overflow-hidden bg-white py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/images/about1.jpg"
                  alt="Ganesh Chain Machine workshop"
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-2xl object-cover"
                />
                <img
                  src="/images/about-engineer.jpg"
                  alt="Machine quality checking"
                  loading="lazy"
                  className="mt-10 aspect-[3/4] w-full rounded-2xl object-cover"
                />
              </div>
              <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-8 border-white bg-accent-light text-center shadow-xl">
                <span className="font-display text-3xl font-extrabold leading-none text-[#1a1410]">
                  15+
                </span>
                <span className="mt-1 px-2 text-[9px] font-bold uppercase leading-tight tracking-wider text-ink-2">
                  Years of experience
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <SectionHeading
                kicker="Our Story"
                title="Built for jewellery manufacturers"
                text="Ganesh Chain Machine is based in Agra, Uttar Pradesh, and is known for making reliable machines for gold jewellery chain production."
                align="left"
              />
              <p className="mt-4 text-sm leading-relaxed text-[#7a7067]">
                We manufacture and supply all types of gold chain making machines including box
                chain, curb chain, ball chain, rope chain, soldering and faceting machines. Our aim
                is simple — give customers strong machines, smooth performance and the right support.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#7a7067]">
                Under the leadership of Mukesh Sharma (CMD) and Sachin Sharma (Co-Founder), we work
                closely with jewellery makers to understand their needs and provide the best machine
                solution.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'All gold chain machine solutions',
                  'Quality-checked machines',
                  'Honest pricing & guidance',
                  'After-sales support',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#faf6f1] text-accent-dark">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-sm font-medium text-[#5a4a3d]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/products" className="btn-primary">
                  Explore Machines <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-outline">
                  Talk to Our Team
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#faf8f5] py-14">
        <div className="container-x grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.05}>
              <div className="text-center">
                <p className="font-display text-4xl font-extrabold text-ink">{stat.value}</p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a89e93]">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              kicker="What Drives Us"
              title="Mission, promise and standard"
              text="The values behind every machine we build and every customer we serve."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a46a] hover:shadow-xl">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#1a1410] text-accent-light">
                    <value.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#7a7067]">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#2b2018] py-16 sm:py-24">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="container-x relative">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <SectionHeading
                    kicker="Our Journey"
                    title="Growing with quality and trust"
                    text="Our journey is built on machine quality, customer satisfaction and continuous improvement."
                    align="left"
                    dark
                  />
                  <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#d4a46a]">
                      <ShieldCheck className="h-4 w-4" /> Quality-focused manufacturing
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#a89e93]">
                      We focus on strong build quality, smooth machine performance and reliable support
                      for every customer.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="relative space-y-5 border-l border-white/15 pl-6 sm:pl-8">
                {timeline.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.05}>
                    <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-accent-light/40 hover:bg-white/[0.07]">
                      <span className="absolute -left-[34px] top-6 grid h-4 w-4 place-items-center rounded-full border-2 border-accent-light bg-[#2b2018] sm:-left-[42px]" />
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-lg bg-accent-light px-2.5 py-1 font-display text-xs font-extrabold text-[#1a1410]">
                          {item.year}
                        </span>
                        <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#a89e93]">{item.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              kicker="Our Strengths"
              title="What we offer"
              text="Everything you need for gold jewellery chain making — machines, guidance and support."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="group h-full rounded-2xl border border-line bg-[#faf8f5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a46a] hover:bg-white hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-accent-dark shadow-sm transition group-hover:bg-[#1a1410] group-hover:text-accent-light">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-[#a89e93]">
                      {item.stat}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#7a7067]">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#faf8f5] py-16 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              kicker="Leadership"
              title="The people behind Ganesh Chain Machine"
              text="A dedicated team committed to quality machines and customer satisfaction."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {leaders.map((leader, index) => (
              <Reveal key={leader.name} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-white p-6">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-[#1a1410] font-display text-sm font-bold text-accent-light">
                      {leader.initials}
                    </span>
                    <div>
                      <p className="font-display text-base font-bold text-ink">{leader.name}</p>
                      <p className="text-[11px] font-medium text-accent-dark">{leader.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#7a7067]">{leader.text}</p>
                  <a
                    href={`tel:${leader.phone.replace(/\s+/g, '')}`}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-accent-dark hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" /> {leader.phone}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              {certifications.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-[11px] font-semibold text-mist"
                >
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white pb-16 sm:pb-24">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-[#2b2018] p-8 sm:p-12">
              <img
                src="/images/slider2.jpg"
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#2b2018] via-[#2b2018]/90 to-[#2b2018]/40" />
              <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="kicker text-accent-light">Let&apos;s Work Together</span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    Looking for the right gold chain making machine?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#d6cdc2]">
                    Contact Ganesh Chain Machine for machine details, pricing and expert guidance.
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-xs text-[#a89e93]">
                    <Building2 className="h-4 w-4 text-accent" /> {site.address}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-primary">
                    Get in Touch <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={site.phoneHref} className="btn-light">
                    Call {site.phone}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
