import { photos, type Photo } from './images'

export interface Program {
  slug: string
  title: string
  short: string
  icon: 'sprout' | 'leaf' | 'vine' | 'seedling' | 'recycle' | 'bean'
  extra?: { photo: Photo; caption: string }
  photo?: Photo // kosong = tampil kartu "foto menyusul"
  position?: string // object-position CSS agar komposisi foto pas
  detail: string[]
  highlights: string[]
  todo?: string // informasi yang masih perlu dilengkapi pengurus (kosong = tidak ditampilkan)
  featured?: boolean // tampil di Beranda
}

export const programs: Program[] = [
  {
    slug: 'urban-farming',
    title: 'Urban Farming',
    short: 'Memanfaatkan pekarangan dan dinding sempit menjadi ruang hijau yang produktif.',
    icon: 'sprout',
    photo: photos.kebunVertikal,
    position: '80% 50%',
    detail: [
      'Urban farming adalah cara bercocok tanam di lahan terbatas, seperti pekarangan rumah, dinding, dan teras. Di lingkungan KWT Sumber Lestari 1, pendekatan ini terlihat pada tanaman yang ditata di pot, pipa, dan rak vertikal.',
      'Kegiatan ini mendekatkan sumber sayuran segar ke rumah warga sekaligus menghijaukan lingkungan sekitar.',
    ],
    highlights: ['Hemat lahan', 'Sayuran segar dekat rumah', 'Lingkungan lebih hijau'],
    todo: 'Jenis tanaman, jumlah anggota yang terlibat, dan jadwal kegiatan.',
  },
  {
    slug: 'hidroponik',
    featured: true,
    title: 'Budidaya Sayuran Hidroponik',
    short: 'Selada hidroponik yang tumbuh bersih dalam instalasi pipa di bawah atap peneduh.',
    icon: 'leaf',
    photo: photos.hidroponik,
    position: '50% 60%',
    detail: [
      'Hidroponik menanam sayuran tanpa tanah, memakai aliran air bernutrisi pada instalasi pipa. GKWT mengembangkan budidaya selada hidroponik di instalasi bersama yang dilindungi atap peneduh.',
      'Sistem ini cocok untuk lahan sempit dan menghasilkan sayuran yang bersih dan seragam.',
      'Prosesnya dimulai dari penyemaian bibit selada pada baki semai, yang dikerjakan bersama oleh para anggota.',
    ],
    extra: { photo: photos.semaiSelada, caption: 'Anggota GKWT menyemai bibit selada hidroponik' },
    highlights: ['Tanpa tanah', 'Sayuran bersih', 'Cocok untuk lahan sempit'],
    todo: 'Jenis sayuran selain selada, masa panen, dan cara pemasaran hasil panen.',
  },
  {
    slug: 'kebun-tanaman-rambat',
    title: 'Kebun dan Tanaman Rambat',
    short: 'Tanaman rambat dan kebun vertikal yang menyejukkan sekaligus mempercantik lingkungan.',
    icon: 'vine',
    photo: photos.kebunVertikal,
    position: '12% 50%',
    detail: [
      'Tanaman rambat dan kebun vertikal memanfaatkan dinding sebagai media tanam. Selain mempercantik lingkungan, tanaman hijau membantu membuat area sekitar terasa lebih teduh.',
      'Papan di kebun vertikal GKWT bertuliskan ajakan untuk menghijaukan lingkungan menuju hidup sehat.',
    ],
    highlights: ['Dinding jadi kebun', 'Lebih teduh dan asri', 'Mudah ditiru warga'],
    todo: 'Daftar jenis tanaman rambat dan perawatan rutin.',
  },
  {
    slug: 'rumah-bibit',
    title: 'Rumah Bibit',
    short: 'Tempat menyemai bibit dan menanam tomat yang merambat rapi pada ajir bambu.',
    icon: 'seedling',
    photo: photos.rumahBibitTomat,
    position: '50% 60%',
    detail: [
      'Rumah bibit (seedling nursery) adalah tempat menyemai dan merawat bibit agar siap dipindahkan ke kebun, instalasi hidroponik, atau pot warga.',
      'Di Rumah Bibit GKWT, tanaman tomat ditanam berbaris dan dirambatkan pada ajir bambu di dalam bangunan berdinding jaring.',
    ],
    highlights: ['Penyemaian bibit', 'Kebun tomat', 'Mendukung seluruh kebun'],
    todo: 'Jenis bibit lain yang disemai, jumlah tanaman, dan apakah bibit dibagikan atau dijual.',
  },
  {
    slug: 'bank-sampah',
    featured: true,
    title: 'Bank Sampah',
    short: 'Pengelolaan sampah terpilah di sekretariat, dari botol plastik hingga karung sampah.',
    icon: 'recycle',
    photo: photos.bankSampah,
    position: '45% 50%',
    detail: [
      'Bank Sampah GKWT berada di teras sekretariat. Sampah anorganik dipilah dan disimpan, misalnya botol plastik di rak dan sampah lain di dalam karung.',
      'Di sekretariat juga terpasang papan mekanisme Bank Sampah yang menjelaskan alur pengelolaan kepada warga.',
    ],
    highlights: ['Sampah terpilah', 'Papan alur mekanisme', 'Lingkungan lebih bersih'],
    todo: 'Jadwal setor sampah, jenis sampah yang diterima, dan sistem tabungan atau nilai tukar.',
  },
  {
    slug: 'kebun-kacang-panjang',
    featured: true,
    title: 'Kebun Kacang Panjang',
    short: 'Barisan kacang panjang merambat pada ajir bambu, dengan pohon pepaya di tengah kebun.',
    icon: 'bean',
    photo: photos.kacangPanjang,
    position: '50% 35%',
    detail: [
      'Kebun kacang panjang ditanam berbaris dengan ajir bambu sebagai penopang rambatan. Di tengah kebun tumbuh pohon pepaya yang sudah berbuah.',
      'Kebun ini menunjukkan bahwa pekarangan desa dapat menghasilkan sayur dan buah untuk kebutuhan sehari-hari.',
    ],
    highlights: ['Tanaman rambat produktif', 'Pepaya berbuah', 'Pekarangan produktif'],
    todo: 'Luas kebun, jadwal tanam dan panen, serta pemanfaatan hasil.',
  },
]
