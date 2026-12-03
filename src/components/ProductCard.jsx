import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

/**
 * ProductCard component — clean editorial commodity card
 * 
 * @param {object} product - Product data object from products.js
 */
export default function ProductCard({ product }) {
  const { name, slug, categoryLabel, shortDescription, image, moq } = product

  return (
    <article className="group bg-white rounded-lg border border-navy/10 overflow-hidden flex flex-col transition-all duration-300 hover:border-navy/30">
      {/* Image */}
      <Link
        to={`/products/${slug}`}
        className="relative aspect-[4/3] overflow-hidden flex-shrink-0 bg-offwhite block"
        aria-label={`View ${name}`}
      >
        <img
          src={image}
          alt={name}
          width="400"
          height="300"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
          decoding="async"
        />
      </Link>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-[10px] font-heading font-semibold tracking-[0.18em] uppercase text-gold-dark">
            {categoryLabel}
          </span>
          {moq && (
            <span className="text-[11px] font-medium text-charcoal/50 tabular-nums">
              {moq.split('(')[0].trim()}
            </span>
          )}
        </div>

        <h3 className="font-heading font-bold text-navy text-xl mb-2.5 leading-snug group-hover:text-gold-dark transition-colors duration-200">
          <Link to={`/products/${slug}`}>{name}</Link>
        </h3>

        <p className="text-charcoal/65 text-sm leading-relaxed flex-1 mb-5 line-clamp-3">
          {shortDescription}
        </p>

        <div className="pt-4 border-t border-navy/8 flex items-center justify-between">
          <Link
            to={`/products/${slug}`}
            className="inline-flex items-center gap-1.5 text-navy font-semibold font-heading text-xs uppercase tracking-[0.1em] group-hover:text-gold-dark transition-colors duration-200"
            aria-label={`View details for ${name}`}
          >
            <span>Specifications</span>
            <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
