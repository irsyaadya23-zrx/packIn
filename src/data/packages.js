import { pricing } from './pricing.js'

const PACKING = 'Packing & Sewa Box Reusable'
const LABEL = 'Pelabelan & Perlindungan Barang'
const FLEET = 'Armada Transportasi Pindahan'
const UNPACK = 'Unpacking & Penataan Barang'
const CLEAN = 'Cleaning Service Area'

export const packages = [
  {
    id: 'lite', name: 'LITE', title: 'Lite', short: 'Rp350rb',
    description: 'Cocok untuk pindahan kamar kos atau apartemen studio.',
    features: [PACKING, LABEL, CLEAN], emphasis: null,
    cta: 'Pilih Paket Lite via WA', featured: false,
  },
  {
    id: 'move', name: 'MOVE', title: 'Move', short: 'Rp650rb',
    description: 'Solusi praktis lengkap dengan armada transportasi.',
    features: [PACKING, LABEL, FLEET, CLEAN], emphasis: FLEET,
    cta: 'Pesan Paket Move via WA', featured: true,
  },
  {
    id: 'complete', name: 'COMPLETE', title: 'Complete', short: 'Rp1jt',
    description: 'Layanan VIP terima jadi sampai ruangan tertata rapi.',
    features: [PACKING, LABEL, FLEET, UNPACK, CLEAN], emphasis: UNPACK,
    cta: 'Pilih Paket Complete via WA', featured: false,
  },
].map((p) => ({ ...p, price: pricing.basePrices[p.id] }))
