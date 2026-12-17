import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatINR } from '../../data/products'
import { waLink } from '../../data/site'
import WhatsAppIcon from '../ui/WhatsAppIcon'

export default function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart, removeItem, setQty, clearCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') closeCart()
    }
    if (isOpen) {
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, closeCart])

  const orderOnWhatsApp = () => {
    const lines = items
      .map(
        (item) =>
          `• ${item.product.name} × ${item.qty} — ${formatINR(item.product.price * item.qty)}`,
      )
      .join('\n')
    const message = `Hello Ganesh Chain Machine,\n\nI would like a quotation for:\n${lines}\n\nIndicative subtotal: ${formatINR(
      subtotal,
    )}\n\nPlease share availability and final pricing.`
    window.open(waLink(message), '_blank', 'noopener')
  }

  const goToEnquiry = () => {
    closeCart()
    navigate('/contact')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-[#1a1410]/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#faf6f1] text-accent-dark">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ink">Your Enquiry Cart</h2>
                  <p className="text-xs text-[#7a7067]">{count} item{count === 1 ? '' : 's'} selected</p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-lg text-[#7a7067] transition hover:bg-surface hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-surface text-[#a89e93]">
                  <ShoppingBag className="h-9 w-9" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold text-ink">Your cart is empty</p>
                  <p className="mt-1 text-sm text-[#7a7067]">
                    Add machines or components to request a combined quotation.
                  </p>
                </div>
                <Link to="/products" onClick={closeCart} className="btn-primary mt-2">
                  Browse Products <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 rounded-xl border border-line p-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-20 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wide text-accent-dark">
                              {item.product.categoryName}
                            </p>
                            <Link
                              to={`/products/${item.product.slug}`}
                              onClick={closeCart}
                              className="line-clamp-2 text-sm font-semibold text-ink hover:text-accent-dark"
                            >
                              {item.product.name}
                            </Link>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label="Remove item"
                            className="text-[#a89e93] transition hover:text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center rounded-lg border border-line">
                            <button
                              type="button"
                              onClick={() => setQty(item.id, item.qty - 1)}
                              className="grid h-8 w-8 place-items-center text-mist hover:text-ink"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold text-ink">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(item.id, item.qty + 1)}
                              className="grid h-8 w-8 place-items-center text-mist hover:text-ink"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-sm font-bold text-ink">
                            {formatINR(item.product.price * item.qty)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-semibold text-[#7a7067] underline-offset-4 transition hover:text-red-500 hover:underline"
                  >
                    Clear cart
                  </button>
                </div>

                <div className="space-y-4 border-t border-line bg-[#faf8f5] px-6 py-5">
                  <div className="flex items-center justify-between text-sm text-[#7a7067]">
                    <span>Indicative subtotal</span>
                    <span className="text-base font-bold text-ink">{formatINR(subtotal)}</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#a89e93]">
                    Prices are indicative. Final quotation depends on specifications, quantity and
                    delivery location. GST extra.
                  </p>
                  <button type="button" onClick={orderOnWhatsApp} className="btn w-full bg-[#25D366] text-white shadow-lg shadow-emerald-500/20 hover:bg-[#1fb959]">
                    <WhatsAppIcon className="h-5 w-5" />
                    Send Enquiry on WhatsApp
                  </button>
                  <button type="button" onClick={goToEnquiry} className="btn-dark w-full">
                    Fill Enquiry Form <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
