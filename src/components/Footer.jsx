import logoDark from '../assets/img/Logo_PackIn_Dark.png'
import { siteConfig } from '../config/siteConfig.js'
import { scrollToSection } from '../utils/scroll.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'
import Reveal from './ui/Reveal.jsx'

const link = 'inline-block py-1.5 text-sm leading-normal font-medium text-brand-soft/85'
const hover = 'transition-colors hover:text-brand-lime'
const heading = 'mb-2 text-lg leading-[1.4] font-semibold text-white'
const external = { target: '_blank', rel: 'noopener noreferrer' }

const formatPhone = (n) => n.replace(/^62(\d{3})(\d{4})(\d+)$/, '+62 $1-$2-$3')

export default function Footer() {
  const { whatsappNumber, instagram, tiktok, termsUrl, tagline } = siteConfig
  const section = (id) => ({ href: `#${id}`, onClick: (e) => scrollToSection(e, id) })

  return (
    <footer className="bg-brand-hover px-5 pt-16 pb-28 sm:px-8 lg:pt-[72px] lg:pb-[104px]">
      <Reveal y={16} className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 md:grid-cols-2 lg:flex lg:justify-between">
          <div className="max-w-[400px] md:col-span-2">
            <img src={logoDark} alt="Pack In" width="150" height="40" loading="lazy" className="h-10 w-auto" />
            <p className="mt-3.5 text-sm font-bold text-brand-lime">{tagline}</p>
            <p className="mt-3.5 text-sm leading-normal font-medium text-brand-soft/85">
              Layanan pindahan terintegrasi dan ramah lingkungan di Indonesia. Packing rapi dengan reusable box, pindah aman, tanpa sampah kardus.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className={heading}>Navigasi</p>
            <ul>
              <li><a {...section('paket-layanan')} className={`${link} ${hover}`}>Layanan</a></li>
              <li><a {...section('simulasi-harga')} className={`${link} ${hover}`}>Simulasi Harga</a></li>
              <li><a href={buildWhatsAppUrl()} {...external} className={`${link} ${hover}`}>Kemitraan B2B / Kos &amp; Apartemen</a></li>
              <li>
                {termsUrl
                  ? <a href={termsUrl} {...external} className={`${link} ${hover}`}>Syarat &amp; Ketentuan</a>
                  : <span className={link}>Syarat &amp; Ketentuan (segera hadir)</span>}
              </li>
            </ul>
          </nav>

          <div>
            <p className={heading}>Hubungi Kami</p>
            <ul>
              <li>
                <a href={buildWhatsAppUrl()} {...external} className={`${link} ${hover}`}>
                  WhatsApp Business{whatsappNumber && ` (${formatPhone(whatsappNumber)})`}
                </a>
              </li>
              <li><a href={instagram.url} {...external} className={`${link} ${hover}`}>Instagram ({instagram.handle})</a></li>
              <li><a href={tiktok.url} {...external} className={`${link} ${hover}`}>TikTok ({tiktok.handle})</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/15 pt-12 text-sm font-medium md:flex-row">
          <p className="text-brand-soft/70">© 2026 Pack In Indonesia. All rights reserved.</p>
          <p className="text-brand-lime">Eco-Friendly Moving Service Indonesia</p>
        </div>
      </Reveal>
    </footer>
  )
}
