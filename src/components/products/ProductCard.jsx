import { Link } from 'react-router-dom'
import { ShoppingCart, Eye } from 'lucide-react'
import { formatINR } from '../../data/products'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'
import { Stars } from '../ui/bits'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { notify } = useToast()

  const handleAdd = () => {
    addItem(product, 1)
    notify(`${product.name} added to your enquiry cart.`)
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[#d4a46a] hover:shadow-2xl hover:shadow-ink/10">
      <div className="relative overflow-hidden">
        <Link to={`/products/${product.slug}`} className="block aspect-[4/3] overflow-hidden bg-surface">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow">
            {product.badge}
          </span>
        )}

        <Link
          to={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute right-3 top-3 grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-white/95 text-[#5a4a3d] opacity-0 shadow transition-all duration-300 hover:bg-[#1a1410] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Eye className="h-4 w-4" />
        </Link>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-dark">
          {product.categoryName}
        </p>
        <Link to={`/products/${product.slug}`}>
          <h3 className="mt-1.5 line-clamp-2 font-display text-[15px] font-bold leading-snug text-ink transition group-hover:text-accent-dark">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-2">
          <Stars rating={product.rating} className="h-3.5 w-3.5" />
          <span className="text-[11px] text-[#a89e93]">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#7a7067]">{product.short}</p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <p className="font-display text-base font-extrabold text-ink">
              {formatINR(product.price)}
              <span className="ml-1 text-[10px] font-medium text-[#a89e93]">{product.unit}</span>
            </p>
            {product.mrp && (
              <p className="text-[11px] text-[#a89e93] line-through">{formatINR(product.mrp)}</p>
            )}
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#1a1410] text-white transition hover:bg-accent hover:text-white"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  )
}
