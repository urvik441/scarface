/**
 * SectionHeading component — editorial section header
 * 
 * @param {string} eyebrow - Small text above heading (optional)
 * @param {string} heading - Main heading text
 * @param {string} subheading - Subheading text (optional)
 * @param {'left'|'center'} align - Text alignment
 * @param {'dark'|'light'} theme - Color theme
 */
export default function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = 'center',
  theme = 'dark',
}) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  const headingColor = theme === 'light' ? 'text-white' : 'text-navy'
  const subColor = theme === 'light' ? 'text-white/65' : 'text-charcoal/65'
  const eyebrowClass = theme === 'light' ? 'eyebrow-label-light' : 'eyebrow-label'

  return (
    <div className={`flex flex-col ${alignClass} mb-12 md:mb-14`}>
      {eyebrow && (
        <span className={`${eyebrowClass} mb-3`}>
          {align === 'left' && <span className="w-6 h-px bg-gold" aria-hidden="true" />}
          {eyebrow}
        </span>
      )}
      <h2 className={`font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-[-0.025em] ${headingColor}`}>
        {heading}
      </h2>
      {subheading && (
        <p className={`mt-4 text-base sm:text-[17px] max-w-2xl leading-relaxed ${subColor}`}>
          {subheading}
        </p>
      )}
    </div>
  )
}
