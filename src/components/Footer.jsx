import { Link } from 'react-router-dom'
import { MapPin, Mail, Phone, Linkedin, Twitter, Instagram, ArrowUpRight, FileDown } from 'lucide-react'
import { companyDetails } from '../data/company'

const footerNav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Our Products' },
  { to: '/contact', label: 'Contact Us' },
]

const categoryLinks = [
  { to: '/products?category=pulses', label: 'Pulses' },
  { to: '/products?category=spices', label: 'Spices' },
  { to: '/products?category=oilseeds', label: 'Oil Seeds' },
  { to: '/products?category=feedmeals', label: 'Feed Meals' },
  { to: '/products', label: 'All Categories' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white text-charcoal border-t border-navy/10" aria-label="Site footer">
      <div className="container-max py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 lg:pr-8">
            <Link to="/" className="inline-flex mb-5" aria-label="SCARFACE Home">
              <img
                src="/SCARFACE_TM.png"
                alt="SCARFACE — The Face of Global Trade"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-charcoal/70 text-sm leading-relaxed mb-6 max-w-sm">
              Connecting quality Indian agricultural commodities with international buyers through dependable sourcing, sortex-cleaned processing, and professional export logistics.
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a
                href="/Scarface-Overseas-Company-Profile.pdf"
                download="Scarface-Overseas-Company-Profile.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-heading font-semibold text-navy border border-navy/20 hover:border-navy hover:bg-navy hover:text-white px-4 py-2.5 rounded-md transition-colors duration-200"
                id="footer-download-catalog-brand"
              >
                <FileDown size={14} className="text-gold" />
                <span>Download E-Brochure (PDF)</span>
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              {[
                { Icon: Linkedin, label: 'LinkedIn', href: companyDetails.social?.linkedin || '#' },
                { Icon: Twitter, label: 'Twitter', href: companyDetails.social?.twitter || '#' },
                { Icon: Instagram, label: 'Instagram', href: companyDetails.social?.instagram || 'https://www.instagram.com/scarface_overseas?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw==' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href !== '#' ? '_blank' : undefined}
                  rel={href !== '#' ? 'noopener noreferrer' : undefined}
                  aria-label={`SCARFACE on ${label}`}
                  className="w-9 h-9 rounded-md border border-navy/15 flex items-center justify-center text-navy/65 hover:border-navy hover:text-navy transition-colors duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-semibold text-navy mb-5 text-[11px] tracking-[0.2em] uppercase">
              Company
            </h3>
            <ul className="space-y-3">
              {footerNav.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-charcoal/70 hover:text-navy text-sm transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    <span className="link-underline">{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/Scarface-Overseas-Company-Profile.pdf"
                  download="Scarface-Overseas-Company-Profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-dark hover:text-navy text-sm transition-colors duration-200 inline-flex items-center gap-1.5 font-medium"
                  id="footer-download-catalog-quicklink"
                >
                  <FileDown size={13} />
                  <span>Company Profile</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-semibold text-navy mb-5 text-[11px] tracking-[0.2em] uppercase">
              Commodities
            </h3>
            <ul className="space-y-3">
              {categoryLinks.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-charcoal/70 hover:text-navy text-sm transition-colors duration-200 inline-flex items-center gap-1"
                  >
                    <span className="link-underline">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4">
            <h3 className="font-heading font-semibold text-navy mb-5 text-[11px] tracking-[0.2em] uppercase">
              Headquarters
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-charcoal/75 text-sm">
                <MapPin size={16} className="text-gold-dark mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-navy">{companyDetails.location}</p>
                  <p className="text-charcoal/65 text-xs leading-relaxed mt-0.5">{companyDetails.fullAddress}</p>
                </div>
              </li>
              <li className="flex items-center gap-3 text-charcoal/75 text-sm">
                <Mail size={16} className="text-gold-dark flex-shrink-0" />
                <a href={`mailto:${companyDetails.email}`} className="hover:text-navy font-medium transition-colors">
                  {companyDetails.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-charcoal/75 text-sm">
                <Phone size={16} className="text-gold-dark mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <a href={`tel:${companyDetails.phone.replace(/\s+/g, '')}`} className="hover:text-navy font-medium transition-colors block tabular-nums">
                    {companyDetails.phone}
                  </a>
                  <a href={`tel:${companyDetails.phoneSecondary.replace(/\s+/g, '')}`} className="hover:text-navy font-medium transition-colors block tabular-nums">
                    {companyDetails.phoneSecondary}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-navy-900 text-white/65 py-5 border-t border-white/10">
        <div className="container-max flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>
            © {currentYear} <span className="text-white font-semibold">SCARFACE</span>. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-white/45">
            <span>{companyDetails.location}</span>
            <span>·</span>
            <span>Import &amp; Export</span>
            <Link to="/contact" className="text-gold hover:text-gold-light inline-flex items-center gap-1 ml-2">
              <span>Enquire</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
