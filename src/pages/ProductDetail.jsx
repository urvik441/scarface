import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, MapPin, Package, Globe } from 'lucide-react'
import { getProductBySlug, getRelatedProducts } from '../data/products'
import ProductCard from '../components/ProductCard'
import CTASection from '../components/CTASection'

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = getProductBySlug(slug)

  useEffect(() => {
    if (!product) navigate('/products', { replace: true })
  }, [product, navigate])

  if (!product) return null

  const related = getRelatedProducts(product.category, slug)

  return (
    <>
      {/* ─── BREADCRUMB + BACK ─────────────────────────────── */}
      <div className="bg-navy-900 pt-28 pb-6 border-b border-white/10">
        <div className="container-max flex flex-wrap items-center justify-between gap-4">
          <nav className="flex items-center gap-2 text-white/50 text-xs font-heading uppercase tracking-wider" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-gold transition-colors">Products</Link>
            <span>/</span>
            <span className="text-gold">{product.name}</span>
          </nav>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-white/70 hover:text-gold text-xs font-heading uppercase tracking-wider transition-colors duration-200 group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Catalog</span>
          </Link>
        </div>
      </div>

      {/* ─── PRODUCT HERO ──────────────────────────────────── */}
      <section id="product-detail-hero" className="bg-navy-900 py-14 md:py-20" aria-label={`${product.name} details`}>
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Image */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-lg border border-white/15 bg-navy-dark aspect-[4/3]">
                <img
                  src={product.image}
                  alt={product.name}
                  width="800"
                  height="600"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-6">
              <span className="eyebrow-label-light mb-3">
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                {product.categoryLabel}
              </span>

              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-5 leading-[1.1] tracking-[-0.025em]">
                {product.name}
              </h1>

              <div className="flex flex-wrap gap-6 py-4 mb-6 border-y border-white/10 text-sm">
                <div className="flex items-center gap-2 text-white/75">
                  <MapPin size={15} className="text-gold" />
                  <span>Origin: <strong className="text-white">{product.origin}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-white/75">
                  <Package size={15} className="text-gold" />
                  <span>MOQ: <strong className="text-white tabular-nums">{product.moq}</strong></span>
                </div>
              </div>

              <p className="text-white/70 text-base leading-relaxed mb-7">
                {product.shortDescription}
              </p>

              {/* Markets */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <Globe size={14} className="text-gold" />
                  <span className="text-gold text-[10px] tracking-[0.2em] uppercase font-heading font-semibold">
                    Export Markets
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.markets.map(m => (
                    <span key={m} className="px-3 py-1 rounded-md border border-white/15 bg-white/5 text-white/80 text-xs font-heading">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Link to={`/contact?product=${encodeURIComponent(product.name)}`} className="btn-primary" id="product-enquiry-cta">
                <span>Request a Quote</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── DETAILS & SPECIFICATIONS ───────────────────────── */}
      <section id="product-detail-info" className="section-pad bg-offwhite" aria-label="Product specifications">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Description + Container Capacity */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <span className="eyebrow-label mb-3">
                  <span className="w-6 h-px bg-gold" aria-hidden="true" />
                  Overview
                </span>
                <h2 className="font-heading font-bold text-navy text-2xl sm:text-3xl mb-5 tracking-tight">
                  Product Description
                </h2>
                <div className="space-y-4">
                  {product.description.split('\n\n').map((para, i) => (
                    <p key={i} className="text-charcoal/75 text-base leading-relaxed">{para}</p>
                  ))}
                </div>
              </div>

              {/* Container Capacity Table */}
              {product.containerCapacity && product.containerCapacity.length > 0 && (
                <div className="bg-white rounded-lg border border-navy/10 p-6 sm:p-8">
                  <h3 className="font-heading font-bold text-navy text-lg mb-5">Container Loadability</h3>
                  <div className="divide-y divide-navy/10">
                    {product.containerCapacity.map(cap => (
                      <div key={cap.type} className="flex justify-between items-center gap-4 py-3.5 first:pt-0 last:pb-0">
                        <span className="text-charcoal/60 text-xs font-semibold tracking-wider uppercase font-heading">
                          {cap.type}
                        </span>
                        <span className="text-navy text-sm font-semibold tabular-nums">{cap.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar: Technical Specifications + Packaging */}
            <div className="lg:col-span-5 space-y-6">
              {/* Specifications */}
              <div className="bg-white rounded-lg p-6 sm:p-8 border border-navy/10">
                <h3 className="font-heading font-bold text-navy text-lg mb-5">Technical Specifications</h3>
                <div className="divide-y divide-navy/10">
                  {product.specifications.map(spec => (
                    <div key={spec.label} className="flex justify-between items-start gap-4 py-3 first:pt-0 last:pb-0">
                      <span className="text-charcoal/55 text-xs font-semibold tracking-wider uppercase font-heading flex-shrink-0">
                        {spec.label}
                      </span>
                      <span className="text-navy text-sm font-medium text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Packaging */}
              <div className="bg-white rounded-lg p-6 sm:p-8 border border-navy/10">
                <h3 className="font-heading font-bold text-navy text-lg mb-4">Packaging Options</h3>
                <ul className="space-y-2.5">
                  {product.packaging.map(pkg => (
                    <li key={pkg} className="flex items-start gap-3 text-charcoal/75 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-dark mt-2 flex-shrink-0" />
                      <span>{pkg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick CTA */}
              <div className="bg-navy-900 rounded-lg p-6 sm:p-8 border border-white/10">
                <h3 className="font-heading font-bold text-white text-lg mb-2">Interested in {product.name}?</h3>
                <p className="text-white/65 text-sm mb-5 leading-relaxed">
                  Send us an enquiry for current FOB/CIF pricing, sample requests, and container availability.
                </p>
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="btn-primary w-full justify-center"
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── RELATED PRODUCTS ────────────────────────────────── */}
      {related.length > 0 && (
        <section id="related-products" className="section-pad bg-white border-t border-navy/10" aria-label="Related products">
          <div className="container-max">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="eyebrow-label mb-2">
                  <span className="w-6 h-px bg-gold" aria-hidden="true" />
                  Related Commodities
                </span>
                <h2 className="font-heading font-bold text-navy text-2xl sm:text-3xl">Similar Products</h2>
              </div>
              <Link to="/products" className="btn-secondary hidden sm:inline-flex">
                <span>View All</span>
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  )
}
