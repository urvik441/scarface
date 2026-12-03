import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MapPin, Mail, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { products } from '../data/products'
import { companyDetails } from '../data/company'

const productOptions = ['General Inquiry', ...products.map(p => p.name)]

const countries = [
  // North America
  'United States', 'Canada', 'Mexico',
  // Central America
  'Costa Rica', 'Guatemala', 'Panama', 'Honduras', 'El Salvador', 'Nicaragua', 'Belize',
  // South America
  'Brazil', 'Argentina', 'Colombia', 'Chile', 'Peru', 'Ecuador',
  // Europe
  'United Kingdom', 'Germany', 'Netherlands', 'France', 'Spain', 'Italy', 'Poland', 'Belgium', 'Turkey',
  // Asia
  'India', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman', 'Bahrain',
  'Singapore', 'Malaysia', 'Vietnam', 'Thailand', 'Indonesia', 'Philippines', 'Japan', 'South Korea', 'China',
  // Africa
  'South Africa', 'Nigeria', 'Egypt', 'Kenya', 'Ghana', 'Tanzania', 'Ethiopia', 'Morocco',
  'Other',
]

export default function Contact() {
  const [searchParams] = useSearchParams()
  const rawParam = searchParams.get('product') || ''
  const prefilledProduct = productOptions.includes(rawParam) ? rawParam : 'General Inquiry'

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    product: prefilledProduct,
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Full Name is required'
    if (!form.company.trim()) e.company = 'Company Name is required'
    if (!form.email.trim()) e.email = 'Email Address is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address'
    if (!form.phone.trim()) e.phone = 'Phone / WhatsApp number is required'
    if (!form.country.trim()) e.country = 'Please select your country'
    if (!form.product.trim() || form.product === '') e.product = 'Please select a product'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const [apiError, setApiError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
    if (apiError) setApiError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setStatus('loading')
    setApiError('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'f93ec51e-94c1-4320-81fc-a3cd7d18308e',
          from_name: 'SCARFACE Export Website',
          subject: `New Export Enquiry from ${form.name} — ${form.product || 'General'}`,
          name: form.name,
          company: form.company || 'Not provided',
          email: form.email,
          phone: form.phone || 'Not provided',
          country: form.country || 'Not specified',
          product: form.product || 'General Inquiry',
          message: form.message,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setStatus('success')
      } else {
        setApiError(data.message || 'Something went wrong. Please try again or contact us directly.')
        setStatus('idle')
      }
    } catch (err) {
      setApiError('Network error. Please check your internet connection or email us directly at scarfaceoverseas@gmail.com')
      setStatus('idle')
    }
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 bg-white border rounded-md text-sm text-charcoal placeholder-charcoal/35 focus:outline-none focus:ring-2 transition-all duration-200 ${
      errors[field]
        ? 'border-red-500 focus:border-red-500 focus:ring-red-100'
        : 'border-navy/15 focus:border-navy focus:ring-navy/10'
    }`

  return (
    <>
      {/* ─── PAGE HERO ─────────────────────────────────────── */}
      <section
        className="bg-navy-900 pt-32 pb-20 border-b border-white/10"
        aria-label="Contact page hero"
      >
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="eyebrow-label-light mb-4">
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                Get In Touch
              </span>
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06] tracking-[-0.03em]">
                Let's Build Global Connections.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-white/65 text-base leading-relaxed">
                Ready to source quality Indian products? Reach out for pricing, specifications, or samples.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT SECTION ───────────────────────────────── */}
      <section id="contact-main" className="section-pad bg-offwhite" aria-label="Contact form and information">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left — Contact Info & Map */}
            <div className="lg:col-span-5">
              <span className="eyebrow-label mb-3">
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                Contact Details
              </span>
              <h2 className="font-heading font-bold text-navy text-2xl sm:text-3xl mb-8 leading-tight">
                Reach SCARFACE
              </h2>

              <div className="divide-y divide-navy/10 border-y border-navy/10 mb-8">
                {[
                  {
                    Icon: MapPin,
                    label: 'Office Address',
                    value: companyDetails.fullAddress,
                    sub: companyDetails.location,
                  },
                  {
                    Icon: Mail,
                    label: 'Official Email',
                    value: companyDetails.email,
                    href: `mailto:${companyDetails.email}`,
                    sub: companyDetails.workingHours,
                  },
                  {
                    Icon: Phone,
                    label: 'Phone & WhatsApp',
                    customRender: (
                      <div className="space-y-1">
                        <a href={`tel:${companyDetails.phone.replace(/\s+/g, '')}`} className="text-navy font-medium text-sm hover:text-gold-dark transition-colors block tabular-nums">
                          {companyDetails.phone}
                        </a>
                        <a href={`tel:${companyDetails.phoneSecondary.replace(/\s+/g, '')}`} className="text-navy font-medium text-sm hover:text-gold-dark transition-colors block tabular-nums">
                          {companyDetails.phoneSecondary}
                        </a>
                      </div>
                    ),
                    sub: companyDetails.workingHours,
                  },
                ].map(({ Icon, label, value, href, customRender, sub }) => (
                  <div key={label} className="py-5 flex gap-4">
                    <Icon size={18} className="text-gold-dark mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] tracking-[0.18em] uppercase font-heading font-semibold text-charcoal/50 mb-1">
                        {label}
                      </p>
                      {customRender ? (
                        customRender
                      ) : href ? (
                        <a href={href} className="text-navy font-medium text-sm hover:text-gold-dark transition-colors block leading-snug">
                          {value}
                        </a>
                      ) : (
                        <p className="text-navy font-medium text-sm leading-snug">{value}</p>
                      )}
                      {sub && <p className="text-charcoal/50 text-xs mt-1">{sub}</p>}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Google Map */}
              <div className="rounded-lg overflow-hidden border border-navy/15 bg-white">
                <iframe
                  title="SCARFACE Office Location — Junagadh, Gujarat"
                  src="https://maps.google.com/maps?q=Shop%20no.%201%2C%20Riddhi%20villa%20building%2C%20Khalipur%20main%20road%2C%20Joshipara%2C%20Junagadh%20362001%20Gujarat%20India&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-56 border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="p-4 border-t border-navy/10">
                  <p className="text-navy font-heading font-semibold text-sm flex items-center gap-2">
                    <MapPin size={14} className="text-gold-dark" />
                    Joshipara, Junagadh – 362001, Gujarat, India
                  </p>
                  <p className="text-charcoal/55 text-xs mt-1">
                    Shop no. 1, Riddhi villa building, Behind genius public school
                  </p>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-lg p-7 sm:p-10 border border-navy/10">
                {status === 'success' ? (
                  <div className="text-center py-12">
                    <div className="w-14 h-14 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 size={28} className="text-green-600" />
                    </div>
                    <h3 className="font-heading font-bold text-navy text-2xl mb-3">Enquiry Sent!</h3>
                    <p className="text-charcoal/70 text-base mb-7 max-w-md mx-auto">
                      Thank you for reaching out. We will review your enquiry and get back to you shortly.
                    </p>
                    <button
                      onClick={() => { setStatus('idle'); setForm({ name:'',company:'',email:'',phone:'',country:'',product: prefilledProduct || 'General Inquiry',message:'' }) }}
                      className="btn-secondary"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form id="contact-form" onSubmit={handleSubmit} noValidate>
                    <h3 className="font-heading font-bold text-navy text-2xl mb-2">Send an Enquiry</h3>
                    <p className="text-charcoal/60 text-sm mb-8">
                      Fill in the form below and our export team will respond within 24 hours.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-[11px] font-semibold text-charcoal/65 tracking-[0.12em] uppercase font-heading mb-2">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="name" name="name" type="text"
                          value={form.name} onChange={handleChange}
                          placeholder="Your full name"
                          className={inputClass('name')}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={11} />{errors.name}</p>}
                      </div>

                      {/* Company */}
                      <div>
                        <label htmlFor="company" className="block text-[11px] font-semibold text-charcoal/65 tracking-[0.12em] uppercase font-heading mb-2">
                          Company Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="company" name="company" type="text"
                          value={form.company} onChange={handleChange}
                          placeholder="Your company name"
                          className={inputClass('company')}
                        />
                        {errors.company && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={11} />{errors.company}</p>}
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-[11px] font-semibold text-charcoal/65 tracking-[0.12em] uppercase font-heading mb-2">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email" name="email" type="email"
                          value={form.email} onChange={handleChange}
                          placeholder="your@email.com"
                          className={inputClass('email')}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={11} />{errors.email}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-[11px] font-semibold text-charcoal/65 tracking-[0.12em] uppercase font-heading mb-2">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="phone" name="phone" type="tel"
                          value={form.phone} onChange={handleChange}
                          placeholder="+1 234 567 8900"
                          className={inputClass('phone')}
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={11} />{errors.phone}</p>}
                      </div>

                      {/* Country */}
                      <div>
                        <label htmlFor="country" className="block text-[11px] font-semibold text-charcoal/65 tracking-[0.12em] uppercase font-heading mb-2">
                          Country <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="country" name="country"
                          value={form.country} onChange={handleChange}
                          className={inputClass('country') + ' cursor-pointer'}
                        >
                          <option value="">Select your country</option>
                          {countries.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        {errors.country && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={11} />{errors.country}</p>}
                      </div>

                      {/* Product */}
                      <div>
                        <label htmlFor="product" className="block text-[11px] font-semibold text-charcoal/65 tracking-[0.12em] uppercase font-heading mb-2">
                          Product Interested In <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="product" name="product"
                          value={form.product} onChange={handleChange}
                          className={inputClass('product') + ' cursor-pointer'}
                        >
                          <option value="">Select a product</option>
                          {productOptions.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                        {errors.product && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={11} />{errors.product}</p>}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="mb-7">
                      <label htmlFor="message" className="block text-[11px] font-semibold text-charcoal/65 tracking-[0.12em] uppercase font-heading mb-2">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message" name="message"
                        value={form.message} onChange={handleChange}
                        rows={5}
                        placeholder="Tell us about your requirements — product specifications, quantities, destination port, etc."
                        className={inputClass('message') + ' resize-none'}
                      />
                      {errors.message && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={11} />{errors.message}</p>}
                    </div>

                    {apiError && (
                      <div className="mb-5 p-3.5 rounded-md bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                        <AlertCircle size={14} className="flex-shrink-0" />
                        <span>{apiError}</span>
                      </div>
                    )}

                    <button
                      id="contact-submit-btn"
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary w-full justify-center py-4 text-sm uppercase tracking-wider disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Enquiry</span>
                          <Send size={15} />
                        </>
                      )}
                    </button>

                    <p className="text-charcoal/50 text-xs text-center mt-4">
                      Directly delivered to our export team. We respect your privacy and respond within 24 hours.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
