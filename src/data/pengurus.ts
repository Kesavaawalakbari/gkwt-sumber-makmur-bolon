// Struktur pengurus (sumber: bagan resmi yang diberikan pengurus). Ubah di sini bila ada pergantian.
export interface Role { role: string; names: string[] }
export interface Structure { id: string; label: string; title: string; levels: Role[][]; members?: { title: string; names: string[] } }

export const structures: Structure[] = [
  {
    id: 'gkwt',
    label: 'GKWT Sumber Makmur',
    title: 'Struktur Organisasi GKWT Sumber Makmur',
    levels: [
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
    ],
    members: {
      title: 'Anggota kelompok',
      names: ['KWT Sumber Lestari 1', 'KWT Sumber Lestari 2', 'KWT Subur Makmur', 'KWT Sumber Bestari', 'KWT Sumber Rejeki', 'KWT Sumber Mulyo', 'KWT Sumber Rejo', 'KWT Laras Asri'],
    },
  },
  {
    id: 'bank-sampah',
    label: 'Bank Sampah',
    title: 'Struktur Organisasi Bank Sampah GKWT Sumber Makmur',
    levels: [
      [{ role: 'Pelindung', names: ['Mulyanto'] }],
      [{ role: 'Ketua', names: ['Mutmainah'] }],
      [{ role: 'Sekretaris', names: ['Sri Bekti'] }, { role: 'Bendahara', names: ['Suprapti'] }],
      [
        { role: 'Pencatat', names: ['Sarwanti'] },
        { role: 'Penimbang', names: ['Sri Mulyani'] },
        { role: 'Pemilah', names: ['Paryanti', 'Mei Yuni', 'Wahtuti', 'Tika', 'Suparti'] },
      ],
    ],
  },
]
