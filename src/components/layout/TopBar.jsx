import { Phone, Mail, Clock, BadgeCheck } from 'lucide-react'
import { site } from '../../data/site'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from '../ui/SocialIcons'

const socials = [
  { icon: FacebookIcon, href: site.socials.facebook, label: 'Facebook' },
  { icon: InstagramIcon, href: site.socials.instagram, label: 'Instagram' },
  { icon: LinkedinIcon, href: site.socials.linkedin, label: 'LinkedIn' },
  { icon: YoutubeIcon, href: site.socials.youtube, label: 'YouTube' },
]

export default function TopBar() {
  return (
    <div className="hidden bg-[#6b5a4a] text-[11px] text-[#faf6f1] md:block">
      <div className="container-x flex h-10 items-center justify-between">
        <div className="flex items-center gap-6">
          <a href={site.phoneHref} className="flex items-center gap-1.5 transition hover:text-accent-light">
            <Phone className="h-3.5 w-3.5 text-accent" />
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-1.5 transition hover:text-accent-light"
          >
            <Mail className="h-3.5 w-3.5 text-accent" />
            {site.email}
          </a>
          <span className="hidden items-center gap-1.5 lg:flex">
            <Clock className="h-3.5 w-3.5 text-accent" />
            {site.hours}
          </span>
        </div>

        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5 text-[#faf6f1]">
            <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
            All Gold Jewellery Chain Making Machine
          </span>
          {socials.length > 0 && (
            <>
              <span className="h-3 w-px bg-white/10" />
              <div className="flex items-center gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="transition hover:text-accent-light"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
