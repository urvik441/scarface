import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, FileDown, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  // Light navbar when scrolled or on non-home pages; dark editorial header on Home top
  const isLight = scrolled || !isHome

  const navBg = isLight
    ? 'bg-white/95 backdrop-blur-md border-b border-navy/10 shadow-[0_1px_0_rgba(11,28,37,0.06)]'
    : 'bg-navy-900/75 backdrop-blur-md border-b border-white/10'

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="container-max">
        <nav className="flex items-center justify-between h-20" aria-label="Main navigation">
          {/* Brand Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 group" aria-label="SCARFACE Home">
            <img
              src="/SCARFACE_TM.png"
              alt="SCARFACE — The Face of Global Trade"
              className={`h-11 sm:h-12 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90 ${
                !isLight ? 'brightness-0 invert' : ''
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] font-heading tracking-[0.06em] uppercase transition-colors duration-200 ${
                    isLight
                      ? isActive
                        ? 'text-navy font-bold'
                        : 'text-charcoal/70 font-medium hover:text-navy'
                      : isActive
                        ? 'text-gold font-bold'
                        : 'text-white/75 font-medium hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-px transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100 bg-gold' : 'scale-x-0 bg-gold/60'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <a
              href="/Scarface-Overseas-Company-Profile.pdf"
              download="Scarface-Overseas-Company-Profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-heading font-semibold tracking-wide transition-colors duration-200 ${
                isLight ? 'text-navy/75 hover:text-navy' : 'text-white/75 hover:text-gold'
              }`}
              id="navbar-download-catalog"
              title="Download Company Profile (PDF)"
            >
              <FileDown size={14} className="text-gold" />
              <span className="link-underline">Brochure</span>
            </a>

            <span className={`hidden lg:block h-4 w-px ${isLight ? 'bg-navy/15' : 'bg-white/15'}`} aria-hidden="true" />

            <Link
              to="/contact"
              className={`hidden lg:inline-flex items-center gap-1.5 text-xs font-heading font-semibold uppercase tracking-[0.08em] px-4 py-2.5 rounded-md transition-all duration-200 ${
                isLight
                  ? 'bg-navy text-white hover:bg-navy-dark'
                  : 'bg-gold text-navy-900 hover:bg-gold-light'
              }`}
              id="navbar-cta"
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={14} />
            </Link>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-md transition-colors duration-200 ${
                isLight ? 'text-navy hover:bg-navy/5' : 'text-white hover:bg-white/10'
              }`}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        } ${isLight ? 'bg-white border-t border-navy/10' : 'bg-navy-900 border-t border-white/10'}`}
      >
        <div className="container-max py-6 flex flex-col gap-1">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-3 text-sm font-heading tracking-wide uppercase border-b transition-colors duration-200 ${
                  isLight
                    ? isActive
                      ? 'text-navy font-bold border-gold/40'
                      : 'text-charcoal/75 font-medium border-navy/5 hover:text-navy'
                    : isActive
                      ? 'text-gold font-bold border-gold/40'
                      : 'text-white/80 font-medium border-white/5 hover:text-white'
                }`
              }
            >
              <span>{link.label}</span>
              <ArrowUpRight size={14} className="opacity-40" />
            </NavLink>
          ))}
          <div className="pt-5 flex flex-col gap-3">
            <a
              href="/Scarface-Overseas-Company-Profile.pdf"
              download="Scarface-Overseas-Company-Profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-md border text-xs font-heading font-semibold uppercase tracking-wider transition-colors ${
                isLight
                  ? 'border-navy/20 text-navy hover:border-navy'
                  : 'border-white/20 text-white hover:border-gold hover:text-gold'
              }`}
              id="mobile-download-catalog"
            >
              <FileDown size={15} className="text-gold" />
              Download Company Profile (PDF)
            </a>
            <Link
              to="/contact"
              className="btn-primary w-full text-center text-xs uppercase tracking-wider"
              id="mobile-contact-cta"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
