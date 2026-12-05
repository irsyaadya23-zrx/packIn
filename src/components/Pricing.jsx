import { packages } from '../data/packages.js'
import PricingCard from './PricingCard.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Pricing() {
  return (
    <section id="paket-layanan" className="px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        title="Transparan, Fleksibel, & Terima Beres"
        subtitle="Pilih paket sesuai kebutuhan pindahanmu, semua sudah termasuk reusable box dan cleaning service."
      />
      <div className="mx-auto mt-10 grid max-w-[1200px] gap-7 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
        {packages.map((pkg, i) => (
          // Di tablet, kartu ketiga dipusatkan pada baris kedua.
          <Reveal key={pkg.id} delay={i * 0.12} className="md:last:col-span-2 md:last:w-[calc(50%-0.875rem)] md:last:justify-self-center lg:last:col-span-1 lg:last:w-auto lg:last:justify-self-stretch">
            <PricingCard pkg={pkg} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mx-auto mt-10 max-w-[1200px] rounded-3xl border border-[#d5d5d5] bg-white/20 px-7 py-[18px] text-center lg:mt-12 lg:rounded-full">
        <p className="text-sm leading-normal font-semibold text-brand-dark">
          Butuh penyesuaian? Tersedia layanan Add-On: Box Tambahan, Material Proteksi Ekstra, &amp; Tenaga Tambahan.
        </p>
      </Reveal>
    </section>
  )
}
