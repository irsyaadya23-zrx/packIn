import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatRupiah } from '../src/utils/currency.js'
import { calculateEstimate } from '../src/utils/estimate.js'
import { buildWhatsAppUrl, estimateMessage, packageMessage } from '../src/utils/whatsapp.js'

const plain = (s) => s.replaceAll(String.fromCharCode(160), ' ')

test('formats rupiah the Indonesian way', () => {
  assert.equal(plain(formatRupiah(1000000)), 'Rp 1.000.000')
})

test('reproduces the Figma example: Move, 10 km, 5 boxes = 800.000', () => {
  const e = calculateEstimate({ packageId: 'move', distanceKm: 10, addOnIds: ['boxes'] })
  assert.equal(e.total, 800000)
  assert.deepEqual(e.lines.map((l) => l.amount), [650000, 100000, 50000])
})

test('sums all add-ons and clamps distance to the slider range', () => {
  const all = ['boxes', 'manpower', 'protection']
  assert.equal(calculateEstimate({ packageId: 'lite', distanceKm: 0, addOnIds: all }).total, 535000)
  assert.equal(calculateEstimate({ packageId: 'lite', distanceKm: 99, addOnIds: [] }).distanceKm, 30)
  assert.equal(calculateEstimate({ packageId: 'lite', distanceKm: -5, addOnIds: [] }).distanceKm, 0)
})

test('builds click-to-chat URLs with and without a message', () => {
  assert.equal(buildWhatsAppUrl('', '628111'), 'https://wa.me/628111')
  assert.equal(buildWhatsAppUrl('a & b', '628111'), 'https://wa.me/628111?text=a%20%26%20b')
})

test('uses the exact package template', () => {
  assert.equal(
    packageMessage('LITE'),
    "Halo Pack'in! Saya tertarik untuk memesan Paket LITE. Boleh minta informasi lebih lanjut mengenai layanan dan proses pemesanannya?",
  )
})

test('estimate message carries the customer details', () => {
  const estimate = calculateEstimate({ packageId: 'move', distanceKm: 30, addOnIds: ['boxes'] })
  const msg = plain(
    estimateMessage(estimate, { origin: ' Depok ', destination: 'Bogor', propertyType: 'Apartemen', rooms: '2' }),
  )
  for (const part of ['Paket: MOVE', 'Asal: Depok', 'Tujuan: Bogor', 'Tipe properti: Apartemen',
    'Jumlah ruangan: 2', '30+ km', '5 Reusable Box', 'Total estimasi: Rp 1.000.000']) {
    assert.ok(msg.includes(part), part)
  }
})
