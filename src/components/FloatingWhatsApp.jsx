import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'

// Di ponsel hanya ikon, agar tidak menutupi konten.
export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Butuh Bantuan? Chat WA"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-[52px] items-center justify-center gap-2.5 rounded-full border-2 border-brand-lime bg-brand-dark text-sm font-bold whitespace-nowrap text-white shadow-float sm:right-8 sm:bottom-7 sm:size-auto sm:min-h-12 sm:py-3 sm:pr-[22px] sm:pl-5"
    >
      <span aria-hidden="true" className="absolute top-0.5 right-0.5 size-2.5 sm:relative sm:top-auto sm:right-auto">
        <span className="absolute inset-0 animate-ping rounded-full bg-brand-lime" />
        <span className="absolute inset-0 rounded-full bg-brand-lime" />
      </span>
      <FaWhatsapp aria-hidden="true" className="size-5" />
      <span className="max-sm:hidden">Butuh Bantuan? Chat WA</span>
    </motion.a>
  )
}
