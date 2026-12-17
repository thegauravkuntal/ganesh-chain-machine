import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react'
import { PageHero, Reveal } from '../components/ui/bits'
import EnquiryForm from '../components/forms/EnquiryForm'
import WhatsAppIcon from '../components/ui/WhatsAppIcon'
import usePageTitle from '../hooks/usePageTitle'
import { defaultWaMessage, site, waLink } from '../data/site'

const contactCards = [
  {
    icon: Phone,
    label: 'Mukesh Sharma (CMD)',
    value: site.phone,
    sub: 'Call for machine details & pricing',
    href: site.phoneHref,
    tone: 'bg-accent-light text-[#1a1410]',
  },
  {
    icon: Phone,
    label: 'Sachin Sharma (Co-Founder)',
    value: site.altPhone,
    sub: 'Call for support & enquiries',
    href: site.altPhoneHref,
    tone: 'bg-[#1a1410] text-accent-light',
  },
  {
    icon: Mail,
    label: 'Email us',
    value: site.email,
    sub: 'Send your requirement anytime',
    href: `mailto:${site.email}`,
    tone: 'bg-emerald-500 text-white',
  },
  {
    icon: Clock,
    label: 'Working hours',
    value: site.hours,
    sub: site.sunday,
    href: null,
    tone: 'bg-ink-2 text-white',
  },
]

export default function Contact() {
  usePageTitle('Contact Us')

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's discuss your machine requirement"
        text="Call, WhatsApp or send us your enquiry. Our team will help you choose the right gold jewellery chain making machine."
        image="/images/slider1.jpg"
        crumbs={['Contact']}
      />

      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card, index) => {
            const content = (
              <>
                <span
                  className={`grid h-12 w-12 place-items-center rounded-xl ${card.tone} shadow-sm`}
                >
                  <card.icon className="h-5 w-5" />
                </span>
                <span className="mt-4 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#a89e93]">
                  {card.label}
                </span>
                <span className="mt-1 block text-sm font-bold leading-snug text-ink">
                  {card.value}
                </span>
                <span className="mt-1 block text-[11px] leading-relaxed text-[#7a7067]">
                  {card.sub}
                </span>
              </>
            )

            return (
              <Reveal key={card.label} delay={index * 0.05}>
                {card.href ? (
                  <a
                    href={card.href}
                    target={card.label === 'Email us' ? undefined : undefined}
                    rel="noreferrer"
                    className="block h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a46a] hover:shadow-xl"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="h-full rounded-2xl border border-line bg-white p-6">
                    {content}
                  </div>
                )}
              </Reveal>
            )
          })}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="rounded-3xl bg-[#2b2018] p-7">
                <span className="kicker text-accent-light">Fast Response</span>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  Prefer to chat on WhatsApp?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#d6cdc2]">
                  Send us your machine requirement on WhatsApp. Our team will reply with details,
                  pricing and guidance.
                </p>

                <a
                  href={waLink(defaultWaMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-[#1fb959]"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Start WhatsApp Chat
                </a>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  {[
                    { icon: ShieldCheck, text: 'Quality machines with trusted performance' },
                    { icon: Truck, text: 'Machine supply and delivery support across India' },
                    { icon: Wrench, text: 'Installation guidance and after-sales support' },
                  ].map((item) => (
                    <div key={item.text} className="flex items-start gap-2.5">
                      <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span className="text-xs leading-relaxed text-[#d6cdc2]">{item.text}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a89e93]">
                    Contact Persons
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">Mukesh Sharma (CMD)</p>
                  <p className="text-xs text-[#d6cdc2]">{site.phone}</p>
                  <p className="mt-2 text-sm font-semibold text-white">Sachin Sharma (Co-Founder)</p>
                  <p className="text-xs text-[#d6cdc2]">{site.altPhone}</p>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a89e93]">
                    Address
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#d6cdc2]">{site.address}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 overflow-hidden rounded-2xl border border-line">
                <iframe
                  title="Ganesh Chain Machine location on Google Maps"
                  src={site.mapEmbed}
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full grayscale-[35%]"
                />
                <div className="flex items-center justify-between gap-3 bg-white px-4 py-3">
                  <p className="text-[11px] leading-relaxed text-[#7a7067]">
                    {site.shortAddress}
                  </p>
                  <a
                    href={site.mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-accent-dark hover:underline"
                  >
                    Directions <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-2xl font-bold text-ink">Send an enquiry</h2>
                <p className="mt-1 text-sm text-[#7a7067]">
                  Fill in the form and our team will get back to you soon.
                </p>
                <div className="mt-6">
                  <EnquiryForm />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-[#faf8f5] p-5">
                  <p className="font-display text-sm font-bold text-ink">Sales &amp; enquiries</p>
                  <p className="mt-1 text-xs text-[#7a7067]">Mukesh Sharma (CMD)</p>
                  <a
                    href={site.phoneHref}
                    className="mt-1 block text-xs font-semibold text-[#5a4a3d] hover:text-accent-dark"
                  >
                    {site.phone}
                  </a>
                </div>
                <div className="rounded-2xl border border-line bg-[#faf8f5] p-5">
                  <p className="font-display text-sm font-bold text-ink">Support &amp; service</p>
                  <p className="mt-1 text-xs text-[#7a7067]">Sachin Sharma (Co-Founder)</p>
                  <a
                    href={site.altPhoneHref}
                    className="mt-1 block text-xs font-semibold text-[#5a4a3d] hover:text-accent-dark"
                  >
                    {site.altPhone}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#ead9c5] bg-[#faf6f1] p-5 sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-mist">
                  <strong className="text-ink">Need a quick estimate?</strong> Browse machines
                  and add items to your enquiry cart for a combined quotation.
                </p>
                <Link to="/products" className="btn-dark shrink-0 py-2.5 text-xs">
                  Browse Machines <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
