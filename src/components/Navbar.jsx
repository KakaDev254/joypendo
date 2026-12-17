import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { NAV } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm' : 'bg-ink/90 backdrop-blur-sm'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-4">
        {/* Logo — natural aspect, no clipping */}
        <a href="#home" aria-label="Joypendo home" className="flex items-center shrink-0">
          <img
            src="/logo.svg"
            alt="Joypendo"
            className="h-12 w-auto max-w-[180px] object-contain sm:h-14 sm:max-w-[220px]"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition ${
                scrolled
                  ? 'text-charcoal hover:text-navy'
                  : 'text-white/90 hover:text-gold'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <a href="#contact" className="btn-primary text-sm">
            <Phone size={16} />
            Get a Consultation
          </a>
        </div>

        <button
          className={`lg:hidden shrink-0 ${scrolled ? 'text-ink' : 'text-white'}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg">
          <nav className="container-x flex flex-col py-4 gap-1">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 px-2 text-charcoal font-medium hover:text-navy"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-3 justify-center"
            >
              Get a Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}