import { WHY, WHY_BANNER } from '../data/site'
import Reveal from './Reveal'

export default function WhyChoose() {
  const featured = WHY.slice(0, 2)
  const rest = WHY.slice(2)

  return (
    <section className="py-24 bg-white">
      <div className="container-x">
        {/* Editorial header */}
        <Reveal className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4 text-navy">Why Choose Joypendo</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy leading-[1.1]">
              Financial Accuracy.
              <span className="block text-navy/70">Better Business Decisions.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8">
            <p className="text-charcoal/75 leading-relaxed">
              We combine professional rigour with practical business understanding —
              so your numbers are accurate, your reporting is clear, and your
              decisions are well-informed.
            </p>
          </div>
        </Reveal>

        {/* Cinematic banner with floating feature card */}
        <Reveal delay={120} className="mt-14 relative">
          <div className="relative h-[380px] sm:h-[440px] rounded-lg overflow-hidden">
            <img
              src={WHY_BANNER.src}
              alt={WHY_BANNER.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-navy/55 to-navy/20" />

            {/* Floating white feature card */}
            <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:w-[400px] lg:w-[440px] bg-white rounded-lg p-6 sm:p-7 shadow-xl">
              <div className="h-1 w-12 bg-gold rounded-full mb-5" aria-hidden="true" />
              <div className="grid gap-6">
                {featured.map((item, i) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-[auto_1fr] gap-x-5"
                  >
                    <span
                      className="font-heading text-2xl font-semibold text-gold leading-none pt-0.5"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-heading font-semibold text-navy leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-charcoal/70 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Remaining 4 value points — numbered, no icons */}
        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {rest.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="border-t border-slate-200 pt-6 grid grid-cols-[auto_1fr] gap-x-6">
                <span
                  className="font-heading text-2xl font-semibold text-gold leading-none pt-0.5"
                  aria-hidden="true"
                >
                  {String(i + 3).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-navy leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-charcoal/70 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}