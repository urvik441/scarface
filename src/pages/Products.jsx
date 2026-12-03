import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import CTASection from '../components/CTASection'
import { products, categories, getProductsByCategory } from '../data/products'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get('category') || 'all'
  const [activeCategory, setActiveCategory] = useState(categoryParam)
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')

  // Keep active category in sync with URL search params
  useEffect(() => {
    setActiveCategory(categoryParam)
  }, [categoryParam])

  // Debounce search input by 250ms
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(searchQuery), 250)
    return () => clearTimeout(timer)
  }, [searchQuery])

  useEffect(() => {
    const filtered = getProductsByCategory(activeCategory).filter(p =>
      p.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(debouncedQuery.toLowerCase())
    )
    setFilteredProducts(filtered)
  }, [activeCategory, debouncedQuery])

  const handleCategorySelect = (catId) => {
    setActiveCategory(catId)
    if (catId === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ category: catId })
    }
  }

  return (
    <>
      {/* ─── PAGE HERO ───────────────────────────────────────── */}
      <section
        className="bg-navy-900 pt-32 pb-20 border-b border-white/10"
        aria-label="Products page hero"
      >
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="eyebrow-label-light mb-4">
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                Export Portfolio
              </span>
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06] tracking-[-0.03em]">
                Our Commodities
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-white/65 text-base leading-relaxed">
                Premium quality Indian pulses, spices, oil seeds, and feed meals sourced, verified, and exported worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FILTER & GRID ─────────────────────────────────── */}
      <section id="products-grid" className="section-pad bg-offwhite" aria-label="Product catalog">
        <div className="container-max">
          {/* Toolbar: Category Tabs + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 mb-10 border-b border-navy/10">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product categories">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  id={`cat-tab-${cat.id}`}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold font-heading uppercase tracking-[0.08em] transition-all duration-200 ${
                    activeCategory === cat.id
                      ? 'bg-navy text-white'
                      : 'bg-white text-charcoal/70 hover:text-navy border border-navy/15 hover:border-navy/35'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input
                id="product-search"
                type="search"
                placeholder="Search commodities..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-navy/15 rounded-md text-sm text-charcoal placeholder-charcoal/40 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition-all duration-200"
                aria-label="Search products"
              />
            </div>
          </div>

          {/* Results count */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-charcoal/60 text-xs font-heading uppercase tracking-[0.12em]">
              Showing <strong className="text-navy tabular-nums">{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-lg border border-navy/10">
              <p className="text-charcoal/65 text-base font-heading mb-5">
                No products found matching your search.
              </p>
              <button
                onClick={() => { setSearchQuery(''); handleCategorySelect('all') }}
                className="btn-primary"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── CTA ────────────────────────────────────────────── */}
      <CTASection
        heading="Looking for a Specific Product?"
        subheading="Can't find what you need? Contact us — we may be able to source additional products on request."
        primaryLabel="Send an Enquiry"
        primaryTo="/contact"
        secondaryLabel="About SCARFACE"
        secondaryTo="/about"
      />
    </>
  )
}
