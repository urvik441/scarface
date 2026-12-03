import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/**
 * CTASection — Architectural full-width call to action banner
 * 
 * @param {string} heading
 * @param {string} subheading
 * @param {string} primaryLabel
 * @param {string} primaryTo
 * @param {string} secondaryLabel
 * @param {string} secondaryTo
 */
export default function CTASection({
  heading = 'Ready to Start Trading?',
  subheading = 'Connect with SCARFACE for reliable, premium-quality products from India to your market.',
  primaryLabel = 'Contact Us',
  primaryTo = '/contact',
  secondaryLabel = 'View Our Products',
  secondaryTo = '/products',
}) {
  return (
    <section className="bg-navy-900 border-t border-white/10" aria-label="Call to action">
      <div className="container-max py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="eyebrow-label-light mb-4">
              <span className="w-6 h-px bg-gold" aria-hidden="true" />
              Export Enquiries
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-[1.1] tracking-[-0.025em]">
              {heading}
            </h2>
            <p className="text-white/65 text-base sm:text-lg leading-relaxed max-w-2xl">
              {subheading}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3.5">
            <Link to={primaryTo} className="btn-primary">
              <span>{primaryLabel}</span>
              <ArrowRight size={16} />
            </Link>
            <Link to={secondaryTo} className="btn-ghost-light">
              <span>{secondaryLabel}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
