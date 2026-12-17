import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Wrench,
} from 'lucide-react'
import { PageHero, SectionHeading, Stars } from '../components/ui/bits'
import ProductCard from '../components/products/ProductCard'
import EnquiryForm from '../components/forms/EnquiryForm'
import WhatsAppIcon from '../components/ui/WhatsAppIcon'
import usePageTitle from '../hooks/usePageTitle'
import { formatINR, getProduct, products } from '../data/products'
import { waLink } from '../data/site'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  usePageTitle(product ? product.name : 'Product Not Found')
  const [qty, setQty] = useState(1)
  const { addItem } = useCart()
  const { notify } = useToast()

  if (!product) {
    return (
      <section className="container-x py-24 text-center">
        <p className="kicker justify-center">Product not found</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-ink">
          This product is not in our catalogue
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#7a7067]">
          The product may have been renamed or moved. Browse the full catalogue or send us your
          requirement.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/products" className="btn-primary">
            Back to Products <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/contact" className="btn-outline">
            Send Enquiry
          </Link>
        </div>
      </section>
    )
  }

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4)

  const handleAdd = () => {
    addItem(product, qty)
    notify(`${qty} × ${product.name} added to your enquiry cart.`)
  }

  const enquiryLink = waLink(
    `Hello Ganesh Chain Machine,\n\nI am interested in ${product.name}.\nQuantity: ${qty}\nPlease share pricing, specifications and delivery timeline.`,
  )

  return (
    <>
      <PageHero
        eyebrow={product.categoryName}
        title={product.name}
        text={product.short}
        image={product.image}
        crumbs={['Products', product.name]}
      />

      <section className="container-x py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface">
              <img
                src={product.image}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover"
              />
              {product.badge && (
                <span className="absolute left-4 top-4 rounded-full bg-accent-light px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#1a1410] shadow">
                  {product.badge}
                </span>
              )}
              <span className="absolute bottom-4 right-4 rounded-xl bg-[#1a1410]/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur">
                Made in Agra, India
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { icon: ShieldCheck, label: 'Quality tested' },
                { icon: Truck, label: 'Pan-India dispatch' },
                { icon: Wrench, label: 'Service support' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-2 rounded-xl border border-line bg-white px-2 py-4 text-center"
                >
                  <item.icon className="h-5 w-5 text-accent" />
                  <span className="text-[10px] font-semibold leading-tight text-mist">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="kicker">{product.categoryName}</span>
            <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Stars rating={product.rating} />
              <span className="text-xs text-[#7a7067]">
                {product.rating} / 5 · {product.reviews} customer reviews
              </span>
              <span className="hidden h-3 w-px bg-line sm:block" />
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                <BadgeCheck className="h-4 w-4" /> In production
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-end gap-3 border-b border-line pb-5">
              <p className="font-display text-3xl font-extrabold text-ink">
                {formatINR(product.price)}
                <span className="ml-1 text-xs font-medium text-[#a89e93]">{product.unit}</span>
              </p>
              {product.mrp && (
                <p className="pb-1 text-sm text-[#a89e93] line-through">{formatINR(product.mrp)}</p>
              )}
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-600">
                Indicative price
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-mist">{product.description}</p>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {product.specs.slice(0, 4).map((spec) => (
                <div key={spec.label} className="flex items-start gap-2.5 rounded-xl bg-[#faf8f5] p-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-[#a89e93]">
                      {spec.label}
                    </p>
                    <p className="text-xs font-semibold text-ink-2">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="flex items-center rounded-xl border border-[#d6cdc2]">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  aria-label="Decrease quantity"
                  className="grid h-11 w-11 place-items-center text-mist transition hover:text-ink"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold text-ink">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((value) => value + 1)}
                  aria-label="Increase quantity"
                  className="grid h-11 w-11 place-items-center text-mist transition hover:text-ink"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button type="button" onClick={handleAdd} className="btn-primary w-full justify-center sm:w-auto sm:flex-none">
                <ShoppingCart className="h-4 w-4" /> Add to Enquiry Cart
              </button>

              <a
                href={enquiryLink}
                target="_blank"
                rel="noreferrer"
                className="btn inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp Enquiry
              </a>
            </div>

            <div className="mt-5 rounded-xl border border-line bg-[#faf8f5] px-4 py-3 text-[11px] leading-relaxed text-[#7a7067]">
              <strong className="text-[#5a4a3d]">Note:</strong> Prices are indicative and may exclude
              transport and installation. Final quotation is shared after reviewing your
              requirements and machine model.
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {product.applications.map((application) => (
                <span
                  key={application}
                  className="rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-medium text-mist"
                >
                  {application}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#faf8f5] py-14 sm:py-20">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="kicker">Technical Details</span>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink">
              Specifications &amp; applications
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#7a7067]">
              Standard specifications are shown below. Custom options and configurations are
              available on request based on your requirement.
            </p>

            <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full min-w-[360px] text-left text-sm">
                <tbody>
                  {product.specs.map((spec, index) => (
                    <tr
                      key={spec.label}
                      className={index % 2 === 0 ? 'bg-white' : 'bg-[#faf8f5]/70'}
                    >
                      <th className="w-1/2 px-5 py-3.5 text-xs font-semibold text-[#7a7067]">
                        {spec.label}
                      </th>
                      <td className="px-5 py-3.5 text-xs font-semibold text-ink-2">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 rounded-2xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a89e93]">
                Ideal applications
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.applications.map((application) => (
                  <span
                    key={application}
                    className="rounded-lg bg-[#faf6f1] px-3 py-1.5 text-xs font-semibold text-[#6b5a4a]"
                  >
                    {application}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-7">
              <h3 className="font-display text-lg font-bold text-ink">
                Request a detailed quotation
              </h3>
              <p className="mt-1 text-xs text-[#7a7067]">
                Share your quantity and specifications. We reply within one working day.
              </p>
              <div className="mt-5">
                <EnquiryForm key={product.id} initialProduct={product.name} compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x py-14 sm:py-20">
          <SectionHeading
            kicker="You may also need"
            title="Related products"
            text={`More products from our ${product.categoryName} range.`}
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
