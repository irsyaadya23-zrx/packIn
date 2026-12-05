import { Check, X } from 'lucide-react'
import { comparisonColumns, comparisonRows } from '../data/content.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

function Value({ value: [text, available], own }) {
  const Icon = available ? Check : X
  const tone = own ? 'font-bold text-brand-dark' : available ? 'font-medium' : 'font-medium text-muted/80'
  return (
    <span className={`inline-flex items-center gap-1 text-sm leading-normal ${tone}`}>
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      <span>{text}</span>
    </span>
  )
}

export default function Advantages() {
  return (
    <section id="keunggulan" className="px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        title="Bukan Sekadar Jasa Angkut Biasa"
        subtitle="Kenapa harus Pack In? Lihat perbedaan lengkap layanan terintegrasi kami dibanding opsi lain."
        className="max-w-[660px]"
      />
      <Reveal className="mx-auto mt-10 max-w-[1200px] lg:mt-12">
        {/* Tablet & desktop: tabel */}
        <div className="hidden overflow-hidden rounded-[20px] border border-line bg-white shadow-card md:block">
          <table className="w-full table-fixed border-collapse">
            <colgroup>
              <col className="w-[30%]" />
              <col className="w-[23.33%]" />
              <col className="w-[23.33%]" />
              <col />
            </colgroup>
            <thead>
              <tr className="h-[76px] border-b border-line">
                <th scope="col" className="px-4 text-left text-lg font-semibold lg:px-6">Fitur Layanan</th>
                <th scope="col" className="bg-brand-dark px-2 text-white">
                  <span className="flex flex-wrap items-center justify-center gap-2 text-lg font-bold">
                    Pack In
                    <span className="rounded-full bg-brand-lime px-3.5 py-1.5 text-xs font-bold tracking-[0.06em] text-brand-dark uppercase">Terbaik</span>
                  </span>
                </th>
                {comparisonColumns.slice(1).map((column) => (
                  <th key={column} scope="col" className="px-3 text-sm font-bold text-balance text-muted">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(([feature, values]) => (
                <tr key={feature} className="h-[68px] border-b border-line last:border-0">
                  <th scope="row" className="px-4 text-left text-sm font-semibold lg:px-6 lg:text-base">{feature}</th>
                  {values.map((value, i) => (
                    <td key={comparisonColumns[i]} className={`px-2 text-center ${i === 0 ? 'bg-brand-soft' : ''}`}>
                      <Value value={value} own={i === 0} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Ponsel: satu kartu per fitur, tanpa scroll horizontal */}
        <ul className="space-y-4 md:hidden">
          {comparisonRows.map(([feature, values]) => (
            <li key={feature} className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              <h3 className="px-4 py-3.5 text-base font-semibold">{feature}</h3>
              <dl>
                {values.map((value, i) => (
                  <div key={comparisonColumns[i]} className={`flex items-center justify-between gap-3 border-t border-line px-4 py-3 ${i === 0 ? 'bg-brand-soft' : ''}`}>
                    <dt className={`w-1/2 text-xs ${i === 0 ? 'font-bold text-brand-dark' : 'text-muted'}`}>{comparisonColumns[i]}</dt>
                    <dd className="w-1/2 text-right"><Value value={value} own={i === 0} /></dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
