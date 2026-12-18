import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { NAV } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  // On service detail pages, force solid white navbar so it's readable
  const isDetailPage = pathname.startsWith('/services/')
  const solid = scrolled || isDetailPage

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-white shadow-sm' : 'bg-[#1D3447]/90 backdrop-blur-sm'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-4">
        {/* Logo — white on dark hero, dark on white navbar */}
        <Link
          to="/#home"
          aria-label="Joypendo Consultancy home"
          className="flex items-center shrink-0"
        >
          <img
            src={solid ? '/white_logo.png' : '/logo.png'}
            alt="Joypendo Consultancy"
            className="h-12 sm:h-14 w-auto max-w-[220px] sm:max-w-[260px] object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`text-sm font-medium transition ${
                solid
                  ? 'text-[#243B4E] hover:text-[#355872]'
                  : 'text-white/90 hover:text-[#9CD5FF]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link to="/#contact" className="btn-primary text-sm">
            <Phone size={16} />
            Get a Consultation
          </Link>
        </div>

        <button
          className={`lg:hidden shrink-0 ${solid ? 'text-[#1D3447]' : 'text-white'}`}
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
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className="py-3 px-2 text-[#243B4E] font-medium hover:text-[#355872]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/#contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-3 justify-center"
            >
              Get a Consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}