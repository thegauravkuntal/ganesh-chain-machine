import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import Logo from '../ui/Logo'
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from '../ui/SocialIcons'
import { categories } from '../../data/products'
import { certifications, site } from '../../data/site'
import { useToast } from '../../context/ToastContext'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

const socials = [
  { icon: FacebookIcon, href: site.socials.facebook, label: 'Facebook' },
  { icon: InstagramIcon, href: site.socials.instagram, label: 'Instagram' },
  { icon: YoutubeIcon, href: site.socials.youtube, label: 'YouTube' },
].filter((s) => s.href && s.href !== '#')

export default function Footer() {
  const [email, setEmail] = useState('')
  const { notify } = useToast()

  const subscribe = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    notify('Thank you for subscribing to our updates.')
    setEmail('')
  }

  return (
    <footer className="relative overflow-hidden bg-[#2b2018] text-[#a89e93]">
      <div className="absolute inset-0 bg-grid opacity-25" />
      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-x relative">
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Ganesh Chain Machine manufactures all types of gold jewellery chain making machines.
              We deliver quality machines with reliable support for jewellery manufacturers.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {certifications.slice(0, 3).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#d6cdc2]"
                >
                  {item}
                </span>
              ))}
            </div>
            {socials.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-[#a89e93] transition hover:border-accent-light/50 hover:text-accent-light"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition hover:text-accent-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Our Machines</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/products?category=${category.slug}`}
                    className="transition hover:text-accent-light"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="leading-relaxed">{site.address}</span>
              </li>
              <li>
                <a href={site.phoneHref} className="flex gap-3 transition hover:text-accent-light">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>
                    {site.phone}
                    <span className="block text-[11px] text-[#7a7067]">Mukesh Sharma (CMD)</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.altPhoneHref} className="flex gap-3 transition hover:text-accent-light">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>
                    {site.altPhone}
                    <span className="block text-[11px] text-[#7a7067]">Sachin Sharma (Co-Founder)</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex gap-3 transition hover:text-accent-light"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {site.hours}
                  <br />
                  {site.sunday}
                </span>
              </li>
            </ul>

            <form onSubmit={subscribe} className="mt-6">
              <label
                htmlFor="newsletter"
                className="text-[11px] font-semibold uppercase tracking-wide text-[#d6cdc2]"
              >
                Get updates
              </label>
              <div className="mt-2 flex overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <input
                  id="newsletter"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email"
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-[#7a7067]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="grid w-11 place-items-center bg-accent-light text-[#1a1410] transition hover:bg-[#d4a46a]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-[#7a7067]">Agra, Uttar Pradesh, India</p>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="flex items-center gap-1 font-semibold text-accent-light">
              Get a Quote <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
