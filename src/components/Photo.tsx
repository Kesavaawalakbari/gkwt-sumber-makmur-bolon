import type { Photo as PhotoData } from '../data/images'

interface Props {
  photo: PhotoData
  className?: string
  position?: string
  eager?: boolean
  sizes?: string
}

/** Foto dengan rasio asli (tanpa distorsi), lazy loading, dan alt deskriptif. */
export default function Photo({ photo, className = '', position, eager, sizes }: Props) {
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchPriority: 'high' as const } : {})}
      style={position ? { objectPosition: position } : undefined}
      className={`object-cover ${className}`}
    />
  )
}
