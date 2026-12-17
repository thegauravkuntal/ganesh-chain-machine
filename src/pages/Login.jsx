import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react'
import Logo from '../components/ui/Logo'
import usePageTitle from '../hooks/usePageTitle'
import { site, stats } from '../data/site'

export default function Login() {
  usePageTitle('Dealer Login')
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', company: '', email: '', password: '' })

  const update = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 700)
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-[#2b2018] p-10 lg:flex lg:flex-col">
        <img
          src="/images/hero-cnc.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#2b2018] via-[#2b2018]/90 to-[#2b2018]/55" />
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

        <div className="relative">
          <Logo light />
        </div>

        <div className="relative my-auto max-w-lg py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-light/30 bg-accent-light/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#d4a46a]">
            <ShieldCheck className="h-3.5 w-3.5" /> Dealer &amp; client portal
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight text-white">
            Your orders, quotations and service history — in one place.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#d6cdc2]">
            A secure portal for registered dealers and industrial clients to track enquiries, download
            invoices and reorder spares.
          </p>

          <ul className="mt-7 space-y-3">
            {[
              'Track quotation and order status',
              'Download invoices and test certificates',
              'Reorder genuine spares in one click',
              'Priority service support for portal users',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-line">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-light text-[#1a1410]">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
          {stats.slice(0, 3).map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-extrabold text-accent-light">{stat.value}</p>
              <p className="mt-1 text-[9px] font-semibold uppercase leading-snug tracking-wider text-[#a89e93]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex min-h-screen flex-col px-5 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a7067] transition hover:text-accent-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to website
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          {submitted ? (
            <div className="text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-500">
                <Check className="h-8 w-8" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-ink">
                {mode === 'login' ? 'Welcome to the demo portal' : 'Account request received'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#7a7067]">
                This is a front-end demo — no real account or data is created. In the live website
                this form connects to your customer database with secure authentication and role-based
                access.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link to="/" className="btn-primary">
                  Continue to Website <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-outline"
                >
                  Back to Login
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="kicker">{mode === 'login' ? 'Welcome back' : 'Create account'}</p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink">
                {mode === 'login' ? 'Dealer login' : 'Request dealer access'}
              </h1>
              <p className="mt-2 text-sm text-[#7a7067]">
                {mode === 'login'
                  ? 'Sign in to view your quotations, orders and service history.'
                  : 'Register your business to receive priority pricing and support.'}
              </p>

              <div className="mt-5 flex rounded-xl bg-surface p-1">
                {[
                  { key: 'login', label: 'Sign In' },
                  { key: 'register', label: 'Register' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setMode(tab.key)}
                    className={`flex-1 rounded-lg py-2 text-xs font-semibold transition ${
                      mode === tab.key
                        ? 'bg-white text-ink shadow-sm'
                        : 'text-[#7a7067] hover:text-ink-2'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <form onSubmit={submit} className="mt-6 space-y-4">
                {mode === 'register' && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-[#5a4a3d]">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a89e93]" />
                        <input
                          id="name"
                          required
                          value={form.name}
                          onChange={update('name')}
                          placeholder="Your name"
                          className="field !pl-11"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-xs font-semibold text-[#5a4a3d]">
                        Company *
                      </label>
                      <div className="relative">
                        <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a89e93]" />
                        <input
                          id="company"
                          required
                          value={form.company}
                          onChange={update('company')}
                          placeholder="Business name"
                          className="field !pl-11"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[#5a4a3d]">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a89e93]" />
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@company.com"
                      className="field !pl-11"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-[#5a4a3d]">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a89e93]" />
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={form.password}
                      onChange={update('password')}
                      placeholder="Enter your password"
                      className="field !pl-11 !pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a89e93] transition hover:text-[#5a4a3d]"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {mode === 'login' && (
                  <div className="flex items-center justify-between gap-3">
                    <label className="flex items-center gap-2 text-xs text-[#7a7067]">
                      <input type="checkbox" className="h-3.5 w-3.5 rounded accent-accent" />
                      Remember me
                    </label>
                    <button type="button" className="text-xs font-semibold text-accent-dark hover:underline">
                      Forgot password?
                    </button>
                  </div>
                )}

                <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-70">
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Please wait...
                    </>
                  ) : (
                    <>
                      {mode === 'login' ? 'Sign In' : 'Create Account'}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 rounded-xl border border-[#ead9c5] bg-[#faf6f1] px-4 py-3 text-[11px] leading-relaxed text-[#6b5a4a]">
                <strong>Demo mode:</strong> any email and password (6+ characters) works. No real data
                is stored or transmitted.
              </div>

              <p className="mt-6 text-center text-xs text-[#7a7067]">
                {mode === 'login' ? 'New to Ganesh Chain Machine?' : 'Already have an account?'}{' '}
                <button
                  type="button"
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="font-semibold text-accent-dark hover:underline"
                >
                  {mode === 'login' ? 'Request dealer access' : 'Sign in instead'}
                </button>
              </p>
            </>
          )}
        </div>

        <p className="text-center text-[11px] text-[#a89e93]">
          © {new Date().getFullYear()} {site.name} · Agra, Uttar Pradesh
        </p>
      </div>
    </div>
  )
}
