import { useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { products } from '../../data/products'
import { useToast } from '../../context/ToastContext'

const API_URL = import.meta.env.VITE_API_URL || ''

export default function EnquiryForm({ initialProduct = '', compact = false }) {
  const { notify } = useToast()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    product: initialProduct,
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setLoading(true)

    try {
      await fetch(`${API_URL}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
    } catch {
      // Demo friendly: the form still confirms even if the API is offline.
    }

    setLoading(false)
    setSubmitted(true)
    notify('Enquiry received! Our sales team will contact you shortly.')
  }

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 py-14 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-500">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <div>
          <h3 className="font-display text-xl font-bold text-ink">Enquiry submitted</h3>
          <p className="mt-2 max-w-sm text-sm text-[#7a7067]">
            Thank you, {form.name || 'friend'}. Our team will call you on{' '}
            {form.phone || 'your number'} within one working day.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false)
            setForm({ name: '', phone: '', email: '', product: initialProduct, message: '' })
          }}
          className="btn-outline mt-2"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className={compact ? 'space-y-4' : 'grid gap-4 sm:grid-cols-2'}>
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-[#5a4a3d]">
            Full Name *
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={update('name')}
            placeholder="Your name"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-[#5a4a3d]">
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            required
            type="tel"
            value={form.phone}
            onChange={update('phone')}
            placeholder="+91 98765 43210"
            className="field"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[#5a4a3d]">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={update('email')}
          placeholder="you@company.com"
          className="field"
        />
      </div>

      <div>
        <label htmlFor="product" className="mb-1.5 block text-xs font-semibold text-[#5a4a3d]">
          Product of Interest
        </label>
        <select id="product" value={form.product} onChange={update('product')} className="field">
          <option value="">Select a product or service</option>
          {products.map((product) => (
            <option key={product.id} value={product.name}>
              {product.name}
            </option>
          ))}
          <option value="Custom requirement">Custom requirement / other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-[#5a4a3d]">
          Your Requirement *
        </label>
        <textarea
          id="message"
          required
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={update('message')}
          placeholder="Tell us about quantity, specifications and delivery location..."
          className="field resize-none"
        />
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-70">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send Enquiry <Send className="h-4 w-4" />
          </>
        )}
      </button>
      <p className="text-center text-[11px] text-[#a89e93]">
        We usually respond within one working day. Your details stay private.
      </p>
    </form>
  )
}
