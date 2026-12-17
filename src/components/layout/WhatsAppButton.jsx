import { defaultWaMessage, waLink } from '../../data/site'
import WhatsAppIcon from '../ui/WhatsAppIcon'

export default function WhatsAppButton() {
  return (
    <a
      href={waLink(defaultWaMessage)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-xl bg-[#1a1410] px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with us on WhatsApp
      </span>
      <span className="pulse-ring relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-500/30 transition-transform duration-300 hover:scale-110">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
    </a>
  )
}
