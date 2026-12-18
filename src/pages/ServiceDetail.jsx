import { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { SERVICES } from '../data/site'
import Reveal from '../components/Reveal'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = SERVICES.find((s) => s.slug === slug)

  // Update page title + meta description for SEO
  useEffect(() => {
    if (!service) return
    document.title = `${service.title} | Joypendo Consultancy`

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', service.description)
  }, [service])

  if (!service) return <Navigate to="/" replace />

  const others = SERVICES.filter((s) => s.slug !== slug).slice(0, 3)

  return (
    <main className="pt-20">
      {/* Hero banner */}
      <section
        className="relative py-24 text-white overflow-hidden"
        style={{ backgroundColor: '#1D3447' }}
      >
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="h-full w-full object-cover opacity-25"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(29, 52, 71, 0.7)' }}
          />
        </div>

        <div className="container-x relative z-10">
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-[#9CD5FF] transition mb-8"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to all services
          </Link>

          <p className="eyebrow mb-4" style={{ color: '#9CD5FF' }}>
            Service
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight max-w-3xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-white/80 leading-relaxed text-lg">
            {service.intro}
          </p>
        </div>
      </section>

      {/* Details + Outcomes */}
      <section className="py-24 bg-white">
        <div className="container-x grid lg:grid-cols-12 gap-14">
          {/* What's included */}
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-4 text-navy">What&apos;s Included</p>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-navy leading-tight">
              How we support you
            </h2>

            <ul className="mt-8 space-y-4">
              {service.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-charcoal/85 leading-relaxed"
                >
                  <span
                    className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: '#355872' }}
                    aria-hidden="true"
                  >
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Outcomes + CTA */}
          <Reveal delay={120} className="lg:col-span-5">
            <div
              className="rounded-lg p-8 text-white"
              style={{ backgroundColor: '#1D3447' }}
            >
              <p className="eyebrow mb-4" style={{ color: '#9CD5FF' }}>
                What You Gain
              </p>
              <h2 className="font-heading text-2xl font-semibold leading-snug">
                Practical outcomes for your business
              </h2>

              <ul className="mt-6 space-y-3 text-sm text-white/80">
                {service.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9CD5FF] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/#contact"
                state={{ preselectService: service.title }}
                className="mt-8 w-full inline-flex items-center justify-center gap-2 bg-[#7AAACE] hover:bg-[#6a9bc0] text-[#1D3447] font-semibold px-6 py-3 rounded-md transition"
              >
                Discuss This Service
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="py-24 bg-offwhite">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4 text-navy">Explore More</p>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-navy">
              Other services you may need
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={i * 90}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group bg-white border border-slate-200/70 rounded-lg overflow-hidden h-full flex flex-col hover:border-emerald/60 hover:shadow-xl hover:shadow-navy/5 transition duration-300"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-heading text-lg font-semibold text-navy leading-snug">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm text-charcoal/75 leading-relaxed flex-1">
                      {s.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-emerald transition-colors">
                      View Service
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}