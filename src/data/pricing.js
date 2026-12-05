// Aturan harga diambil dari frame Figma "02 - Desktop Landing Page" (Simulasi Estimasi).
export const pricing = {
  basePrices: { lite: 350000, move: 650000, complete: 1000000 },
  ratePerKm: 10000,
  distance: { min: 0, max: 30, default: 10 },
  addOns: [
    { id: 'boxes', label: 'Tambahan 5 Reusable Box', summary: '5 Reusable Box', price: 50000 },
    { id: 'manpower', label: 'Tenaga Angkut Ekstra', summary: 'Tenaga Angkut Ekstra', price: 100000 },
    { id: 'protection', label: 'Extra Bubble Wrap & Proteksi Pecah Belah', summary: 'Proteksi Ekstra', price: 35000 },
  ],
  defaults: { packageId: 'move', addOnIds: ['boxes'] },
  // Pilihan di bawah hanya melengkapi pesan WhatsApp, TIDAK memengaruhi harga.
  propertyTypes: ['Kamar Kos', 'Apartemen', 'Rumah', 'Kantor / Ruko'],
  roomOptions: ['1', '2', '3', '4', '5 atau lebih'],
}
