import { siteConfig } from '../config/siteConfig.js'
import { formatRupiah } from './currency.js'
import { distanceLabel } from './estimate.js'

export function buildWhatsAppUrl(message = '', number = siteConfig.whatsappNumber) {
  const base = `https://wa.me/${number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const packageMessage = (name) =>
  `Halo Pack'in! Saya tertarik untuk memesan Paket ${name}. Boleh minta informasi lebih lanjut mengenai layanan dan proses pemesanannya?`

export const generalMessage =
  "Halo Pack'in! Saya ingin berkonsultasi mengenai jadwal dan kebutuhan pindahan saya."

export function estimateMessage(estimate, details) {
  return [
    "Halo Pack'in! Saya ingin konsultasi estimasi pindahan berikut:",
    '',
    `• Paket: ${estimate.packageName}`,
    `• Asal: ${details.origin.trim()}`,
    `• Tujuan: ${details.destination.trim()}`,
    `• Tipe properti: ${details.propertyType}`,
    `• Jumlah ruangan: ${details.rooms}`,
    `• Perkiraan jarak: ${distanceLabel(estimate.distanceKm)}`,
    '',
    'Rincian biaya:',
    ...estimate.lines.map((l) => `- ${l.label}: ${formatRupiah(l.amount)}`),
    '',
    `Total estimasi: ${formatRupiah(estimate.total)}`,
    '',
    'Mohon konfirmasi tarif finalnya. Terima kasih!',
  ].join('\n')
}
