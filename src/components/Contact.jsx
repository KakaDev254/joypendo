import { useState } from 'react'
import { Send, MessageCircle, Mail, MapPin } from 'lucide-react'
import { CONTACT, SERVICES } from '../data/site'
import Reveal from './Reveal'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Placeholder: wire this to your backend / email service / Django API
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section
      id="contact"
      style={{ backgroundColor: '#1D3447' }}
      className="py-24 text-white relative overflow-hidden"
    >
      {/* Soft decorative glows */}
      <div
        style={{ backgroundColor: 'rgba(156, 213, 255, 0.10)' }}
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        style={{ backgroundColor: 'rgba(122, 170, 206, 0.15)' }}
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative grid lg:grid-cols-2 gap-14">
        {/* Left: copy + contact details */}
        <Reveal>
          <p className="eyebrow mb-4" style={{ color: '#9CD5FF' }}>
            Contact &amp; Consultation
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold leading-tight text-white">
            Let&apos;s Bring Clarity to Your Business Finances.
          </h2>
          <p className="mt-5 text-white/80 leading-relaxed max-w-lg">
            Whether you need tax support, accounting services, internal auditing or
            better stock management, Joypendo is ready to understand your business
            needs.
          </p>

          <div className="mt-10 space-y-4 text-sm text-white">
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-3 hover:text-[#9CD5FF] transition"
            >
              <Mail size={18} style={{ color: '#9CD5FF' }} aria-hidden="true" />
              {CONTACT.email}
            </a>
            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-[#9CD5FF] transition"
            >
              <MessageCircle size={18} style={{ color: '#9CD5FF' }} aria-hidden="true" />
              WhatsApp: {CONTACT.phone}
            </a>
            <p className="flex items-center gap-3">
              <MapPin size={18} style={{ color: '#9CD5FF' }} aria-hidden="true" />
              {CONTACT.location}
            </p>
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={120}>
          <form
            onSubmit={handleSubmit}
            className="bg-white text-charcoal rounded-lg p-7 sm:p-9 shadow-xl"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Name" name="fullName" required />
              <Field label="Business Name" name="businessName" />
              <Field label="Email Address" name="email" type="email" required />
              <Field label="Phone Number" name="phone" type="tel" />

              <div className="sm:col-span-2">
                <label
                  htmlFor="service"
                  className="block text-sm font-medium mb-1.5"
                >
                  Service Required
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  className="w-full rounded-md border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-[#1D3447]"
                >
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full rounded-md border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:border-[#1D3447]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#7AAACE] hover:bg-[#6a9bc0] text-[#1D3447] font-semibold px-6 py-3 rounded-md transition"
            >
              <Send size={16} aria-hidden="true" />
              Submit Inquiry
            </button>

            {sent && (
              <p
                role="status"
                className="mt-4 text-sm rounded-md px-4 py-2.5"
                style={{ color: '#1D3447', backgroundColor: 'rgba(122, 170, 206, 0.2)' }}
              >
                Thank you — your inquiry has been received. We&apos;ll be in touch shortly.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', required = false }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-1.5">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-md border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:border-[#1D3447]"
      />
    </div>
  )
}