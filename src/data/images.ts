// Semua foto asli GKWT didaftarkan di sini. Tambah foto baru: taruh file di src/assets/photos
// lalu daftarkan di sini (lihat README.md).
import kebunVertikal from '../assets/photos/kebun-vertikal.webp'
import hidroponik from '../assets/photos/hidroponik.webp'
import bankSampah from '../assets/photos/bank-sampah.webp'
import bankSampahMekanisme from '../assets/photos/bank-sampah-mekanisme.webp'
import kacangPanjang from '../assets/photos/kacang-panjang-pepaya.webp'
import rumahBibitTomat from '../assets/photos/rumah-bibit-tomat.webp'
import rumahBibitBangunan from '../assets/photos/rumah-bibit-bangunan.webp'
import semaiSelada from '../assets/photos/semai-selada.webp'
import anggotaSumberLestari1 from '../assets/photos/anggota-sumber-lestari-1.webp'

export interface Photo {
  src: string
  width: number
  height: number
  alt: string
}

export const photos = {
  kebunVertikal: {
    src: kebunVertikal, width: 1600, height: 900,
    alt: 'Kebun vertikal KWT Sumber Lestari 1 dengan tanaman hias dan sayuran dalam pot dan pipa di dinding',
  },
  hidroponik: {
    src: hidroponik, width: 1448, height: 1086,
    alt: 'Instalasi hidroponik KWT Sumber Lestari 1 dengan selada hijau segar di bawah atap peneduh',
  },
  bankSampah: {
    src: bankSampah, width: 1600, height: 900,
    alt: 'Area penyimpanan Bank Sampah KWT Sumber Lestari 1 dengan rak botol plastik dan karung sampah terpilah',
  },
  bankSampahMekanisme: {
    src: bankSampahMekanisme, width: 1600, height: 900,
    alt: 'Papan informasi mekanisme Bank Sampah di teras sekretariat KWT Sumber Lestari 1',
  },
  kacangPanjang: {
    src: kacangPanjang, width: 941, height: 1672,
    alt: 'Kebun kacang panjang yang merambat pada ajir bambu dengan pohon pepaya berbuah di tengahnya',
  },
  rumahBibitTomat: {
    src: rumahBibitTomat, width: 1448, height: 1086,
    alt: 'Tanaman tomat merambat pada ajir bambu di Rumah Bibit KWT Sumber Lestari 1',
  },
  rumahBibitBangunan: {
    src: rumahBibitBangunan, width: 1448, height: 1086,
    alt: 'Bangunan Rumah Bibit berdinding jaring dengan papan bertuliskan Rumah Bibit GKWT Sumber Makmur',
  },
  semaiSelada: {
    src: semaiSelada, width: 1448, height: 1086,
    alt: 'Anggota KWT Sumber Lestari 1 menyemai bibit selada hidroponik pada baki semai di teras sekretariat',
  },
  anggotaSumberLestari1: {
    src: anggotaSumberLestari1, width: 1600, height: 1200,
    alt: 'Foto bersama anggota KWT Sumber Lestari 1 mengenakan caping hijau di depan instalasi hidroponik, dengan bedeng sayuran di depannya',
  },
} satisfies Record<string, Photo>
