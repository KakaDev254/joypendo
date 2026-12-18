import { INDUSTRIES } from '../data/site'
import Reveal from './Reveal'

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-white">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4 text-navy">Industries We Support</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-navy leading-tight">
            Sectors we are positioned to support.
          </h2>
          <p className="mt-4 text-charcoal/75 leading-relaxed">
            We work with organisations across a range of sectors — adapting our
            accounting, tax, auditing, compliance and stock management support to how
            each business operates.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.title} delay={i * 80}>
              <div className="group relative overflow-hidden rounded-lg h-64">
                <img
                  src={ind.image}
                  alt={ind.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-navy/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div
                    className="h-0.5 w-8 bg-gold mb-3 transition-all duration-300 group-hover:w-14"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-lg font-semibold text-white leading-snug">
                    {ind.title}
                  </h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}