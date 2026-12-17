import { APPROACH } from '../data/site'
import Reveal from './Reveal'

export default function Approach() {
  return (
    <section className="py-24 bg-offwhite">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4 text-navy">Our Approach</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-navy leading-tight">
            A clear, structured process from first conversation to ongoing support.
          </h2>
        </Reveal>

        {/* Desktop horizontal timeline */}
        <div className="mt-16 hidden lg:block">
          <div className="relative">
            {/* Connecting line */}
            <div
              className="absolute top-5 left-0 right-0 h-px bg-navy/15"
              aria-hidden="true"
            />
            <ol className="relative grid grid-cols-4 gap-8">
              {APPROACH.map((a, i) => (
                <li key={a.step}>
                  <Reveal delay={i * 100}>
                    <div className="w-10 h-10 rounded-full bg-navy text-white font-semibold text-sm flex items-center justify-center relative z-10 ring-4 ring-offwhite">
                      {a.step}
                    </div>
                    <h3 className="mt-6 font-heading text-xl font-semibold text-navy">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-sm text-charcoal/75 leading-relaxed max-w-xs">
                      {a.text}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="mt-12 lg:hidden">
          <div className="relative">
            <div
              className="absolute top-4 bottom-4 left-5 w-px bg-navy/15"
              aria-hidden="true"
            />
            <ol className="space-y-10">
              {APPROACH.map((a, i) => (
                <li key={a.step} className="relative">
                  <Reveal delay={i * 80}>
                    <div className="flex gap-5">
                      <div className="shrink-0 w-10 h-10 rounded-full bg-navy text-white font-semibold text-sm flex items-center justify-center relative z-10 ring-4 ring-offwhite">
                        {a.step}
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-navy">
                          {a.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-charcoal/75 leading-relaxed">
                          {a.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}