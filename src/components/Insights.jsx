import { ArrowRight, CalendarDays } from 'lucide-react'
import { INSIGHTS } from '../data/site'
import Reveal from './Reveal'

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function Insights() {
  return (
    <section id="insights" className="py-24 bg-offwhite">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow mb-4 text-navy">Insights and Resources</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-navy leading-tight">
            Financial and tax updates for Kenyan businesses.
          </h2>
          <p className="mt-4 text-charcoal/75 leading-relaxed">
            Short, practical articles on tax compliance, eTIMS, accounting best
            practices, financial management and inventory control.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {INSIGHTS.map((post, i) => (
            <Reveal key={post.title} delay={i * 90}>
              <article className="group flex flex-col">
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-4 flex items-center gap-3 text-xs">
                  <span className="bg-emerald/15 text-navy font-semibold px-2.5 py-1 rounded">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-charcoal/60">
                    <CalendarDays size={14} aria-hidden="true" />
                    {formatDate(post.date)}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-lg font-semibold text-navy leading-snug transition-colors group-hover:text-emerald">
                  {post.title}
                </h3>

                <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">
                  {post.excerpt}
                </p>

                <a
                  href="#insights"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald hover:gap-2.5 transition-all"
                >
                  Read More <ArrowRight size={16} aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}