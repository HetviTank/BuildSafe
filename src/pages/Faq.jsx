import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown, FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import PageBanner from '../components/layout/PageBanner'
import CtaBanner from '../components/sections/CtaBanner'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { services } from '../data/services'

const general = [
  {
    q: 'What does BuildSafe Enterprise do?',
    a: 'BuildSafe Enterprise is an ISO 9001:2015 certified consultancy providing fire safety engineering, EHS consultancy, industrial safety training, ISO management system support, third-party inspection, safety audits and civil engineering services for industrial, commercial and institutional facilities across Kutch and Gujarat.',
  },
  {
    q: 'Where does BuildSafe operate?',
    a: 'Our office is in Anjar, Kutch, Gujarat. We provide services across Kutch, Gujarat and, for specialist assignments, across India.',
  },
  {
    q: 'Is BuildSafe Enterprise ISO certified?',
    a: 'Yes. BuildSafe Enterprise is ISO 9001:2015 certified, which means our quality management processes meet internationally recognised standards.',
  },
  {
    q: 'How do I request a site assessment or quotation?',
    a: 'You can call or WhatsApp us on +91 79907 04863, email buildsafeenterprise@gmail.com, or use the Contact form on this website. We respond within one working day.',
  },
  {
    q: 'Do you provide 24/7 emergency response?',
    a: 'Yes. We provide 24/7 emergency response support. Contact us on +91 79907 04863 for urgent requirements.',
  },
]

function Accordion({ items }) {
  const [open, setOpen] = useState(null)
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-100">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-ink-900 transition hover:text-brand-600"
          >
            <span>{item.q}</span>
            <FaChevronDown className={`shrink-0 text-brand-500 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

const serviceFaqs = services.filter((s) => s.faq?.length)

export default function Faq() {
  return (
    <>
      <PageBanner
        eyebrow="FAQ"
        title={<>Frequently asked <span className="text-gradient">questions</span></>}
        description="Answers to common questions about our fire safety, EHS consultancy, industrial safety training and related services."
        crumbs={[{ label: 'FAQ' }]}
      />

      <section className="section bg-slate-50">
        <div className="container-x max-w-3xl mx-auto">
          <SectionHeading align="left" eyebrow="General" title="About BuildSafe Enterprise" />
          <div className="mt-10">
            <Accordion items={general} />
          </div>

          {serviceFaqs.map((service) => (
            <Reveal key={service.slug} className="mt-16">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-500 mb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> {service.title}
                  </span>
                  <h2 className="text-2xl font-bold text-ink-900">{service.title}</h2>
                </div>
                <Link
                  to={`/services/${service.slug}`}
                  className="hidden sm:flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 shrink-0"
                >
                  View service <FaArrowRight className="text-xs" />
                </Link>
              </div>
              <Accordion items={service.faq} />
              <Link
                to={`/services/${service.slug}`}
                className="mt-4 flex sm:hidden items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                View service <FaArrowRight className="text-xs" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
