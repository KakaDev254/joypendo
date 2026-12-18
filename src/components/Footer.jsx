import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Linkedin, Twitter, Facebook } from './BrandIcons'
import { NAV, SERVICES, CONTACT } from '../data/site'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: '#1D3447' }}
      className="text-white/80"
    >
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              to="/#home"
              aria-label="Joypendo Consultancy home"
              className="inline-flex items-center"
            >
              <img
                src="/logo.png"
                alt="Joypendo Consultancy"
                className="h-12 w-auto max-w-[220px] object-contain"
              />
            </Link>

            <p className="mt-5 text-sm leading-relaxed max-w-sm">
              Joypendo Consultancy is a professional accounting, tax, auditing and
              business advisory firm helping organisations maintain accurate records,
              meet obligations and strengthen internal operations.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={CONTACT.social.linkedin}
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={CONTACT.social.twitter}
                aria-label="Twitter"
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
              >
                <Twitter size={16} />
              </a>
              <a
                href={CONTACT.social.facebook}
                aria-label="Facebook"
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Quick navigation */}
          <div className="lg:col-span-2">
            <h3
              style={{ color: '#9CD5FF' }}
              className="text-xs font-semibold tracking-[0.18em] uppercase mb-5"
            >
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="hover:text-[#9CD5FF] transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3
              style={{ color: '#9CD5FF' }}
              className="text-xs font-semibold tracking-[0.18em] uppercase mb-5"
            >
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="hover:text-[#9CD5FF] transition"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3
              style={{ color: '#9CD5FF' }}
              className="text-xs font-semibold tracking-[0.18em] uppercase mb-5"
            >
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              {/* Primary email */}
              <li className="flex items-start gap-3">
                <Mail
                  size={16}
                  style={{ color: '#9CD5FF' }}
                  className="shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-[#9CD5FF] transition break-all"
                >
                  {CONTACT.email}
                </a>
              </li>

              {/* Secondary email */}
              {CONTACT.altEmail && (
                <li className="flex items-start gap-3">
                  <Mail
                    size={16}
                    style={{ color: '#9CD5FF' }}
                    className="shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${CONTACT.altEmail}`}
                    className="hover:text-[#9CD5FF] transition break-all"
                  >
                    {CONTACT.altEmail}
                  </a>
                </li>
              )}

              {/* Phone / WhatsApp */}
              <li className="flex items-start gap-3">
                <Phone
                  size={16}
                  style={{ color: '#9CD5FF' }}
                  className="shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9CD5FF] transition"
                >
                  {CONTACT.phone}
                </a>
              </li>

              {/* Location */}
              <li className="flex items-start gap-3">
                <MapPin
                  size={16}
                  style={{ color: '#9CD5FF' }}
                  className="shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{CONTACT.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>© {YEAR} Joypendo Consultancy. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#9CD5FF] transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#9CD5FF] transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}