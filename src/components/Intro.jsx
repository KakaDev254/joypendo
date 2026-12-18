import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

export default function Intro() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        {/* Left: photograph */}
        <Reveal>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80"
              alt="Joypendo Consultancy advisor reviewing financial documents with a client"
              loading="lazy"
              className="w-full h-[460px] object-cover rounded-lg"
            />
            {/* Decorative accent square — soft sky blue */}
            <div
              className="hidden sm:block absolute -bottom-6 -right-6 w-32 h-32 bg-gold rounded-lg -z-10"
              aria-hidden="true"
            />
          </div>
        </Reveal>

        {/* Right: copy */}
        <Reveal delay={120}>
          <p className="eyebrow mb-4 text-navy">About Joypendo Consultancy</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-navy leading-tight">
            Your Trusted Partner in Financial Management.
          </h2>
          <p className="mt-6 text-charcoal/80 leading-relaxed">
            Joypendo Consultancy is a professional firm committed to helping businesses
            manage their financial responsibilities with accuracy, transparency and
            confidence.
          </p>
          <p className="mt-4 text-charcoal/80 leading-relaxed">
            We work alongside organisations to maintain accurate financial records,
            meet tax obligations, improve financial management and strengthen internal
            business operations — including compliance, licensing, payroll and practical
            financial training.
          </p>
          <a href="/#services" className="btn-outline mt-8">
            Discover Joypendo <ArrowRight size={18} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}