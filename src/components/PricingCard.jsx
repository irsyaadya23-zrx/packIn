import { Check } from 'lucide-react'
import { formatRupiah } from '../utils/currency.js'
import { buildWhatsAppUrl, packageMessage } from '../utils/whatsapp.js'
import Button from './ui/Button.jsx'

export default function PricingCard({ pkg }) {
  return (
    <article
      className={`flex h-full flex-col rounded-[20px] bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:p-8 lg:p-6 xl:p-8 ${pkg.featured ? 'border-2 border-brand-dark shadow-card' : 'border border-line hover:border-brand-dark/50'}`}
    >
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
        <h3 className="text-2xl leading-[1.3] font-bold">{pkg.name}</h3>
        {pkg.featured && (
          <span className="rounded-full bg-brand-lime px-3.5 py-1.5 text-xs leading-[1.2] font-bold tracking-[0.06em] text-brand-dark uppercase">
            Paling Populer
          </span>
        )}
      </div>
      <p className="mt-3 text-sm leading-normal font-medium text-muted">{pkg.description}</p>
      <p className="mt-3 text-[26px] leading-[1.2] font-bold tracking-[-0.015em] text-brand-dark min-[375px]:text-[30px] md:text-[26px] lg:text-[26px] xl:text-[31px]">
        Mulai {formatRupiah(pkg.price)}
      </p>
      <ul className="mt-6 mb-8 space-y-3.5 border-t border-line pt-6">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-base leading-[1.55]">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-dark">
              <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
            </span>
            <span className={feature === pkg.emphasis ? 'font-bold' : ''}>{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        href={buildWhatsAppUrl(packageMessage(pkg.name))}
        variant={pkg.featured ? 'dark' : 'outline'}
        whatsapp={pkg.featured}
        className="mt-auto w-full !px-4 lg:max-xl:!px-2 lg:max-xl:text-sm"
      >
        {pkg.cta}
      </Button>
    </article>
  )
}
