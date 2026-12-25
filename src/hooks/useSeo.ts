import { useEffect } from 'react'

export function useSeo(title: string, description: string) {
  useEffect(() => {
    document.title = title === 'Beranda' ? 'GKWT Sumber Makmur | Gabungan Kelompok Wanita Tani, Colomadu, Karanganyar' : `${title} | GKWT Sumber Makmur`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
