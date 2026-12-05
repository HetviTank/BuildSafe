import { motion } from 'framer-motion'
import Counter from '../ui/Counter'
import { expertise, highlights } from '../../data/company'

export default function Highlights() {
  return (
    <section id="highlights" aria-label="Highlights" className="relative bg-white">
      <div className="container-x relative z-10 -mt-10 sm:-mt-16 lg:-mt-20">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-slate-200 shadow-2xl shadow-slate-900/5 sm:grid-cols-3 sm:rounded-3xl">
          {highlights.map(({ icon: Icon, value, suffix, text, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group flex flex-row items-center gap-4 bg-white px-5 py-4 transition-colors hover:bg-brand-50 sm:flex-col sm:items-start sm:gap-3 sm:p-6 lg:flex-row lg:items-center lg:p-8"
            >
              <span className="grid h-11 w-11 shrink-0 sm:h-12 sm:w-12 place-items-center rounded-2xl bg-brand-500/10 text-xl text-brand-500 transition group-hover:rotate-6 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                <Icon />
              </span>
              <span>
                <span className="block font-display text-xl font-bold text-ink-900 sm:text-2xl lg:text-3xl">
                  {text ?? <Counter value={value} suffix={suffix} />}
                </span>
                <span className="block text-sm text-slate-500">{label}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden border-y border-slate-100 bg-slate-50 py-4 sm:mt-16 sm:py-5">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...expertise, ...expertise].map((e, i) => (
            <span key={i} className="flex items-center gap-4 px-4 font-display text-base font-semibold sm:gap-6 sm:px-6 sm:text-lg text-slate-400 lg:text-xl">
              {e}
              <span className="text-brand-500">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
