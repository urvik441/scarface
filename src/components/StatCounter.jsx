import { useEffect, useRef, useState } from 'react'

/**
 * StatCounter — animates a number from 0 to target when in view
 * 
 * @param {number|string} value - Target value (e.g. 10, 100)
 * @param {string} suffix - Suffix like '+', '%', 'k'
 * @param {string} label - Descriptive label below the number
 * @param {string} prefix - Optional prefix (e.g. '$')
 */
export default function StatCounter({ value, suffix = '', label, prefix = '' }) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef(null)

  const isNumeric = typeof value === 'number' || /^\d+$/.test(String(value).trim())
  const numericTarget = isNumeric ? parseInt(value, 10) : 0

  useEffect(() => {
    if (!isNumeric) {
      setHasAnimated(true)
      return
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setCount(numericTarget)
      setHasAnimated(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 1400
          const steps = 45
          const increment = numericTarget / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= numericTarget) {
              setCount(numericTarget)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.4 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [numericTarget, hasAnimated, isNumeric])

  return (
    <div ref={ref} className="border-t border-white/15 pt-5">
      <div className="flex items-baseline gap-1 mb-1.5">
        {prefix && <span className="text-xl font-heading font-semibold text-gold">{prefix}</span>}
        <span className="text-4xl sm:text-5xl font-heading font-extrabold text-white leading-none tabular-nums tracking-tight">
          {isNumeric ? count : value}
        </span>
        {suffix && (
          <span className="text-2xl font-heading font-bold text-gold">{suffix}</span>
        )}
      </div>
      <p className="text-white/60 text-xs font-heading uppercase tracking-[0.14em]">{label}</p>
    </div>
  )
}
