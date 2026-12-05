import { pricing } from '../data/pricing.js'

export const distanceLabel = (km) => `${km}${km >= pricing.distance.max ? '+' : ''} km`

export function calculateEstimate({ packageId, distanceKm, addOnIds }) {
  const { min, max } = pricing.distance
  const km = Math.min(max, Math.max(min, Number(distanceKm) || 0))
  const packageName = packageId.toUpperCase()
  const addOns = pricing.addOns.filter((a) => addOnIds.includes(a.id))
  const lines = [
    { id: 'package', label: `Paket ${packageName}`, amount: pricing.basePrices[packageId] },
    { id: 'distance', label: `Biaya Jarak (${distanceLabel(km)})`, amount: km * pricing.ratePerKm },
    ...addOns.map((a) => ({ id: a.id, label: `Add-On (${a.summary})`, amount: a.price })),
  ]
  return {
    packageName,
    distanceKm: km,
    lines,
    total: lines.reduce((sum, line) => sum + line.amount, 0),
  }
}
