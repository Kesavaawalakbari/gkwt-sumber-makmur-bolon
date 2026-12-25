import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createClient } from '@sanity/client'
import { site as localSite } from '../data/site'
import { news as localNews, type NewsItem } from '../data/news'
import { gallery as localGallery, type GalleryItem } from '../data/gallery'
import type { Photo } from '../data/images'

// Isi VITE_SANITY_PROJECT_ID (lihat .env.example). Kosong = website memakai data bawaan di src/data.
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined
const dataset = (import.meta.env.VITE_SANITY_DATASET as string | undefined) || 'production'
export const cmsEnabled = Boolean(projectId)

const client = cmsEnabled ? createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: true }) : null

const imageFields = (field: string, alt: string) => `{
  "src": ${field}.asset->url + "?w=1600&auto=format",
  "width": ${field}.asset->metadata.dimensions.width,
  "height": ${field}.asset->metadata.dimensions.height,
  "alt": ${alt}
}`

const galleryQuery = `*[_type == "galleryItem" && defined(image.asset)] | order(order asc, _createdAt desc) {
  "id": _id, category, also, caption, position,
  "photo": ${imageFields('image', 'coalesce(alt, caption)')}
}`

const newsQuery = `*[_type == "newsItem"] | order(date desc, _createdAt desc) {
  "id": _id, category, title, date, summary,
  "photo": select(defined(photo.asset) => ${imageFields('photo', 'coalesce(photo.alt, title)')})
}`

const siteQuery = `*[_type == "siteSettings"][0]{ tagline, address, mapsQuery, contactPerson, whatsapp, email, instagram }`

function formatDate(d: string) {
  const date = new Date(d)
  return Number.isNaN(date.getTime()) ? d : date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Ambil data dari Sanity. Bila CMS belum diatur atau gagal dimuat, pakai `fallback`. */
function useQuery<T, R>(query: string, fallback: T, map: (raw: R) => T) {
  const [state, setState] = useState<{ data: T; loading: boolean }>({ data: fallback, loading: cmsEnabled })
  useEffect(() => {
    if (!client) return
    let cancelled = false
    client
      .fetch<R>(query)
      .then((raw) => { if (!cancelled) setState({ data: map(raw), loading: false }) })
      .catch(() => { if (!cancelled) setState({ data: fallback, loading: false }) })
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return state
}

export function useGallery() {
  return useQuery<GalleryItem[], (Omit<GalleryItem, 'also'> & { also?: string[] | null; photo: Photo })[]>(
    galleryQuery,
    localGallery,
    (raw) => raw.map((g) => ({ ...g, also: (g.also ?? undefined) as GalleryItem['also'], position: g.position || undefined })),
  )
}

export function useNews() {
  return useQuery<NewsItem[], (Omit<NewsItem, 'date'> & { date: string })[]>(
    newsQuery,
    localNews,
    (raw) => raw.map((n) => ({ ...n, date: formatDate(n.date) })),
  )
}

type Site = typeof localSite
const SiteContext = createContext<Site>(localSite)

/** Menggabungkan data situs bawaan dengan isian dari panel admin (isian kosong diabaikan). */
export function SiteProvider({ children }: { children: ReactNode }) {
  const { data } = useQuery<Partial<Site> | null, Partial<Site> | null>(siteQuery, null, (raw) => raw)
  const value = useMemo(() => {
    const merged: Site = { ...localSite }
    if (data) for (const [k, v] of Object.entries(data)) if (typeof v === 'string' && v.trim()) (merged as Record<string, string>)[k] = v.trim()
    return merged
  }, [data])
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export const useSite = () => useContext(SiteContext)
