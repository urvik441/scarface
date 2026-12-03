import { Target, Eye, FileDown, ShieldCheck, Award, Globe, FileCheck2, Handshake, TrendingUp } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import { useFadeIn } from '../hooks/useFadeIn'

const values = [
  { num: '01', Icon: ShieldCheck, title: 'Integrity', desc: 'Honest and transparent in all our business dealings.' },
  { num: '02', Icon: Award, title: 'Quality', desc: 'Consistent focus on product quality and reliability.' },
  { num: '03', Icon: Globe, title: 'Global Mindset', desc: 'Building global connections through quality, trust, and innovation.' },
  { num: '04', Icon: FileCheck2, title: 'Professionalism', desc: 'Professional communication, documentation, and service.' },
  { num: '05', Icon: Handshake, title: 'Partnership', desc: 'Building long-term relationships over short-term transactions.' },
  { num: '06', Icon: TrendingUp, title: 'Growth', desc: 'Continuously improving our reach, products, and services.' },
]

export default function About() {
  const storyRef = useFadeIn()
  const missionRef = useFadeIn()
  const valuesRef = useFadeIn()

  return (
    <>
      {/* ─── PAGE HERO ────────────────────────────────────────────── */}
      <section
        className="bg-navy-900 pt-32 pb-20 border-b border-white/10"
        aria-label="About page hero"
      >
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="eyebrow-label-light mb-4">
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                About SCARFACE
              </span>
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06] tracking-[-0.03em]">
                The Face of Global Trade
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-white/65 text-base leading-relaxed">
                A Gujarat-based import and export company built on the values of trust, quality, and long-term international partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OUR STORY ──────────────────────────────────────────── */}
      <section id="our-story" className="section-pad bg-white" aria-label="Our story">
        <div className="container-max">
          <div
            ref={storyRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center opacity-0 translate-y-6 transition-all duration-700"
          >
            <div className="lg:col-span-6">
              <span className="eyebrow-label mb-3">
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                Our Story
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-navy leading-[1.12] tracking-[-0.025em] mb-6">
                Who We Are
              </h2>

              <div className="space-y-5 text-charcoal/75 text-base leading-relaxed">
                <p>
                  SCARFACE is an India-based import and export company with a mission to connect India's finest products with international buyers across the world. Founded with a clear vision for global trade, we operate at the intersection of Indian quality and international commerce.
                </p>
                <p>
                  India has long been a hub of commerce and entrepreneurship. We leverage this heritage to build trade relationships that are not just transactional, but long-term and mutually beneficial. Our team is committed to professional, transparent, and reliable service at every stage of the export process.
                </p>
                <p>
                  We specialise in sourcing and exporting quality pulses, spices, oilseeds, and feed-meals, carefully selected to meet the requirements of international buyers. From direct sourcing and quality inspection to proper processing, packaging, and export coordination, we focus on delivering consistent products and dependable service to customers across South America, Europe, Africa, Asia, North America, and Central America.
                </p>
              </div>

              <div className="mt-8 pt-7 border-t border-navy/10 flex flex-wrap items-center gap-4">
                <a
                  href="/Scarface-Overseas-Company-Profile.pdf"
                  download="Scarface-Overseas-Company-Profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  id="about-download-profile"
                >
                  <FileDown size={16} />
                  <span>Download Company Profile (PDF)</span>
                </a>
                <span className="text-xs text-charcoal/55 font-heading uppercase tracking-wider">
                  Official Digital Catalog
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-navy/10 bg-offwhite">
                <img
                  src="/about-who-we-are.jpg"
                  alt="Indian agricultural commodities export - quality pulses, spices, and oilseeds for international trade"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="p-5 bg-white border-t border-navy/10 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-heading uppercase tracking-[0.2em] text-gold-dark mb-0.5">
                      Headquarters
                    </p>
                    <p className="text-navy font-heading font-bold text-base">
                      Junagadh, Gujarat, India
                    </p>
                  </div>
                  <span className="text-xs font-heading text-charcoal/55 uppercase tracking-wider">
                    Export House
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MISSION & VISION ───────────────────────────────────── */}
      <section id="mission-vision" className="section-pad bg-offwhite border-t border-navy/10" aria-label="Mission and vision">
        <div className="container-max">
          <div
            ref={missionRef}
            className="grid grid-cols-1 md:grid-cols-2 border border-navy/10 rounded-lg bg-white divide-y md:divide-y-0 md:divide-x divide-navy/10 opacity-0 translate-y-6 transition-all duration-700"
          >
            {[
              {
                Icon: Target,
                eyebrow: 'Our Mission',
                heading: 'What We Do',
                text: 'To connect quality Indian products with international markets through trust, reliability, and professional global trade — creating lasting value for our suppliers, buyers, and trade partners.',
              },
              {
                Icon: Eye,
                eyebrow: 'Our Vision',
                heading: "Where We're Headed",
                text: 'To build SCARFACE into a trusted global trading partner connecting businesses across borders — known for consistency, integrity, and the quality of everything we export.',
              },
            ].map(({ Icon, eyebrow, heading, text }) => (
              <div key={eyebrow} className="p-8 sm:p-12">
                <div className="flex items-center justify-between mb-6">
                  <span className="eyebrow-label">{eyebrow}</span>
                  <Icon size={20} className="text-navy/60" />
                </div>
                <h3 className="font-heading font-bold text-navy text-2xl sm:text-3xl mb-4 tracking-tight">
                  {heading}
                </h3>
                <p className="text-charcoal/70 text-base leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VALUES ─────────────────────────────────────────────── */}
      <section id="our-values" className="section-pad bg-white border-t border-navy/10" aria-label="Our values">
        <div className="container-max">
          <SectionHeading
            eyebrow="What We Stand For"
            heading="Our Values"
            subheading="The principles that guide every business decision and trade relationship at SCARFACE."
            align="left"
          />
          <div
            ref={valuesRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-navy/10 opacity-0 translate-y-6 transition-all duration-700"
          >
            {values.map(({ num, Icon, title, desc }) => (
              <div
                key={title}
                className="p-7 sm:p-8 border-r border-b border-navy/10 hover:bg-offwhite/60 transition-colors duration-200"
              >
                <div className="flex items-center justify-between mb-5">
                  <Icon size={20} className="text-gold-dark" />
                  <span className="text-xs font-heading font-semibold text-charcoal/35 tabular-nums">
                    {num}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-navy text-lg mb-2">
                  {title}
                </h3>
                <p className="text-charcoal/65 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ────────────────────────────────────────────────── */}
      <CTASection
        heading="Partner With SCARFACE"
        subheading="Connect with us to discuss sourcing, pricing, and export requirements for your business."
        primaryLabel="Get in Touch"
        primaryTo="/contact"
        secondaryLabel="View Our Products"
        secondaryTo="/products"
      />
    </>
  )
}
