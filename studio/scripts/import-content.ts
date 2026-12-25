// Mengimpor Program dan Struktur pengurus (data awal dari src/data) ke Sanity. Aman dijalankan ulang: ID dokumen tetap.
// Jalankan dari folder studio:  npx sanity exec scripts/import-content.ts --with-user-token
import { createReadStream } from 'node:fs'
import { resolve } from 'node:path'
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-01-01' })
const dir = resolve(process.cwd(), '../src/assets/photos')

const alts: Record<string, string> = {
  'kebun-vertikal.webp': 'Kebun vertikal KWT Sumber Lestari 1 dengan tanaman hias dan sayuran dalam pot dan pipa di dinding',
  'hidroponik.webp': 'Instalasi hidroponik KWT Sumber Lestari 1 dengan selada hijau segar di bawah atap peneduh',
  'bank-sampah.webp': 'Area penyimpanan Bank Sampah KWT Sumber Lestari 1 dengan rak botol plastik dan karung sampah terpilah',
  'kacang-panjang-pepaya.webp': 'Kebun kacang panjang yang merambat pada ajir bambu dengan pohon pepaya berbuah di tengahnya',
  'rumah-bibit-tomat.webp': 'Tanaman tomat merambat pada ajir bambu di Rumah Bibit KWT Sumber Lestari 1',
  'semai-selada.webp': 'Anggota KWT Sumber Lestari 1 menyemai bibit selada hidroponik pada baki semai di teras sekretariat',
}

async function image(file: string) {
  const asset = await client.assets.upload('image', createReadStream(resolve(dir, file)), { filename: file })
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id }, alt: alts[file] }
}

const programs = [
  {
    slug: 'urban-farming', title: 'Urban Farming', icon: 'sprout', featured: false,
    short: 'Memanfaatkan pekarangan dan dinding sempit menjadi ruang hijau yang produktif.',
    photo: 'kebun-vertikal.webp', position: '80% 50%',
    detail: [
      'Urban farming adalah cara bercocok tanam di lahan terbatas, seperti pekarangan rumah, dinding, dan teras. Di lingkungan KWT Sumber Lestari 1, pendekatan ini terlihat pada tanaman yang ditata di pot, pipa, dan rak vertikal.',
      'Kegiatan ini mendekatkan sumber sayuran segar ke rumah warga sekaligus menghijaukan lingkungan sekitar.',
    ],
    highlights: ['Hemat lahan', 'Sayuran segar dekat rumah', 'Lingkungan lebih hijau'],
    todo: 'Jenis tanaman, jumlah anggota yang terlibat, dan jadwal kegiatan.',
  },
  {
    slug: 'hidroponik', title: 'Budidaya Sayuran Hidroponik', icon: 'leaf', featured: true,
    short: 'Selada hidroponik yang tumbuh bersih dalam instalasi pipa di bawah atap peneduh.',
    photo: 'hidroponik.webp', position: '50% 60%',
    detail: [
      'Hidroponik menanam sayuran tanpa tanah, memakai aliran air bernutrisi pada instalasi pipa. GKWT mengembangkan budidaya selada hidroponik di instalasi bersama yang dilindungi atap peneduh.',
      'Sistem ini cocok untuk lahan sempit dan menghasilkan sayuran yang bersih dan seragam.',
      'Prosesnya dimulai dari penyemaian bibit selada pada baki semai, yang dikerjakan bersama oleh para anggota.',
    ],
    extraPhoto: 'semai-selada.webp', extraCaption: 'Anggota GKWT menyemai bibit selada hidroponik',
    highlights: ['Tanpa tanah', 'Sayuran bersih', 'Cocok untuk lahan sempit'],
    todo: 'Jenis sayuran selain selada, masa panen, dan cara pemasaran hasil panen.',
  },
  {
    slug: 'kebun-tanaman-rambat', title: 'Kebun dan Tanaman Rambat', icon: 'vine', featured: false,
    short: 'Tanaman rambat dan kebun vertikal yang menyejukkan sekaligus mempercantik lingkungan.',
    photo: 'kebun-vertikal.webp', position: '12% 50%',
    detail: [
      'Tanaman rambat dan kebun vertikal memanfaatkan dinding sebagai media tanam. Selain mempercantik lingkungan, tanaman hijau membantu membuat area sekitar terasa lebih teduh.',
      'Papan di kebun vertikal GKWT bertuliskan ajakan untuk menghijaukan lingkungan menuju hidup sehat.',
    ],
    highlights: ['Dinding jadi kebun', 'Lebih teduh dan asri', 'Mudah ditiru warga'],
    todo: 'Daftar jenis tanaman rambat dan perawatan rutin.',
  },
  {
    slug: 'rumah-bibit', title: 'Rumah Bibit', icon: 'seedling', featured: false,
    short: 'Tempat menyemai bibit dan menanam tomat yang merambat rapi pada ajir bambu.',
    photo: 'rumah-bibit-tomat.webp', position: '50% 60%',
    detail: [
      'Rumah bibit (seedling nursery) adalah tempat menyemai dan merawat bibit agar siap dipindahkan ke kebun, instalasi hidroponik, atau pot warga.',
      'Di Rumah Bibit GKWT, tanaman tomat ditanam berbaris dan dirambatkan pada ajir bambu di dalam bangunan berdinding jaring.',
    ],
    highlights: ['Penyemaian bibit', 'Kebun tomat', 'Mendukung seluruh kebun'],
    todo: 'Jenis bibit lain yang disemai, jumlah tanaman, dan apakah bibit dibagikan atau dijual.',
  },
  {
    slug: 'bank-sampah', title: 'Bank Sampah', icon: 'recycle', featured: true,
    short: 'Pengelolaan sampah terpilah di sekretariat, dari botol plastik hingga karung sampah.',
    photo: 'bank-sampah.webp', position: '45% 50%',
    detail: [
      'Bank Sampah GKWT berada di teras sekretariat. Sampah anorganik dipilah dan disimpan, misalnya botol plastik di rak dan sampah lain di dalam karung.',
      'Di sekretariat juga terpasang papan mekanisme Bank Sampah yang menjelaskan alur pengelolaan kepada warga.',
    ],
    highlights: ['Sampah terpilah', 'Papan alur mekanisme', 'Lingkungan lebih bersih'],
    todo: 'Jadwal setor sampah, jenis sampah yang diterima, dan sistem tabungan atau nilai tukar.',
  },
  {
    slug: 'kebun-kacang-panjang', title: 'Kebun Kacang Panjang', icon: 'bean', featured: true,
    short: 'Barisan kacang panjang merambat pada ajir bambu, dengan pohon pepaya di tengah kebun.',
    photo: 'kacang-panjang-pepaya.webp', position: '50% 35%',
    detail: [
      'Kebun kacang panjang ditanam berbaris dengan ajir bambu sebagai penopang rambatan. Di tengah kebun tumbuh pohon pepaya yang sudah berbuah.',
      'Kebun ini menunjukkan bahwa pekarangan desa dapat menghasilkan sayur dan buah untuk kebutuhan sehari-hari.',
    ],
    highlights: ['Tanaman rambat produktif', 'Pepaya berbuah', 'Pekarangan produktif'],
    todo: 'Luas kebun, jadwal tanam dan panen, serta pemanfaatan hasil.',
  },
]

type Role = { role: string; names: string[] }
const levels = (rows: Role[][]) => rows.map((roles, i) => ({ _type: 'level', _key: `l${i}`, roles: roles.map((r, j) => ({ _type: 'role', _key: `l${i}r${j}`, ...r })) }))

const structures = [
  {
    id: 'gkwt', label: 'GKWT Sumber Makmur', title: 'Struktur Organisasi GKWT Sumber Makmur',
    levels: levels([
      [{ role: 'Pelindung', names: ['Mulyanto'] }, { role: 'Pembina', names: ['BPP Colomadu'] }],
      [{ role: 'Ketua', names: ['Mutmainah'] }],
      [{ role: 'Sekretaris', names: ['Nur Aini'] }, { role: 'Bendahara', names: ['Ike Leistiana Sari'] }],
      [
        { role: 'Sie. Produksi', names: ['Tri Mulyani'] },
        { role: 'Sie. Pemasaran', names: ['Mei Yuni'] },
        { role: 'Sie. Pengembangan Usaha dan Teknologi', names: ['Aninatus S. Sartini'] },
        { role: 'Sie. Humas', names: ['Tien Widiyati'] },
        { role: 'Sie. Sewa Inventaris', names: ['Sri Bekti'] },
      ],
    ]),
    membersTitle: 'Anggota kelompok',
    members: ['KWT Sumber Lestari 1', 'KWT Sumber Lestari 2', 'KWT Subur Makmur', 'KWT Sumber Bestari', 'KWT Sumber Rejeki', 'KWT Sumber Mulyo', 'KWT Sumber Rejo', 'KWT Laras Asri'],
  },
  {
    id: 'bank-sampah', label: 'Bank Sampah', title: 'Struktur Organisasi Bank Sampah GKWT Sumber Makmur',
    levels: levels([
      [{ role: 'Pelindung', names: ['Mulyanto'] }],
      [{ role: 'Ketua', names: ['Mutmainah'] }],
      [{ role: 'Sekretaris', names: ['Sri Bekti'] }, { role: 'Bendahara', names: ['Suprapti'] }],
      [
        { role: 'Pencatat', names: ['Sarwanti'] },
        { role: 'Penimbang', names: ['Sri Mulyani'] },
        { role: 'Pemilah', names: ['Paryanti', 'Mei Yuni', 'Wahtuti', 'Tika', 'Suparti'] },
      ],
    ]),
  },
]

for (const [i, s] of structures.entries()) {
  const { id, ...rest } = s
  await client.createOrReplace({ _id: `structure-${id}`, _type: 'structure', ...rest, order: i + 1 } as never)
  console.log(`✓ Struktur: ${s.label}`)
}

for (const [i, p] of programs.entries()) {
  const { slug, photo, extraPhoto, ...rest } = p as (typeof programs)[number] & { extraPhoto?: string }
  await client.createOrReplace({
    _id: `program-${slug}`,
    _type: 'program',
    ...rest,
    slug: { _type: 'slug', current: slug },
    photo: { ...(await image(photo)) },
    ...(extraPhoto ? { extraPhoto: await image(extraPhoto) } : {}),
    order: i + 1,
  } as never)
  console.log(`✓ Program: ${p.title}`)
}
