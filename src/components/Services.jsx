import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../data/site'
import Reveal from './Reveal'

export default function Services() {
  return (
    <section id="services" className="py-24 bg-offwhite">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4 text-navy">Core Services</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-navy leading-tight">
            Comprehensive financial support, built around your business.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 90} className="h-full">
              <article className="group h-full bg-white border border-slate-200/70 rounded-lg overflow-hidden flex flex-col hover:border-emerald/60 hover:shadow-xl hover:shadow-navy/5 transition duration-300">
                {/* Image header */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
                </div>

                {/* Body */}
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="font-heading text-lg font-semibold text-navy leading-snug">
                    {s.title}
                  </h3>

                  <p className="mt-3 text-sm text-charcoal/75 leading-relaxed">
                    {s.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-charcoal/75 flex-1">
                    {s.items.slice(0, 5).map((it) => (
                      <li key={it} className="flex gap-2.5 items-start">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald shrink-0"
                          aria-hidden="true"
                        />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/services/${s.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-emerald transition-colors"
                  >
                    Learn More
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}