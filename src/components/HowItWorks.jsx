import { steps } from '../data/content.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="bg-white px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        title="Dari Berantakan Sampai Siap Huni"
        subtitle="Tak perlu repot cari kardus bekas, sewa mobil terpisah, atau bersih-bersih sendirian."
        className="max-w-[640px]"
      />
      <ol className="mx-auto mt-10 grid max-w-[1200px] gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.1} className="h-full">
              <div className="group h-full rounded-[20px] border border-line bg-bg-main p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-dark/40 hover:shadow-lift">
                <img src={step.icon} alt="" width="56" height="56" loading="lazy" className="mx-auto size-14 transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3" />
                <h3 className="mt-4 text-lg leading-[1.4] font-semibold">{step.title}</h3>
                <p className="mt-4 text-sm leading-normal font-medium text-muted">{step.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
