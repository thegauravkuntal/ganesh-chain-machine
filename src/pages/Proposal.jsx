import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  Clock,
  FileText,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react'
import Logo from '../components/ui/Logo'
import usePageTitle from '../hooks/usePageTitle'
import { site } from '../data/site'

const developmentItems = [
  {
    item: 'UI/UX design, wireframes & brand style',
    detail: 'Modern industrial theme, colour system, typography, responsive layouts',
    amount: 10000,
  },
  {
    item: 'Responsive frontend development',
    detail: 'React + Tailwind CSS, mobile-first, 10 pages/modules, cross-browser tested',
    amount: 26000,
  },
  {
    item: 'Backend API & database setup',
    detail: 'Node.js + Express + MongoDB — enquiry storage, product data, admin-ready APIs',
    amount: 10000,
  },
  {
    item: 'Product catalogue & detail pages',
    detail: '14 products, 6 categories, specs, related products, enquiry per product',
    amount: 6000,
  },
  {
    item: 'Animations, search, cart & WhatsApp',
    detail: 'Motion design, live product search, multi-item enquiry cart, click-to-chat',
    amount: 5000,
  },
  {
    item: 'SEO basics, QA, deployment & training',
    detail: 'Meta tags, sitemap, speed optimisation, live deployment, handover session',
    amount: 3000,
  },
]

const hostingItems = [
  { item: 'Domain registration — ganeshchainmachine.com', detail: '1 year, client-owned', amount: 900 },
  { item: 'Cloud hosting — 1 year', detail: 'Fast NVMe hosting, daily backup, CDN', amount: 4200 },
  { item: 'SSL certificate', detail: 'HTTPS security — included free', amount: 0 },
]

const addons = [
  { item: 'E-commerce & payment gateway', detail: 'Product checkout, orders, payment integration', amount: 18000 },
  { item: 'Multi-language website', detail: 'English + Hindi + Gujarati content switcher', amount: 9000 },
  { item: 'Downloadable product catalogue (PDF)', detail: 'Branded PDF catalogue with enquiry CTA', amount: 3500 },
  { item: 'Advanced SEO & Google Business Profile', detail: 'Keyword plan, on-page SEO, local listing setup', amount: 8000 },
  { item: 'Additional page (per page)', detail: 'Design + development of one extra page', amount: 1500 },
]

const timeline = [
  { phase: 'Discovery & content collection', work: 'Requirement workshop, content & product data collection, sitemap approval', days: '2 – 3 days' },
  { phase: 'UI/UX design & approval', work: 'Homepage and inner-page design, brand style, one revision round', days: '4 – 5 days' },
  { phase: 'Frontend development', work: 'Responsive React build, all pages, animations and interactions', days: '6 – 7 days' },
  { phase: 'Backend & integrations', work: 'Enquiry API, database, WhatsApp, search, maps, email notifications', days: '3 – 4 days' },
  { phase: 'Testing, SEO & go-live', work: 'Cross-device QA, speed/SEO checks, deployment, training & handover', days: '2 – 3 days' },
]

const scope = [
  ['Homepage', 'Hero slider, top bar, navbar, categories, featured products, banners, about, why choose us, gallery, testimonials, enquiry CTA'],
  ['Products listing', 'Category filters, keyword search, sorting, indicative pricing, enquiry cart'],
  ['Product detail', 'Image, description, technical specifications, applications, related products, quote form'],
  ['Product gallery', 'Filterable photo gallery with full-screen lightbox viewer'],
  ['About / company profile', 'Story, mission, infrastructure, milestones, leadership, certifications'],
  ['Contact page', 'Contact cards, Google Map, working hours, enquiry form, WhatsApp CTA'],
  ['Dealer login', 'Front-end login / registration experience (demo); real auth optional'],
  ['Enquiry cart & quotes', 'Multi-product selection, WhatsApp quotation message, enquiry form'],
  ['Search & WhatsApp', 'Global product search overlay and floating WhatsApp chat button'],
  ['Proposal page', 'This printable cost estimate with Save-as-PDF support'],
]

const inr = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)

const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

function Table({ head, rows, total }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[520px] text-left text-xs">
        <thead className="bg-[#faf8f5]">
          <tr>
            {head.map((cell, index) => (
              <th
                key={cell}
                className={`px-4 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a7067] ${
                  index === head.length - 1 ? 'text-right' : ''
                }`}
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-surface">
          {rows.map((row) => (
            <tr key={row[0]} className="align-top">
              <td className="w-1/2 px-4 py-3">
                <p className="font-semibold text-ink-2">{row[0]}</p>
                {row[1] && <p className="mt-0.5 text-[11px] leading-relaxed text-[#7a7067]">{row[1]}</p>}
              </td>
              <td className="px-4 py-3 text-right font-semibold text-ink">
                {typeof row[2] === 'number' ? inr(row[2]) : row[2]}
              </td>
            </tr>
          ))}
        </tbody>
        {total && (
          <tfoot className="border-t border-[#d6cdc2] bg-[#faf8f5]">
            <tr>
              <td className="px-4 py-3 text-xs font-bold text-ink">{total.label}</td>
              <td className="px-4 py-3 text-right font-display text-sm font-extrabold text-ink">
                {inr(total.value)}
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  )
}

export default function Proposal() {
  usePageTitle('Project Proposal & Cost Estimate')

  return (
    <div className="min-h-screen bg-surface print:bg-white">
      <div className="print-hidden sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#5a4a3d] hover:text-accent-dark">
            <ArrowLeft className="h-4 w-4" /> Back to website
          </Link>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-600 sm:inline">
              Printable proposal
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-primary px-4 py-2 text-xs"
            >
              <Printer className="h-4 w-4" /> Print / Save as PDF
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-3 py-6 print:max-w-none print:px-0 print:py-0">
        <article className="overflow-hidden rounded-2xl bg-white shadow-xl print:rounded-none print:shadow-none">
          <header className="relative overflow-hidden bg-[#2b2018] px-6 py-10 text-white sm:px-10">
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative">
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div>
                  <Logo light />
                  <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-[#a89e93]">
                    Project proposal &amp; cost estimate
                  </p>
                </div>
                <div className="text-left text-[11px] leading-relaxed text-[#d6cdc2] sm:text-right">
                  <p><span className="text-[#7a7067]">Proposal ref:</span> GCM/WEB/2026-01</p>
                  <p><span className="text-[#7a7067]">Date:</span> {today}</p>
                  <p><span className="text-[#7a7067]">Valid until:</span> 30 days from date</p>
                </div>
              </div>

              <div className="mt-8 grid gap-6 border-t border-white/10 pt-7 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent-light/30 bg-accent-light/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d4a46a]">
                    <FileText className="h-3.5 w-3.5" /> Corporate website + product catalogue
                  </span>
                  <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                    Website design &amp; development
                    <br />
                    <span className="text-accent-light">for Ganesh Chain Machine</span>
                  </h1>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#d6cdc2]">
                    A modern, mobile-responsive website to showcase machines, generate qualified
                    enquiries and establish a stronger digital presence for an Agra-based gold jewellery chain machine
                    manufacturer.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur lg:col-span-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a89e93]">
                    One-time investment
                  </p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-accent-light">
                    ₹76,818
                  </p>
                  <p className="text-[11px] text-[#d6cdc2]">inclusive of 18% GST</p>
                  <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-[11px] text-[#d6cdc2]">
                    <p className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-accent-light" /> 18 – 22 working days</p>
                    <p className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-accent-light" /> 1-year support included</p>
                    <p className="flex items-center gap-1.5"><BadgeCheck className="h-3.5 w-3.5 text-accent-light" /> Domain + hosting year 1 included</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <div className="space-y-10 px-6 py-10 sm:px-10">
            <section className="grid gap-5 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-[#faf8f5] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#a89e93]">Prepared for</p>
                <p className="mt-2 font-display text-sm font-bold text-ink">Ganesh Chain Machine</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#7a7067]">{site.address}</p>
              </div>
              <div className="rounded-xl border border-line bg-[#faf8f5] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#a89e93]">Prepared by</p>
                <p className="mt-2 font-display text-sm font-bold text-ink">Gaurav</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#7a7067]">Website Design &amp; Development<br />Agra, Uttar Pradesh</p>
              </div>
              <div className="rounded-xl border border-line bg-[#faf8f5] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#a89e93]">Project summary</p>
                <p className="mt-2 text-[11px] leading-relaxed text-mist">
                  <strong className="text-ink">10 modules</strong> · 14 products · 6 categories<br />
                  Responsive, SEO-ready, enquiry-focused build.
                </p>
              </div>
            </section>

            <section className="break-inside-avoid">
              <h2 className="font-display text-xl font-bold text-ink">1. Project understanding</h2>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Ganesh Chain Machine manufactures all types of gold jewellery chain making machines,
                sprockets, conveyor systems and lifting equipment. The current requirement is a
                professional digital presence that communicates manufacturing credibility, presents the
                complete product range clearly and converts visitors into enquiries through forms,
                WhatsApp and direct calls.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { title: 'Look credible', text: 'Premium industrial design that matches the scale of the business.' },
                  { title: 'Show the range', text: 'Clear product categories, specifications and factory photography.' },
                  { title: 'Generate enquiries', text: 'Forms, WhatsApp, call buttons and per-product quote requests.' },
                ].map((goal) => (
                  <div key={goal.title} className="rounded-xl border border-line p-4">
                    <p className="text-xs font-bold text-ink">{goal.title}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#7a7067]">{goal.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="break-inside-avoid">
              <h2 className="font-display text-xl font-bold text-ink">2. Scope of work</h2>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                The proposal covers the following pages and modules. Content and product photographs
                will be provided by the client; placeholders are used in this demo.
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[560px] text-left text-xs">
                  <thead className="bg-[#faf8f5]">
                    <tr>
                      <th className="w-40 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a7067]">Module</th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a7067]">What is included</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface">
                    {scope.map(([name, detail]) => (
                      <tr key={name} className="align-top">
                        <td className="px-4 py-2.5 font-semibold text-ink-2">{name}</td>
                        <td className="px-4 py-2.5 text-[11px] leading-relaxed text-[#7a7067]">{detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="break-inside-avoid">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-bold text-ink">3. Website design &amp; development</h2>
                <span className="rounded-full bg-[#faf6f1] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#6b5a4a]">One-time</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                A custom-designed, hand-coded website — not a template. Includes design, frontend,
                backend API, database, integrations, testing and deployment.
              </p>
              <div className="mt-4">
                <Table
                  head={['Deliverable', 'Description', 'Amount']}
                  rows={developmentItems.map((row) => [row.item, row.detail, row.amount])}
                  total={{ label: 'Design & development subtotal', value: 60000 }}
                />
              </div>
            </section>

            <section className="break-inside-avoid">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-bold text-ink">4. Domain, hosting &amp; SSL</h2>
                <span className="rounded-full bg-surface px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-mist">First year</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Registration and first-year charges. Domain and hosting are registered in the
                client&apos;s name for full ownership and control.
              </p>
              <div className="mt-4">
                <Table
                  head={['Service', 'Description', 'Amount']}
                  rows={hostingItems.map((row) => [row.item, row.detail, row.amount])}
                  total={{ label: 'Domain, hosting & SSL subtotal', value: 5100 }}
                />
              </div>
            </section>

            <section className="break-inside-avoid">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-500 text-white">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="font-display text-base font-bold text-emerald-900">5. Backend &amp; database — included</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-emerald-800">
                      A Node.js + Express API with MongoDB is included in the development cost at no
                      extra charge. It stores website enquiries, serves product data and is structured
                      so a future admin panel or dealer portal can be added without rebuilding the
                      site. Managed cloud database options can be quoted separately if required.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="break-inside-avoid">
              <h2 className="font-display text-xl font-bold text-ink">6. One-time cost summary</h2>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Consolidated project investment for the agreed scope of work.
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <tbody className="divide-y divide-surface">
                    <tr>
                      <td className="px-4 py-3 text-mist">Website design &amp; development</td>
                      <td className="px-4 py-3 text-right font-semibold text-ink">{inr(60000)}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-mist">Domain, hosting &amp; SSL (year 1)</td>
                      <td className="px-4 py-3 text-right font-semibold text-ink">{inr(5100)}</td>
                    </tr>
                    <tr className="bg-[#faf8f5]">
                      <td className="px-4 py-3 font-semibold text-ink-2">Subtotal</td>
                      <td className="px-4 py-3 text-right font-semibold text-ink">{inr(65100)}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-mist">GST @ 18%</td>
                      <td className="px-4 py-3 text-right font-semibold text-ink">{inr(11718)}</td>
                    </tr>
                    <tr className="bg-[#2b2018] text-white">
                      <td className="px-4 py-4 font-display text-base font-bold">Total one-time investment</td>
                      <td className="px-4 py-4 text-right font-display text-lg font-extrabold text-accent-light">{inr(76818)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="break-inside-avoid">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-bold text-ink">7. Optional add-ons</h2>
                <span className="rounded-full bg-surface px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-mist">Not included</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                These features can be added now or later. Prices are one-time and exclusive of GST.
              </p>
              <div className="mt-4">
                <Table
                  head={['Add-on', 'Description', 'Investment']}
                  rows={addons.map((row) => [row.item, row.detail, row.amount])}
                />
              </div>
            </section>

            <section className="break-inside-avoid">
              <h2 className="font-display text-xl font-bold text-ink">8. Delivery timeline</h2>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Estimated <strong className="text-ink">18 – 22 working days</strong> from receipt
                of advance payment and complete content/product data. Some phases run in parallel.
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[560px] text-left text-xs">
                  <thead className="bg-[#faf8f5]">
                    <tr>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a7067]">Phase</th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a7067]">Work involved</th>
                      <th className="w-28 px-4 py-3 text-right text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a7067]">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface">
                    {timeline.map((row) => (
                      <tr key={row.phase} className="align-top">
                        <td className="px-4 py-3 font-semibold text-ink-2">{row.phase}</td>
                        <td className="px-4 py-3 text-[11px] leading-relaxed text-[#7a7067]">{row.work}</td>
                        <td className="px-4 py-3 text-right text-[11px] font-semibold text-[#5a4a3d]">{row.days}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t border-[#d6cdc2] bg-[#faf8f5]">
                    <tr>
                      <td colSpan={2} className="px-4 py-3 text-xs font-bold text-ink">Total delivery timeline</td>
                      <td className="px-4 py-3 text-right font-display text-sm font-extrabold text-ink">18 – 22 days</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </section>

            <section className="break-inside-avoid">
              <h2 className="font-display text-xl font-bold text-ink">9. Payment schedule</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { label: 'Advance — project kick-off', value: 30727, pct: '40%' },
                  { label: 'Design & development sign-off', value: 30727, pct: '40%' },
                  { label: 'Go-live & handover', value: 15364, pct: '20%' },
                ].map((stage) => (
                  <div key={stage.label} className="rounded-xl border border-line p-4">
                    <span className="inline-flex rounded-full bg-[#faf6f1] px-2 py-0.5 text-[10px] font-bold text-[#6b5a4a]">{stage.pct}</span>
                    <p className="mt-2 font-display text-lg font-extrabold text-ink">{inr(stage.value)}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#7a7067]">{stage.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-[#7a7067]">
                Total: {inr(76818)} inclusive of 18% GST. Amounts rounded to the nearest rupee.
              </p>
            </section>

            <section className="break-inside-avoid">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-bold text-ink">10. Recurring charges</h2>
                <span className="rounded-full bg-surface px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-mist">Year 2 onwards</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Year 1 domain, hosting and support are included. From year 2, the following annual
                charges apply to keep the website live, secure and maintained.
              </p>
              <div className="mt-4">
                <Table
                  head={['Recurring service', 'Coverage', 'Annual']}
                  rows={[
                    ['Domain renewal', 'ganeshchainmachine.com — 1 year', 900],
                    ['Cloud hosting renewal', 'NVMe hosting, CDN, daily backups, SSL', 4200],
                    ['Annual maintenance (AMC)', 'Security updates, backups, uptime monitoring, bug fixes, up to 4 hours of content changes per month', 18000],
                  ]}
                  total={{ label: 'Annual recurring subtotal', value: 23100 }}
                />
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-line bg-[#faf8f5] px-4 py-3 text-xs text-mist">
                  GST @ 18%: <strong className="text-ink">{inr(4158)}</strong>
                </div>
                <div className="rounded-lg border border-[#d6cdc2] bg-ink px-4 py-3 text-xs text-white">
                  Total recurring (year 2+): <strong className="text-accent-light">{inr(27258)}</strong> per year
                </div>
              </div>
              <p className="mt-2 text-[11px] text-[#7a7067]">
                AMC is optional but recommended. Work outside AMC scope is billed at ₹800 per hour.
              </p>
            </section>

            <section className="break-inside-avoid">
              <h2 className="font-display text-xl font-bold text-ink">11. What&apos;s included &amp; excluded</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Included</p>
                  <ul className="mt-3 space-y-2">
                    {[
                      'Mobile, tablet & desktop responsive design',
                      'Cross-browser testing and speed optimisation',
                      'Enquiry form with database storage',
                      'WhatsApp click-to-chat integration',
                      'Google Maps and contact details',
                      'On-page SEO basics, sitemap and robots.txt',
                      '1 year domain + hosting + SSL',
                      '30 days post-launch bug support',
                      'Up to 2 rounds of revisions per stage',
                      'Handover training and documentation',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[11px] leading-relaxed text-emerald-900">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-line bg-[#faf8f5] p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#7a7067]">Not included</p>
                  <ul className="mt-3 space-y-2">
                    {[
                      'Product photography or video production',
                      'Content writing beyond client-provided material',
                      'Paid advertising / Google Ads management',
                      'E-commerce checkout and payment gateway',
                      'Multi-language content (optional add-on)',
                      'Third-party paid APIs or premium plugins',
                      'Domain/hosting renewals after year 1',
                      'GST and any statutory charges (shown separately)',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[11px] leading-relaxed text-mist">
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#a89e93]" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section className="break-inside-avoid">
              <h2 className="font-display text-xl font-bold text-ink">12. Terms &amp; next steps</h2>
              <div className="mt-3 grid gap-3 text-[11px] leading-relaxed text-mist sm:grid-cols-2">
                {[
                  'This quotation is valid for 30 days from the proposal date.',
                  'Timeline begins after advance payment and receipt of complete content, product data and photographs.',
                  'Two rounds of revisions are included per stage; additional changes are billed at ₹800/hour.',
                  'Domain, hosting and code ownership transfer to the client on full payment.',
                  'GST @ 18% is applicable on all services and shown separately in the summary.',
                  'AMC and recurring charges begin after the first year and are optional.',
                ].map((term) => (
                  <p key={term} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" /> {term}
                  </p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-[#ead9c5] bg-[#faf6f1] p-5">
                <p className="font-display text-sm font-bold text-ink">Ready to move forward?</p>
                <p className="mt-1 text-[11px] leading-relaxed text-mist">
                  Approve this proposal and share the advance payment plus content to begin. A detailed
                  project schedule and content checklist will be shared on day one.
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-[11px] font-semibold text-[#5a4a3d]">
                  <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-accent-dark">
                    <Phone className="h-3.5 w-3.5 text-accent-dark" /> {site.phone}
                  </a>
                  <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-accent-dark">
                    <Mail className="h-3.5 w-3.5 text-accent-dark" /> {site.email}
                  </a>
                </div>
              </div>

              <div className="mt-8 grid gap-10 sm:grid-cols-2">
                <div>
                  <div className="h-12 border-b border-[#d6cdc2]" />
                  <p className="mt-2 text-[11px] font-semibold text-[#5a4a3d]">For Ganesh Chain Machine</p>
                  <p className="text-[10px] text-[#a89e93]">Name, signature &amp; company stamp</p>
                </div>
                <div>
                  <div className="h-12 border-b border-[#d6cdc2]" />
                  <p className="mt-2 text-[11px] font-semibold text-[#5a4a3d]">For Gaurav — Web Design &amp; Development</p>
                  <p className="text-[10px] text-[#a89e93]">Name, signature &amp; date</p>
                </div>
              </div>
            </section>
          </div>

          <footer className="border-t border-line bg-[#faf8f5] px-6 py-5 sm:px-10">
            <div className="flex flex-col items-start justify-between gap-2 text-[10px] text-[#7a7067] sm:flex-row sm:items-center">
              <p>Proposal ref GCM/WEB/2026-01 · Prepared {today} · Valid 30 days</p>
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3 w-3" /> Agra, Uttar Pradesh · 
              </p>
            </div>
          </footer>
        </article>

        <div className="print-hidden mt-5 flex flex-wrap items-center justify-between gap-3 px-2 pb-6">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-mist hover:text-accent-dark">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to website
          </Link>
          <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-semibold text-accent-dark hover:underline">
            Discuss this proposal <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </main>
    </div>
  )
}
