import React from 'react'
import { Link, Navigate, NavLink, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaArrowLeft, FaArrowRight, FaCheck, FaPhoneAlt, FaWhatsapp, FaEnvelope, FaAward, FaChevronDown, FaBuilding, FaIndustry } from 'react-icons/fa'
import PageBanner from '../components/layout/PageBanner'
import CtaBanner from '../components/sections/CtaBanner'
import ServicesGrid from '../components/sections/ServicesGrid'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { SocialIcons } from '../components/ui/SocialLinks'
import { ServiceArt } from '../components/illustrations'
import { contact, process, telHref } from '../data/company'
import { getService, services } from '../data/services'
import { gallery } from '../data/gallery'

const benefits = [
  'Aligned with NBC, IS standards & Factory Rules',
  'Practical, on-site evaluation by experienced engineers',
  'Clear reports with prioritised recommendations',
  'Cost-effective solutions customised to your site',
]

function FaqAccordion({ items }) {
  const [open, setOpen] = React.useState(null)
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

function CtaButtons({ ctas, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {ctas.map((cta) => {
        const cls = cta.primary ? 'btn-primary group' : 'btn-outline group'
        if (cta.kind === 'email') {
          const href = `mailto:${contact.emails[0]}?subject=${encodeURIComponent(cta.subject ?? '')}`
          return (
            <a key={cta.label} href={href} className={cls}>
              {cta.label} <FaArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
          )
        }
        return (
          <Link key={cta.label} to={cta.to} className={cls}>
            {cta.label} <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        )
      })}
    </div>
  )
}

function WorkPanels({ panels }) {
  const [open, setOpen] = React.useState(0)
  return (
    <div className="space-y-3">
      {panels.map((panel, i) => (
        <div key={panel.title} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-100">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-ink-900 transition hover:text-brand-600"
          >
            <span>{panel.title}</span>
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
                <div className="space-y-4 px-6 pb-6 text-sm leading-relaxed text-slate-600">
                  {panel.intro && <p>{panel.intro}</p>}
                  {panel.points && (
                    <ul className="space-y-2">
                      {panel.points.map((p) => (
                        <li key={p} className="flex gap-2.5">
                          <FaCheck className="mt-1 shrink-0 text-[10px] text-brand-500" /> {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  {panel.terms && (
                    <dl className="divide-y divide-slate-100 rounded-xl ring-1 ring-slate-100">
                      {panel.terms.map((t) => (
                        <div key={t.term} className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                          <dt className="font-semibold text-ink-900">{t.term}</dt>
                          <dd>{t.text}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {panel.paragraphs?.map((para) => <p key={para}>{para}</p>)}
                  {panel.highlight && (
                    <p className="rounded-xl border-l-4 border-brand-500 bg-brand-50 px-4 py-3 font-semibold text-ink-900">{panel.highlight}</p>
                  )}
                  {panel.outro && <p className="italic text-slate-500">{panel.outro}</p>}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

function Sidebar({ current }) {
  return (
    <aside className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <h3 className="text-lg font-bold">All Services</h3>
        <ul className="mt-4 space-y-1.5">
          {services.map((s) => (
            <li key={s.slug}>
              <NavLink
                to={`/services/${s.slug}`}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' : 'text-ink-900 hover:bg-brand-50 hover:text-brand-600'
                  }`
                }
              >
                <s.icon className={s.slug === current ? 'text-white' : 'text-brand-500'} />
                <span className="flex-1">{s.title}</span>
                <FaArrowRight className="text-xs opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-6 lg:sticky lg:top-28">
      <div className="relative overflow-hidden rounded-3xl bg-white p-7 border border-slate-200 shadow-sm text-ink-900">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/30 blur-2xl" />
        <h3 className="relative text-xl font-bold text-ink-900">Need help with this?</h3>
        <p className="relative mt-2 text-sm text-slate-500">Talk to our team — 24/7 emergency response.</p>
        <div className="relative mt-5 space-y-3">
          <a href={telHref(contact.phones[0])} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold transition hover:bg-brand-500">
            <FaPhoneAlt className="text-brand-400" /> {contact.phones[0]}
          </a>
          <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold transition hover:bg-[#25D366]">
            <FaWhatsapp className="text-lg text-[#25D366]" /> Chat on WhatsApp
          </a>
          <a href={`mailto:${contact.emails[0]}`} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold transition hover:bg-brand-500">
            <FaEnvelope className="text-brand-400" /> Email us
          </a>
        </div>
        <SocialIcons size="sm" tone="light" className="relative mt-6 justify-center" />
      </div>

      <div className="flex items-center gap-4 rounded-3xl bg-brand-50 p-6 ring-1 ring-brand-100">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-500 text-xl text-white">
          <FaAward />
        </span>
        <p className="text-sm font-semibold text-ink-900">ISO 9001:2015 certified quality management</p>
      </div>
      </div>
    </aside>
  )
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)

  if (!service) return <Navigate to="/services" replace />

  const photos = gallery.filter((g) => g.category === service.art)
  const index = services.indexOf(service)
  const prev = services[(index - 1 + services.length) % services.length]
  const next = services[(index + 1) % services.length]

  return (
    <>
      <PageBanner
        eyebrow={service.tagline}
        title={service.title}
        description={service.summary}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
      >
        <div className="relative">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-500/40 to-transparent blur-xl" />
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
            <ServiceArt name={service.art} className="aspect-[4/3] w-full" />
          </div>
        </div>
      </PageBanner>

      <section className="section bg-slate-50">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-500">
                <service.icon /> Overview
              </span>
              <p className="mt-5 text-xl leading-relaxed text-ink-800">{service.intro}</p>
              {service.ctas && <CtaButtons ctas={service.ctas} className="mt-7" />}
            </Reveal>

            <h2 className="mt-14 text-2xl font-bold sm:text-3xl">What we offer</h2>
            <div className="mt-6 space-y-5">
              {service.items.map((item, i) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition duration-500 hover:shadow-xl hover:ring-brand-200 sm:p-8"
                >
                  <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand-500 transition duration-500 group-hover:scale-y-100" />
                  <div className="flex flex-col gap-5 sm:flex-row">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-500 text-xl text-white transition duration-500 group-hover:bg-brand-600">
                {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold sm:text-xl">{item.title}</h3>
                      {item.description && (
                        <p className="mt-2 text-sm text-slate-500">{item.description}</p>
                      )}
                      {item.subgroups ? (
                        <div className="mt-4 grid gap-5 sm:grid-cols-2">
                          {item.subgroups.map((sg) => (
                            <div key={sg.label}>
                              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-500">{sg.label}</p>
                              <ul className="space-y-1.5">
                                {sg.points.map((p) => (
                                  <li key={p} className="flex gap-2 text-sm text-slate-600">
                                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-brand-500/10 text-[8px] text-brand-500"><FaCheck /></span>
                                    {p}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                          {item.points?.map((p) => (
                            <li key={p} className="flex gap-2.5 text-sm text-slate-600">
                              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500/10 text-[9px] text-brand-500">
                                <FaCheck />
                              </span>
                              {p}
                            </li>
                          ))}
                        </ul>
                      )}
                      {item.note && (
                        <p className="mt-4 text-xs italic text-slate-400 border-l-2 border-brand-200 pl-3">{item.note}</p>
                      )}
                      {item.link && (
                        <Link to={item.link.to} className="group/link mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700">
                          {item.link.label} <FaArrowRight className="text-xs transition-transform group-hover/link:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {photos.length > 0 && (
              <>
                <h2 className="mt-14 text-2xl font-bold sm:text-3xl">From the field</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {photos.slice(0, 4).map((photo, i) => (
                    <Reveal key={photo.title} delay={i * 0.08}>
                      <figure className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-white border border-slate-200">
                        <img
                          src={photo.src}
                          alt={photo.title}
                          loading="lazy"
                          className={`h-full w-full object-cover transition duration-700 group-hover:scale-110 ${photo.position ?? ''}`}
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/50 to-transparent p-5 pt-12 text-sm font-semibold text-white">
                          {photo.title}
                        </figcaption>
                      </figure>
                    </Reveal>
                  ))}
                </div>
              </>
            )}

            {/* Legal & Technical Compliance Note */}
            {service.legalNote && (
              <Reveal className="mt-10 rounded-2xl border border-amber-100 bg-amber-50 p-6">
                <p className="text-sm leading-relaxed text-amber-900">
                  <span className="font-bold">Legal &amp; Technical Compliance: </span>{service.legalNote}
                </p>
              </Reveal>
            )}

            {/* Working Approach */}
            {service.approach && (
              <Reveal className="mt-14">
                <h2 className="text-2xl font-bold sm:text-3xl">{service.approachTitle ?? 'Our working approach'}</h2>
                <ol className="mt-6 space-y-3">
                  {service.approach.map((step, i) => (
                    <li key={i} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-100">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-500 text-xs font-bold text-white">{String(i + 1).padStart(2, '0')}</span>
                      <p className="text-sm leading-relaxed text-slate-700">{step}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}

            {/* What You Receive */}
            {service.deliverables && (
              <Reveal className="mt-14 rounded-3xl bg-slate-50 p-8 sm:p-10 ring-1 ring-slate-100">
                <h2 className="text-2xl font-bold text-ink-900">What you receive</h2>
                {service.deliverablesIntro && <p className="mt-3 text-sm text-slate-500">{service.deliverablesIntro}</p>}
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex gap-3 text-sm text-slate-700">
                      <FaCheck className="mt-0.5 shrink-0 text-brand-500" /> {d}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {/* How We Work With You */}
            {service.workPanels && (
              <Reveal className="mt-14">
                <h2 className="text-2xl font-bold sm:text-3xl">How we work with you</h2>
                <div className="mt-6">
                  <WorkPanels panels={service.workPanels} />
                </div>
              </Reveal>
            )}

            {/* Industries We Serve */}
            {service.industries && (
              <Reveal className="mt-14">
                <h2 className="text-2xl font-bold sm:text-3xl">{service.industriesTitle ?? 'Industries we serve'}</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.industries.map((ind) => (
                    <div key={ind} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-100 text-sm font-medium text-ink-900">
                      <FaIndustry className="shrink-0 text-brand-500" /> {ind}
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {/* Why BuildSafe */}
            <Reveal className="mt-14 rounded-3xl bg-white p-8 sm:p-10 border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold text-ink-900">Why BuildSafe Enterprise?</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {(service.whyUs ?? benefits).map((b) => (
                  <li key={b} className="flex gap-3 text-slate-600">
                    <FaCheck className="mt-1 shrink-0 text-brand-400" /> {b}
                  </li>
                ))}
              </ul>
              {!service.closing && (
                <Link to={`/contact?service=${service.slug}`} className="btn-primary group mt-8">
                  Enquire about this service <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </Reveal>

            {/* Closing call to action */}
            {service.closing && (
              <Reveal className="mt-14 rounded-3xl bg-brand-50 p-8 ring-1 ring-brand-100 sm:p-10">
                <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">{service.closing.title}</h2>
                <p className="mt-4 leading-relaxed text-slate-600">{service.closing.text}</p>
                <CtaButtons ctas={service.closing.ctas} className="mt-7" />
                {service.closing.tagline && (
                  <p className="mt-7 text-sm font-semibold text-brand-600">{service.closing.tagline}</p>
                )}
              </Reveal>
            )}

            {/* FAQ */}
            {service.faq && (
              <Reveal className="mt-14">
                <h2 className="text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
                <div className="mt-6">
                  <FaqAccordion items={service.faq} />
                </div>
              </Reveal>
            )}

            {/* How we work */}
            <h2 className="mt-14 text-2xl font-bold sm:text-3xl">How we work</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {process.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <div className="flex h-full gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-100">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
                      <Icon />
                    </span>
                    <div>
                      <h3 className="font-bold">{i + 1}. {title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Prev / next */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2">
              <Link to={`/services/${prev.slug}`} className="group rounded-2xl bg-white p-5 ring-1 ring-slate-100 transition hover:ring-brand-300">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <FaArrowLeft className="transition group-hover:-translate-x-1" /> Previous
                </span>
                <span className="mt-1 block font-bold text-ink-900 group-hover:text-brand-600">{prev.title}</span>
              </Link>
              <Link to={`/services/${next.slug}`} className="group rounded-2xl bg-white p-5 text-right ring-1 ring-slate-100 transition hover:ring-brand-300">
                <span className="flex items-center justify-end gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                  Next <FaArrowRight className="transition group-hover:translate-x-1" />
                </span>
                <span className="mt-1 block font-bold text-ink-900 group-hover:text-brand-600">{next.title}</span>
              </Link>
            </div>
          </div>

          <Sidebar current={service.slug} />
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Explore More" title="Other services" />
          <div className="mt-12">
            <ServicesGrid exclude={service.slug} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
