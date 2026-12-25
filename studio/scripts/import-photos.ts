// Mengimpor 9 foto galeri lama (src/assets/photos) ke Sanity. Aman dijalankan ulang: ID dokumen tetap, jadi tidak ada duplikat.
// Jalankan dari folder studio:  npx sanity exec scripts/import-photos.ts --with-user-token
import { createReadStream } from 'node:fs'
import { resolve } from 'node:path'
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-01-01' })
const dir = resolve(process.cwd(), '../src/assets/photos')

const items = [
  { id: 'kebun-vertikal', file: 'kebun-vertikal.webp', category: 'Urban Farming', caption: 'Kebun vertikal dengan tanaman hias dan sayuran di dinding', alt: 'Kebun vertikal KWT Sumber Lestari 1 dengan tanaman hias dan sayuran dalam pot dan pipa di dinding' },
  { id: 'hidroponik', file: 'hidroponik.webp', category: 'Hidroponik', caption: 'Instalasi hidroponik selada KWT Sumber Lestari 1', alt: 'Instalasi hidroponik KWT Sumber Lestari 1 dengan selada hijau segar di bawah atap peneduh' },
  { id: 'rumah-bibit-tomat', file: 'rumah-bibit-tomat.webp', category: 'Rumah Bibit', caption: 'Tanaman tomat di Rumah Bibit', alt: 'Tanaman tomat merambat pada ajir bambu di Rumah Bibit KWT Sumber Lestari 1' },
  { id: 'rumah-bibit-bangunan', file: 'rumah-bibit-bangunan.webp', category: 'Rumah Bibit', caption: 'Bangunan Rumah Bibit dengan papan "Rumah Bibit GKWT Sumber Makmur"', alt: 'Bangunan Rumah Bibit berdinding jaring dengan papan bertuliskan Rumah Bibit GKWT Sumber Makmur' },
  { id: 'semai-selada', file: 'semai-selada.webp', category: 'Hidroponik', also: ['Kegiatan Masyarakat'], caption: 'Anggota menyemai bibit selada hidroponik', alt: 'Anggota KWT Sumber Lestari 1 menyemai bibit selada hidroponik pada baki semai di teras sekretariat' },
  { id: 'bank-sampah', file: 'bank-sampah.webp', category: 'Bank Sampah', caption: 'Area penyimpanan Bank Sampah di sekretariat', alt: 'Area penyimpanan Bank Sampah KWT Sumber Lestari 1 dengan rak botol plastik dan karung sampah terpilah' },
  { id: 'bank-sampah-mekanisme', file: 'bank-sampah-mekanisme.webp', category: 'Bank Sampah', caption: 'Papan mekanisme Bank Sampah', alt: 'Papan informasi mekanisme Bank Sampah di teras sekretariat KWT Sumber Lestari 1' },
  { id: 'kacang-panjang', file: 'kacang-panjang-pepaya.webp', category: 'Kebun Produktif', caption: 'Kebun kacang panjang dan pohon pepaya berbuah', alt: 'Kebun kacang panjang yang merambat pada ajir bambu dengan pohon pepaya berbuah di tengahnya', position: '50% 35%' },
  { id: 'anggota-sumber-lestari-1', file: 'anggota-sumber-lestari-1.webp', category: 'Kegiatan Masyarakat', caption: 'Foto bersama anggota KWT Sumber Lestari 1', alt: 'Foto bersama anggota KWT Sumber Lestari 1 mengenakan caping hijau di depan instalasi hidroponik, dengan bedeng sayuran di depannya', position: '50% 40%' },
]

// ID dengan titik dianggap dokumen privat oleh Sanity, jadi tidak boleh dipakai (sisa versi awal skrip ini).
await Promise.all(items.map((it) => client.delete(`galleryItem.import-${it.id}`)))

for (const [i, it] of items.entries()) {
  const asset = await client.assets.upload('image', createReadStream(resolve(dir, it.file)), { filename: it.file })
  await client.createOrReplace({
    _id: `import-${it.id}`,
    _type: 'galleryItem',
    image: { _type: 'image', asset: { _type: 'reference', _ref: asset._id } },
    caption: it.caption,
    category: it.category,
    ...(it.also ? { also: it.also } : {}),
    alt: it.alt,
    ...(it.position ? { position: it.position } : {}),
    order: i + 1,
  })
  console.log(`✓ ${it.caption}`)
}
