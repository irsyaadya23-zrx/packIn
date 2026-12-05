import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { packages } from '../data/packages.js'
import { pricing } from '../data/pricing.js'
import { formatRupiah } from '../utils/currency.js'
import { calculateEstimate, distanceLabel } from '../utils/estimate.js'
import { buildWhatsAppUrl, estimateMessage } from '../utils/whatsapp.js'
import Button from './ui/Button.jsx'
import Field from './ui/Field.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

const required = {
  origin: 'Isi lokasi asal.',
  destination: 'Isi lokasi tujuan.',
  propertyType: 'Pilih tipe properti.',
  rooms: 'Pilih jumlah ruangan.',
}
const emptyDetails = { origin: '', destination: '', propertyType: '', rooms: '' }
const legend = 'mb-3.5 text-lg leading-[1.4] font-semibold'
const focusRing = 'has-focus-visible:outline-3 has-focus-visible:outline-brand-lime'

export default function PriceSimulator() {
  const [packageId, setPackageId] = useState(pricing.defaults.packageId)
  const [distanceKm, setDistanceKm] = useState(pricing.distance.default)
  const [addOnIds, setAddOnIds] = useState(pricing.defaults.addOnIds)
  const [details, setDetails] = useState(emptyDetails)
  const [submitted, setSubmitted] = useState(false)

  const estimate = calculateEstimate({ packageId, distanceKm, addOnIds })
  const errors = Object.fromEntries(
    Object.entries(required).filter(([key]) => !details[key].trim()),
  )
  const { min, max } = pricing.distance

  const toggleAddOn = (id) =>
    setAddOnIds((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]))

  const field = (name) => ({
    name,
    value: details[name],
    error: submitted ? errors[name] : undefined,
    required: true,
    onChange: (e) => setDetails((d) => ({ ...d, [name]: e.target.value })),
  })

  const send = (event) => {
    event.preventDefault()
    setSubmitted(true)
    const firstInvalid = Object.keys(errors)[0]
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus()
      return
    }
    window.open(buildWhatsAppUrl(estimateMessage(estimate, details)), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="simulasi-harga" className="bg-white px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        title="Simulasi Estimasi Biaya Pindahan"
        subtitle="Atur paket dasar, jarak tempuh, dan add-on sesuai kebutuhanmu untuk melihat rincian estimasi instan."
      />
      <Reveal className="mx-auto mt-10 max-w-[1200px] lg:mt-12">
        <form noValidate onSubmit={send} className="grid items-start gap-8 rounded-3xl border border-line bg-white p-4 shadow-card sm:p-8 lg:grid-cols-[634fr_422fr] xl:gap-12 xl:p-12">
          <div className="min-w-0 space-y-8">
            <fieldset className="min-w-0">
              <legend className={legend}>1. Pilih Paket Dasar</legend>
              <div className="grid gap-3.5 sm:grid-cols-3">
                {packages.map((pkg) => {
                  const checked = pkg.id === packageId
                  return (
                    <label key={pkg.id} className={`flex cursor-pointer items-center gap-3 rounded-[14px] border-2 px-[18px] py-4 transition-colors lg:px-3 xl:px-[18px] ${focusRing} ${checked ? 'border-brand-dark bg-brand-soft text-brand-dark' : 'border-line bg-bg-main hover:border-brand-dark/40'}`}>
                      <input type="radio" name="package" value={pkg.id} checked={checked} onChange={() => setPackageId(pkg.id)} className="size-5 shrink-0 accent-brand-dark" />
                      <span className="text-sm leading-normal">
                        <span className="block font-bold">{pkg.title}</span>
                        <span className={`block font-medium ${checked ? '' : 'text-muted'}`}>{pkg.short}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div>
              <div className="mb-3.5 flex items-center justify-between gap-3">
                <label htmlFor="distance" className="text-lg leading-[1.4] font-semibold">2. Perkiraan Jarak Tempuh</label>
                <output htmlFor="distance" className="shrink-0 rounded-full bg-brand-dark px-3.5 py-1.5 text-xs font-bold tracking-[0.06em] text-white uppercase">
                  {distanceLabel(estimate.distanceKm)}
                </output>
              </div>
              <input
                id="distance"
                type="range"
                min={min}
                max={max}
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                aria-valuetext={distanceLabel(estimate.distanceKm)}
                className="range block w-full"
                style={{ '--fill': `${((distanceKm - min) / (max - min)) * 100}%` }}
              />
              <div className="mt-4 flex justify-between gap-2 text-center text-sm leading-normal font-medium text-muted">
                <span className="shrink-0">{min} km</span>
                <span className="font-semibold text-brand-dark">Tarif jarak: {formatRupiah(pricing.ratePerKm)} / km</span>
                <span className="shrink-0">{max}+ km</span>
              </div>
            </div>

            <fieldset className="min-w-0">
              <legend className={legend}>3. Layanan Tambahan (Add-On)</legend>
              <div className="space-y-3">
                {pricing.addOns.map((addOn) => {
                  const checked = addOnIds.includes(addOn.id)
                  return (
                    <label key={addOn.id} className={`relative flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-xl border-[1.5px] px-3.5 py-3.5 text-sm leading-normal transition-colors max-[374px]:flex-col max-[374px]:items-start max-[374px]:gap-1 sm:px-[18px] ${focusRing} ${checked ? 'border-brand-dark bg-brand-soft' : 'border-line bg-white hover:border-brand-dark/40'}`}>
                      <span className="flex min-w-0 items-center gap-3">
                        <input type="checkbox" checked={checked} onChange={() => toggleAddOn(addOn.id)} className="sr-only" />
                        <span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center rounded-md border-[1.5px] ${checked ? 'border-brand-dark bg-brand-lime' : 'border-line bg-white'}`}>
                          {checked && <Check className="size-3.5 text-brand-dark" strokeWidth={3} />}
                        </span>
                        <span className={checked ? 'font-bold' : 'font-medium'}>{addOn.label}</span>
                      </span>
                      <span className={`shrink-0 font-bold max-[374px]:pl-8 ${checked ? 'text-brand-dark' : 'text-muted'}`}>+{formatRupiah(addOn.price)}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <fieldset className="min-w-0">
              <legend className="mb-1 text-lg leading-[1.4] font-semibold">4. Detail Pindahan</legend>
              <p className="mb-3.5 text-sm text-muted">Dikirim bersama rincian ke WhatsApp. Tidak mengubah angka estimasi.</p>
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Field label="Lokasi asal" placeholder="Contoh: Depok" autoComplete="off" {...field('origin')} />
                <Field label="Lokasi tujuan" placeholder="Contoh: Bogor" autoComplete="off" {...field('destination')} />
                <Field label="Tipe properti" placeholder="Pilih tipe" options={pricing.propertyTypes} {...field('propertyType')} />
                <Field label="Jumlah ruangan" placeholder="Pilih jumlah" options={pricing.roomOptions} {...field('rooms')} />
              </div>
            </fieldset>
          </div>

          <div className="min-w-0 rounded-[20px] bg-brand-dark p-5 text-white sm:p-8 lg:p-6 xl:p-8">
            <h3 className="text-2xl leading-[1.3] font-semibold">Ringkasan Estimasi</h3>
            <dl className="mt-5 space-y-3.5 leading-[1.55]">
              {estimate.lines.map((line) => (
                <div key={line.id} className="flex flex-wrap items-center justify-between gap-x-3">
                  <dt className="text-brand-soft">{line.label}</dt>
                  <dd className="ml-auto font-semibold">{formatRupiah(line.amount)}</dd>
                </div>
              ))}
            </dl>
            <div aria-live="polite" className="mt-5 flex flex-wrap items-center justify-between gap-x-3 border-t border-white/20 pt-5">
              <span className="text-lg font-semibold">Total Estimasi</span>
              <motion.span key={estimate.total} data-testid="total" initial={{ opacity: 0.35, y: 6 }} animate={{ opacity: 1, y: 0 }} className="ml-auto text-[28px] leading-[1.2] font-bold text-brand-lime xl:text-[32px]">
                {formatRupiah(estimate.total)}
              </motion.span>
            </div>
            <p className="mt-5 text-sm leading-normal font-medium text-brand-soft/85">
              *Estimasi awal. Tarif final dikonfirmasi admin via WhatsApp sesuai detail barang &amp; lokasi.
            </p>
            <Button type="submit" variant="lime" whatsapp className="mt-5 w-full !px-4">
              Kirim Rincian Ini ke WhatsApp
            </Button>
            {submitted && Object.keys(errors).length > 0 && (
              <p role="alert" className="mt-3 text-sm text-brand-soft">Lengkapi detail pindahan (bagian 4) terlebih dahulu.</p>
            )}
          </div>
        </form>
      </Reveal>
    </section>
  )
}
