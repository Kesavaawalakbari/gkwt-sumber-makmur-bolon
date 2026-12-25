import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createClient } from '@sanity/client'
import { site as localSite } from '../data/site'
import { news as localNews, type NewsItem } from '../data/news'
import { gallery as localGallery, type GalleryItem } from '../data/gallery'
import { programs as localPrograms, type Program } from '../data/programs'
import { structures as localStructures, type Role, type Structure } from '../data/pengurus'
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

const siteQuery = `*[_type == "siteSettings"][0]{
  tagline, address, mapsQuery, contactPerson, whatsapp, email, instagram,
  tahunBerdiri, jumlahAnggota, legalitas, sejarah, visi, misi, tujuan, capaian
}`

const programQuery = `*[_type == "program"] | order(order asc, _createdAt asc) {
  "slug": slug.current, title, short, icon, featured, position, detail, highlights, todo,
  "photo": select(defined(photo.asset) => ${imageFields('photo', 'coalesce(photo.alt, title)')}),
  "extra": select(defined(extraPhoto.asset) => {
    "photo": ${imageFields('extraPhoto', 'coalesce(extraPhoto.alt, extraCaption, title)')},
    "caption": extraCaption
  })
}`

const structureQuery = `*[_type == "structure"] | order(order asc, _createdAt asc) {
  "id": _id, label, title,
  "levels": levels[]{ "roles": roles[]{ role, names } },
  "members": select(count(members) > 0 => { "title": coalesce(membersTitle, "Anggota kelompok"), "names": members })
}`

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

type RawProgram = Omit<Program, 'photo' | 'extra' | 'todo' | 'featured' | 'position'> & {
  photo?: Photo | null
  extra?: { photo: Photo; caption?: string | null } | null
  todo?: string | null
  featured?: boolean | null
  position?: string | null
}

export function usePrograms() {
  return useQuery<Program[], RawProgram[]>(programQuery, localPrograms, (raw) =>
    raw.length === 0
      ? localPrograms
      : raw.map((p) => ({
          ...p,
          detail: p.detail ?? [],
          highlights: p.highlights ?? [],
          photo: p.photo ?? undefined,
          extra: p.extra ? { photo: p.extra.photo, caption: p.extra.caption ?? '' } : undefined,
          todo: p.todo || undefined,
          featured: p.featured ?? false,
          position: p.position || undefined,
        })),
  )
}

type RawStructure = { id: string; label: string; title: string; levels?: { roles?: Role[] }[] | null; members?: Structure['members'] | null }

export function useStructures() {
  return useQuery<Structure[], RawStructure[]>(structureQuery, localStructures, (raw) =>
    raw.length === 0
      ? localStructures
      : raw.map((s) => ({
          id: s.id,
          label: s.label,
          title: s.title,
          levels: (s.levels ?? []).map((l) => (l.roles ?? []).map((r) => ({ role: r.role, names: r.names ?? [] }))),
          members: s.members ?? undefined,
        })),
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
