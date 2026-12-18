import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ArrowRight } from 'lucide-react'
import { HERO_SLIDES } from '../data/site'

const SLIDE_INTERVAL = 6500

export default function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length)
    }, SLIDE_INTERVAL)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="home"
      className="hero-section relative isolate flex items-center overflow-hidden bg-ink"
      aria-label="Hero"
    >
      {/* Background slider */}
      <div className="absolute inset-0 -z-10">
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={slide.image}
            className={`hero-slide ${i === active ? 'is-active' : ''}`}
            aria-hidden={i !== active}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchpriority={i === 0 ? 'high' : 'low'}
            />
          </div>
        ))}
        {/* Consistent uniform overlay */}
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Minimal content */}
      <div className="container-x relative z-10 pt-32 pb-32 text-white">
        <p className="eyebrow mb-8 flex items-center gap-3 text-gold">
          <span className="inline-block h-3.5 w-px bg-current" aria-hidden="true" />
          Accounting · Tax · Audit · Compliance · Advisory
        </p>

        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-[-0.02em] max-w-3xl">
          Clarity in numbers.
          <span className="mt-1 block text-white/75">
            Confidence in business.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
          Tax, accounting, audit, compliance, licensing and stock management —
          structured for clarity and sustainable growth.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link to="/#services" className="hero-primary-btn group">
            Explore Services
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <Link to="/#contact" className="hero-secondary-btn">
            Talk to Us
          </Link>
        </div>
      </div>

      {/* Minimal editorial slide counter + indicators */}
      <div className="absolute bottom-8 right-6 z-10 flex items-center gap-4 sm:right-10">
        <span className="hidden sm:inline text-xs tracking-[0.2em] text-white/50 font-medium">
          {String(active + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
        </span>
        <div className="flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setActive(i)}
              className={`hero-indicator ${i === active ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <Link
        to="/#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-white/60 transition hover:text-white sm:block"
      >
        <ChevronDown size={24} strokeWidth={1.5} className="animate-bounce" />
      </Link>
    </section>
  )
}