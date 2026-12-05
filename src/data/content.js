import packing from '../assets/img/packing.png'
import transportasi from '../assets/img/transportasi.png'
import bongkar from '../assets/img/bongkar.png'
import cleaning from '../assets/img/cleaning.png'

export const navLinks = [
  { id: 'cara-kerja', label: 'Cara Kerja' },
  { id: 'paket-layanan', label: 'Paket Layanan' },
  { id: 'simulasi-harga', label: 'Simulasi Harga' },
  { id: 'keunggulan', label: 'Keunggulan' },
  { id: 'faq', label: 'FAQ' },
]

export const steps = [
  { icon: packing, title: 'Packing & Pelabelan', text: 'Pengemasan dengan reusable box rapih dan aman, bubble wrap, dan label kategori barang.' },
  { icon: transportasi, title: 'Transportasi Aman', text: 'Koordinasi armada pengiriman sesuai kapasitas dan jarak tempuh menuju lokasi baru.' },
  { icon: bongkar, title: 'Bongkar & Penataan', text: 'Tim kami membongkar kembali box dan menata barang sesuai posisi yang kamu inginkan.' },
  { icon: cleaning, title: 'Cleaning Service', text: 'Pembersihan area pindahan agar ruangan lama maupun baru bersih bebas debu dan sampah.' },
]

export const comparisonColumns = ['Pack In', 'Jasa Pindahan Konvensional', 'Aplikasi Angkut Barang (GoBox / Lalamove)']

// [fitur, [teks, tersedia?] x 3 kolom]
export const comparisonRows = [
  ['Packing & Pelabelan Barang', [['Termasuk', true], ['Termasuk', true], ['Tidak Ada', false]]],
  ['Unpacking & Penataan Ulang', [['Termasuk (Complete)', true], ['Terbatas', true], ['Tidak Ada', false]]],
  ['Reusable Box (Ramah Lingkungan)', [['Gratis Sewa Box', true], ['Kardus Sekali Pakai', false], ['Tidak Disediakan', false]]],
  ['Layanan Penjemputan Kembali Box', [['Dijemput Tim Pack In', true], ['Tidak Ada', false], ['Tidak Ada', false]]],
  ['Cleaning Service Pasca Pindahan', [['Termasuk Semua Paket', true], ['Biaya Tambahan', false], ['Tidak Ada', false]]],
]

const ASK_ADMIN = 'Silakan tanyakan langsung ke admin kami via WhatsApp untuk informasi terbaru.'

export const faqs = [
  {
    q: 'Bagaimana sistem pengembalian reusable box?',
    a: 'Setelah proses unpacking selesai atau maksimal H+3 setelah pindahan, tim Pack In akan menjemput kembali box reusable tanpa biaya tambahan.',
  },
  // TODO(owner): dua jawaban berikut belum ada di Figma.
  { q: 'Apakah tersedia layanan pindahan untuk anak kos dalam jarak dekat?', a: ASK_ADMIN },
  { q: 'Bagaimana jaminan keamanan untuk barang pecah belah & elektronik?', a: ASK_ADMIN },
  {
    q: 'Apakah harga di simulasi sudah mengikat?',
    a: 'Belum. Hasil simulasi adalah estimasi awal. Tarif final dikonfirmasi admin via WhatsApp sesuai detail barang & lokasi.',
  },
]
