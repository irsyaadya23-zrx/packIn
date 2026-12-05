import { motion } from 'framer-motion'
import heroImage from '../assets/img/Hero-Moving.png'
import { scrollToSection } from '../utils/scroll.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'
import Button from './ui/Button.jsx'

const rise = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section
      id="beranda"
      className="flex items-center px-5 pt-28 pb-16 sm:px-8 lg:min-h-[735px] lg:pt-36 lg:pb-24"
      style={{ backgroundImage: 'linear-gradient(27deg, #F9FAF8 32%, #F5FAF3 79%, #EAF8E4 104%)' }}
    >
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-8 lg:grid-cols-[634fr_478fr] lg:gap-12">
        <div>
          <motion.h1 {...rise(0.05)} className="text-[30px] leading-[1.15] font-bold tracking-[-0.02em] min-[375px]:text-4xl md:text-5xl xl:text-[52px]">
            Pindahan Terima Beres, Tanpa Drama &amp; Bebas Sampah Kardus.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-[590px] text-base leading-[1.6] text-muted md:text-lg"
          >
            Solusi pindahan terintegrasi mulai dari packing dengan reusable box, transportasi aman,
            penataan ulang, hingga pembersihan ruangan. Kamu cukup duduk santai.
          </motion.p>
          <motion.div {...rise(0.45)} className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button href="#simulasi-harga" variant="lime" onClick={(e) => scrollToSection(e, 'simulasi-harga')}>
              Hitung Estimasi Biaya
            </Button>
            <Button href={buildWhatsAppUrl()} whatsapp>Tanya Admin via WA</Button>
          </motion.div>
        </div>
        <motion.img
          src={heroImage}
          alt="Ilustrasi truk pindahan Pack In dengan tumpukan reusable box"
          width="478"
          height="382"
          fetchPriority="high"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto h-auto w-full max-w-[560px] lg:max-w-[478px]"
        />
      </div>
    </section>
  )
}
