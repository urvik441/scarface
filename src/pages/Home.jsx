import { Link } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, Globe, Truck, MessageCircle,
  Handshake, Award, BadgePercent, FileDown
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import StatCounter from '../components/StatCounter'
import CTASection from '../components/CTASection'
import { products, categories } from '../data/products'
import { useFadeIn } from '../hooks/useFadeIn'

/* ─── WHY CHOOSE DATA ────────────────────────────────────────────────── */
const whyData = [
  {
    num: '01',
    Icon: Award,
    title: 'Quality First',
    desc: 'We focus on consistent quality sourcing through established supplier networks and quality checks.',
  },
  {
    num: '02',
    Icon: Globe,
    title: 'Global Standards',
    desc: 'Products and processes aligned with international food safety and trade documentation requirements.',
  },
  {
    num: '03',
    Icon: BadgePercent,
    title: 'Competitive Pricing',
    desc: 'We offer competitive pricing backed by reliable sourcing and efficient supply-chain management, ensuring strong value while maintaining export standards.',
  },
  {
    num: '04',
    Icon: Truck,
    title: 'Efficient Logistics',
    desc: 'Coordinated shipping and documentation support for smoother international trade and dependable sourcing continuity on schedule.',
  },
  {
    num: '05',
    Icon: MessageCircle,
    title: 'Transparent Communication',
    desc: 'Clear communication at every stage — from inquiry and sampling to shipment and payment.',
  },
  {
    num: '06',
    Icon: Handshake,
    title: 'Long-Term Partnerships',
    desc: 'We aim to build lasting buyer-supplier relationships built on mutual trust and reliability.',
  },
]

/* ─── HOW WE WORK DATA ──────────────────────────────────────────────── */
const stepsData = [
  {
    num: '01',
    title: 'Source',
    desc: 'Identify reliable suppliers, evaluate quality, and source raw materials directly from trusted agricultural belts across India.',
  },
  {
    num: '02',
    title: 'Quality Verification',
    desc: 'Detailed inspections, specifications review, and advanced Sortex machine cleaning to deliver clean, export-ready commodities.',
  },
  {
    num: '03',
    title: 'Packaging',
    desc: 'Hygienic, contamination-free packaging and fumigation using food-grade materials to preserve freshness and aroma.',
  },
  {
    num: '04',
    title: 'Delivery',
    desc: 'Coordinated logistics, customs clearance, freight arrangements, and international shipping documentation from India.',
  },
]

/* ─── STATS DATA ─────────────────────────────────────────────────────── */
const statsData = [
  { value: '10', suffix: '+', label: 'Product Categories' },
  { value: '6', suffix: '', label: 'Global Regions' },
  { value: '100', suffix: '%', label: 'Commitment to Quality' },
  { value: '24/7', suffix: '', label: 'Global Communication' },
]

/* ─── GLOBAL REGIONS ─────────────────────────────────────────────────── */
const exportRegions = [
  { name: 'Asia', focus: 'Pulses, Spices, Oil Seeds & Feed Meals' },
  { name: 'Europe', focus: 'Sortex-Cleaned Seeds, Spices & Hulled Sesame' },
  { name: 'Africa', focus: 'Pulses, Chickpeas & Agricultural Commodities' },
  { name: 'North America', focus: 'Spices, Psyllium Husk & Specialty Pulses' },
  { name: 'South America', focus: 'Oil Seeds, Spices & Feed Ingredients' },
  { name: 'Central America', focus: 'Pulses, Cumin, Fennel & Sesame Seeds' },
]

export default function Home() {
  const introRef = useFadeIn()
  const productsRef = useFadeIn()
  const whyRef = useFadeIn()
  const stepsRef = useFadeIn()

  const spotlightProducts = products.slice(0, 2)
  const secondaryProducts = products.slice(2, 6)
  const productCategories = categories.filter(c => c.id !== 'all')

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative bg-navy-900 pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
        aria-label="Hero section"
      >
        <div className="container-max relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7">
              <div className="eyebrow-label-light mb-6">
                <span className="w-8 h-px bg-gold" aria-hidden="true" />
                <span>Gujarat, India · International Commodities</span>
              </div>

              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[64px] text-white leading-[1.04] tracking-[-0.03em] mb-6">
                Connecting Gujarat to{' '}
                <span className="text-gold">Global Markets.</span>
              </h1>

              <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-xl mb-9">
                SCARFACE is an India-based import and export house supplying sortex-cleaned pulses, aromatic spices, oil seeds, and feed meals to international buyers across six global regions.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <Link to="/products" id="hero-cta-products" className="btn-primary px-7 py-4">
                  <span>Explore Our Products</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/contact" id="hero-cta-contact" className="btn-ghost-light px-7 py-4">
                  <span>Contact Us</span>
                </Link>
              </div>

              <a
                href="/Scarface-Overseas-Company-Profile.pdf"
                download="Scarface-Overseas-Company-Profile.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-heading font-semibold uppercase tracking-[0.14em] text-white/60 hover:text-gold transition-colors duration-200"
                id="hero-download-catalog"
              >
                <FileDown size={14} className="text-gold" />
                <span className="link-underline">Download Company Profile (PDF)</span>
              </a>
            </div>

            {/* Right Framed Photography */}
            <div className="lg:col-span-5">
              <div className="relative rounded-lg overflow-hidden border border-white/15 bg-navy-dark">
                <img
                  src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&q=85"
                  alt="International maritime container shipping and global commodity trade"
                  className="w-full aspect-[4/3] lg:aspect-[4/4.5] object-cover"
                  fetchPriority="high"
                />
                <div className="p-5 bg-navy-dark/95 border-t border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-heading uppercase tracking-[0.2em] text-gold mb-1">
                      Export Hub
                    </p>
                    <p className="text-white font-heading font-semibold text-sm">
                      Junagadh, Gujarat — India
                    </p>
                  </div>
                  <span className="text-xs font-heading text-white/55 tabular-nums">
                    19 Export Lines
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Architectural Spec Strip */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <span className="block text-[10px] font-heading uppercase tracking-[0.2em] text-white/45 mb-1">
                Core Portfolio
              </span>
              <span className="text-white/90 font-medium">
                Pulses · Spices · Oil Seeds · Feed Meals
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-heading uppercase tracking-[0.2em] text-white/45 mb-1">
                Quality Standard
              </span>
              <span className="text-white/90 font-medium">
                Machine &amp; Sortex Cleaned · Export Grade
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-heading uppercase tracking-[0.2em] text-white/45 mb-1">
                Trade Corridors
              </span>
              <span className="text-white/90 font-medium">
                Asia · Europe · Africa · Americas
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BRAND INTRO ─────────────────────────────────────────── */}
      <section id="brand-intro" className="section-pad bg-offwhite" aria-label="Brand introduction">
        <div className="container-max">
          <div
            ref={introRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center opacity-0 translate-y-6 transition-all duration-700"
          >
            {/* Left Image */}
            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-navy/10 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1000&q=80"
                  alt="International trade and logistics operations"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="px-6 py-4 bg-white border-t border-navy/10 flex items-center justify-between">
                  <span className="text-xs font-heading font-semibold uppercase tracking-[0.16em] text-navy">
                    Origin: Gujarat, India
                  </span>
                  <span className="text-xs text-charcoal/55">
                    Direct Farmer &amp; Mill Sourcing
                  </span>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6">
              <span className="eyebrow-label mb-3">
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                Who We Are
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-navy leading-[1.12] tracking-[-0.025em] mb-5">
                From Gujarat to Global Markets
              </h2>
              <p className="text-charcoal/75 text-base leading-relaxed mb-8">
                SCARFACE connects manufacturers, suppliers, buyers, and international markets through reliable import-export operations — with Gujarat as our home and the world as our market.
              </p>

              {/* Hairline Capability List */}
              <div className="divide-y divide-navy/10 border-y border-navy/10 mb-8">
                {[
                  'Quality sourcing from established supplier networks',
                  'International food safety and trade documentation standards',
                  'Sortex machine cleaning & hygienic export packaging',
                  'Long-term buyer-supplier partnerships built on trust',
                ].map((item, idx) => (
                  <div key={item} className="py-3.5 flex items-baseline gap-4">
                    <span className="text-xs font-heading font-semibold text-gold-dark tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-sm text-charcoal/80 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link to="/about" className="btn-primary">
                  <span>About SCARFACE</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="/Scarface-Overseas-Company-Profile.pdf"
                  download="Scarface-Overseas-Company-Profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  id="home-download-catalog"
                >
                  <FileDown size={16} />
                  <span>Download Catalog (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ────────────────────────────────────── */}
      <section id="products-home" className="section-pad bg-white border-t border-navy/10" aria-label="Featured products">
        <div className="container-max">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow-label mb-3">
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                Export Portfolio
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] text-navy leading-[1.12] tracking-[-0.025em]">
                Our Commodities
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-heading font-semibold uppercase tracking-[0.12em] text-navy hover:text-gold-dark transition-colors"
            >
              <span>View All {products.length} Products</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* 4-Category Quick Navigation Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-navy/10 rounded-lg overflow-hidden mb-12 divide-y sm:divide-y-0 sm:divide-x divide-navy/10 bg-offwhite">
            {productCategories.map(cat => {
              const count = products.filter(p => p.category === cat.id).length
              return (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.id}`}
                  className="p-5 flex items-center justify-between hover:bg-white transition-colors duration-200 group"
                >
                  <div>
                    <p className="font-heading font-bold text-navy text-base group-hover:text-gold-dark transition-colors">
                      {cat.label}
                    </p>
                    <p className="text-xs text-charcoal/55 mt-0.5 tabular-nums">
                      {count} Commodities
                    </p>
                  </div>
                  <ArrowUpRight size={16} className="text-navy/40 group-hover:text-gold-dark transition-colors" />
                </Link>
              )
            })}
          </div>

          <div
            ref={productsRef}
            className="opacity-0 translate-y-6 transition-all duration-700"
          >
            {/* 2 Editorial Spotlight Commodities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {spotlightProducts.map(product => (
                <article
                  key={product.id}
                  className="group bg-offwhite rounded-lg border border-navy/10 overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-navy/30 transition-colors duration-300"
                >
                  <Link
                    to={`/products/${product.slug}`}
                    className="sm:col-span-5 relative overflow-hidden bg-white"
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-56 sm:h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-heading font-semibold tracking-[0.18em] uppercase text-gold-dark">
                          {product.categoryLabel}
                        </span>
                        <span className="text-[11px] text-charcoal/50 tabular-nums">
                          {product.origin}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-navy text-xl mb-2.5 group-hover:text-gold-dark transition-colors">
                        <Link to={`/products/${product.slug}`}>{product.name}</Link>
                      </h3>
                      <p className="text-charcoal/65 text-sm leading-relaxed mb-4">
                        {product.shortDescription}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-navy/10 flex items-center justify-between">
                      <span className="text-xs text-charcoal/55 tabular-nums">
                        MOQ: {product.moq}
                      </span>
                      <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-heading font-semibold uppercase tracking-[0.1em] text-navy group-hover:text-gold-dark"
                      >
                        <span>Details</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* 4-Column Secondary Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {secondaryProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-navy/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-charcoal/65">
              Looking for full technical specifications, moisture limits, or container capacities?
            </p>
            <Link to="/products" className="btn-secondary">
              <span>Browse Full Catalog</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── GLOBAL PRESENCE & METRICS ──────────────────────────── */}
      <section
        id="statistics"
        className="section-pad bg-navy-900 text-white"
        aria-label="Global presence and company metrics"
      >
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Narrative + Stats */}
            <div className="lg:col-span-5">
              <span className="eyebrow-label-light mb-3">
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                Global Footprint
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white leading-[1.12] tracking-[-0.025em] mb-5">
                Reliable Trade Across Six Global Regions
              </h2>
              <p className="text-white/65 text-base leading-relaxed mb-10">
                From our base in Junagadh, Gujarat, we coordinate sourcing, inspection, and international freight to serve buyers across Asia, Europe, Africa, and the Americas.
              </p>

              <div className="grid grid-cols-2 gap-x-8 gap-y-8">
                {statsData.map((stat) => (
                  <StatCounter key={stat.label} {...stat} />
                ))}
              </div>
            </div>

            {/* Right Column: 2x3 Hairline Region Matrix */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-white/15 rounded-lg overflow-hidden divide-y sm:divide-y-0 bg-navy-dark/50">
                {exportRegions.map((region, idx) => (
                  <div
                    key={region.name}
                    className={`p-6 border-white/10 ${
                      idx % 2 === 0 ? 'sm:border-r' : ''
                    } ${idx < 4 ? 'sm:border-b' : ''}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-heading font-bold text-white text-lg">
                        {region.name}
                      </h3>
                      <span className="text-[11px] font-heading text-gold tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {region.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ──────────────────────────────────────── */}
      <section id="why-us-home" className="section-pad bg-offwhite" aria-label="Why choose SCARFACE">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <span className="eyebrow-label mb-3">
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                Why SCARFACE
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-navy leading-[1.12] tracking-[-0.025em] mb-4">
                Built on Trust &amp; Consistency
              </h2>
              <p className="text-charcoal/65 text-base leading-relaxed mb-6">
                International buyers rely on predictable specifications, transparent communication, and on-schedule documentation.
              </p>
              <Link to="/contact" className="btn-secondary">
                <span>Discuss Your Requirements</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div
              ref={whyRef}
              className="lg:col-span-8 opacity-0 translate-y-6 transition-all duration-700"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
                {whyData.map(({ num, Icon, title, desc }) => (
                  <div key={title} className="border-t border-navy/15 pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <Icon size={20} className="text-gold-dark" />
                      <span className="text-xs font-heading font-semibold text-charcoal/40 tabular-nums">
                        {num}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-navy text-lg mb-2">
                      {title}
                    </h3>
                    <p className="text-charcoal/65 text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW WE WORK ────────────────────────────────────────── */}
      <section id="how-we-work" className="section-pad bg-white border-t border-navy/10" aria-label="How SCARFACE works">
        <div className="container-max">
          <SectionHeading
            eyebrow="Our Process"
            heading="How We Work"
            subheading="From farm-level sourcing to international port delivery, every stage follows strict quality and documentation discipline."
            align="left"
          />
          <div
            ref={stepsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 opacity-0 translate-y-6 transition-all duration-700"
          >
            {stepsData.map(({ num, title, desc }) => (
              <div key={num} className="border-t-2 border-gold pt-6">
                <span className="block font-heading font-extrabold text-3xl text-navy/25 tabular-nums mb-4">
                  {num}
                </span>
                <h3 className="font-heading font-bold text-navy text-xl mb-3">
                  {title}
                </h3>
                <p className="text-charcoal/65 text-sm leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─────────────────────────────────────────── */}
      <CTASection
        heading="Let's Build Global Connections."
        subheading="Reach out to SCARFACE today and take the first step toward a reliable international trade partnership."
        primaryLabel="Send an Enquiry"
        primaryTo="/contact"
        secondaryLabel="Explore Our Products"
        secondaryTo="/products"
      />
    </>
  )
}
