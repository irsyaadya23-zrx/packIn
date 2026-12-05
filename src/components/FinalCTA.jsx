import { buildWhatsAppUrl, generalMessage } from '../utils/whatsapp.js'
import Button from './ui/Button.jsx'
import Reveal from './ui/Reveal.jsx'

export default function FinalCTA() {
  return (
    <Reveal className="mx-auto mt-16 max-w-[1200px] lg:mt-20">
      <div
        className="flex flex-col items-start justify-between gap-8 rounded-3xl p-7 md:p-10 lg:flex-row lg:items-center lg:p-14"
        style={{ backgroundImage: 'linear-gradient(79deg, #32AB74 0%, #14452F 100%)' }}
      >
        <div className="max-w-[680px]">
          <h2 className="text-[28px] leading-[1.2] font-bold tracking-[-0.015em] text-white md:text-4xl">Siap Pindahan Tanpa Stres Minggu Ini?</h2>
          <p className="mt-3 text-base leading-[1.6] text-brand-soft md:text-lg">
            Konsultasikan jadwal dan kebutuhan pindahanmu sekarang. Gratis estimasi &amp; survei virtual via WhatsApp.
          </p>
        </div>
        <Button href={buildWhatsAppUrl(generalMessage)} variant="lime" whatsapp className="shrink-0 max-sm:w-full max-sm:!px-3">
          Chat WhatsApp Sekarang
        </Button>
      </div>
    </Reveal>
  )
}
