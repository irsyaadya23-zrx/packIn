import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/content.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'
import Button from './ui/Button.jsx'
import Reveal from './ui/Reveal.jsx'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="mx-auto grid max-w-[1200px] items-start gap-10 lg:grid-cols-[380fr_756fr] lg:gap-16">
      <Reveal className="flex flex-col items-start gap-4">
        <span className="rounded-full bg-brand-soft px-3.5 py-1.5 text-xs font-bold tracking-[0.06em] text-brand-dark uppercase">(FAQ)</span>
        <h2 className="text-[28px] leading-[1.2] font-bold tracking-[-0.015em] md:text-4xl">Pertanyaan yang Sering Diajukan</h2>
        <p className="leading-[1.55] text-muted">
          Butuh informasi lebih lanjut soal jadwal, ukuran armada, atau sistem reusable box? Tim kami siap bantu.
        </p>
        <Button href={buildWhatsAppUrl()} variant="outline" className="!rounded-xl">Tanya Admin via WA</Button>
      </Reveal>

      <div className="space-y-4">
        {faqs.map(({ q, a }, i) => {
          const open = openIndex === i
          return (
            <Reveal key={q} delay={i * 0.08}>
              <div className={`rounded-2xl border-[1.5px] transition-colors ${open ? 'border-brand-dark bg-bg-main' : 'border-line bg-white hover:border-brand-dark/40'}`}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={open}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 pt-[22px] transition-[padding] ${open ? 'pb-3' : 'pb-[22px]'} text-left text-base leading-[1.4] font-semibold md:px-6 md:text-lg ${open ? 'text-brand-dark' : ''}`}
                  >
                    {q}
                    <ChevronDown aria-hidden="true" className={`size-5 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-[22px] leading-[1.55] text-muted md:px-6">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}
