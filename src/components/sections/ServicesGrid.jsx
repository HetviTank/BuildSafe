import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa'
import { ServiceArt } from '../illustrations'
import { services } from '../../data/services'

export default function ServicesGrid({ exclude }) {
  const list = exclude ? services.filter((s) => s.slug !== exclude) : services

  // A card left alone on the last row spans the whole row in a wide, horizontal layout.
  const loneOnSm = list.length % 2 === 1
  const loneOnLg = list.length % 3 === 1
  const wideLayout =
    loneOnSm && loneOnLg
      ? { span: 'sm:col-span-2 lg:col-span-3', card: 'sm:flex-row', media: 'sm:w-1/2 lg:w-1/3', body: 'sm:justify-center sm:p-8 lg:p-10', text: 'sm:flex-none', title: 'sm:text-2xl', eyebrow: 'sm:block' }
      : loneOnSm
        ? { span: 'sm:col-span-2 lg:col-span-1', card: 'sm:flex-row lg:flex-col', media: 'sm:w-1/2 lg:w-full', body: 'sm:justify-center sm:p-8 lg:justify-start lg:p-6', text: 'sm:flex-none lg:flex-1', title: 'sm:text-2xl lg:text-xl', eyebrow: 'sm:block lg:hidden' }
        : loneOnLg
          ? { span: 'lg:col-span-3', card: 'lg:flex-row', media: 'lg:w-1/3', body: 'lg:justify-center lg:p-10', text: 'lg:flex-none', title: 'lg:text-2xl', eyebrow: 'lg:block' }
          : null

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => {
        const wide = i === list.length - 1 ? wideLayout : null
        return (
        <motion.div
          key={s.slug}
          className={wide?.span}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: (i % 3) * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to={`/services/${s.slug}`}
            className={`group flex h-full flex-col overflow-hidden ${wide?.card ?? ''} rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-900/5`}
          >
            <div className={`relative aspect-[4/3] shrink-0 overflow-hidden ${wide?.media ?? ''}`}>
              <ServiceArt name={s.art} className="h-full w-full transition duration-700 group-hover:scale-105" />
              <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-white/95 text-lg text-brand-500 shadow-lg transition duration-500 group-hover:rotate-12 group-hover:bg-brand-500 group-hover:text-white">
                <s.icon />
              </span>
            </div>
            <div className={`flex flex-1 flex-col p-6 ${wide?.body ?? ''}`}>
              {wide && (
                <span className={`mb-3 hidden text-xs font-bold uppercase tracking-[0.2em] text-brand-500 ${wide.eyebrow}`}>{s.tagline}</span>
              )}
              <h3 className={`text-xl font-bold transition group-hover:text-brand-600 ${wide?.title ?? ''}`}>{s.title}</h3>
              <p className={`mt-2 flex-1 text-sm leading-relaxed text-slate-600 ${wide ? `max-w-2xl ${wide.text}` : ''}`}>{s.summary}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-500">
                Explore service
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
              </span>
            </div>
          </Link>
        </motion.div>
        )
      })}
    </div>
  )
}
