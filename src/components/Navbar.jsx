import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '../assets/img/Logo_Packin.png'
import { navLinks } from '../data/content.js'
import useActiveSection from '../hooks/useActiveSection.js'
import { scrollToSection } from '../utils/scroll.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'
import Button from './ui/Button.jsx'

const ids = navLinks.map((l) => l.id)
// Rasio redaman < 1: pill sedikit melewati target searah gerakannya, lalu kembali.
const pillSpring = { type: 'spring', stiffness: 380, damping: 27, mass: 0.9 }

export default function Navbar() {
  const [active, select] = useActiveSection(ids)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 64rem)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  const go = (event, id) => {
    if (ids.includes(id)) select(id)
    setOpen(false)
    scrollToSection(event, id)
  }

  return (
    <motion.header layoutRoot className="fixed inset-x-3 top-3 z-50 mx-auto max-w-[1236px] lg:inset-x-6 lg:top-6">
      <nav aria-label="Utama" className="glass-nav flex h-16 items-center justify-between gap-2 rounded-full pr-2 pl-2 min-[375px]:pl-3 lg:h-20 lg:px-[18px]">
        <a href="#beranda" onClick={(e) => go(e, 'beranda')} className="shrink-0 rounded-full">
          <img src={logo} alt="Pack In — ke beranda" width="124" height="62" className="h-[44px] w-[88px] min-[375px]:h-[50px] min-[375px]:w-[100px] lg:h-[62px] lg:w-[124px]" />
        </a>

        <ul className="hidden items-center lg:flex xl:gap-1">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => go(e, id)}
                aria-current={active === id ? 'location' : undefined}
                className={`relative block rounded-full px-3 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors xl:px-4 ${active === id ? 'text-brand-dark' : 'text-ink/65 hover:text-ink'}`}
              >
                {active === id && (
                  <motion.span layoutId="nav-pill" data-testid="nav-pill" transition={pillSpring} className="glass-pill absolute inset-0 rounded-full" />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <Button href={buildWhatsAppUrl()} whatsapp className="max-lg:min-h-11 max-lg:gap-2 max-lg:px-3.5 max-lg:py-2 max-lg:text-sm">
            Hubungi
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-brand-dark hover:bg-white/70 lg:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            style={{ transformOrigin: 'top right' }}
            className="mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-line bg-white/95 p-2 shadow-lift backdrop-blur-xl lg:hidden"
          >
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  aria-current={active === id ? 'location' : undefined}
                  className={`block rounded-2xl px-4 py-3.5 text-base font-semibold ${active === id ? 'bg-brand-soft text-brand-dark' : 'text-ink/70'}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
