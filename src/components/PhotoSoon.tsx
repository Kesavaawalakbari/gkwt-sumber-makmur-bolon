import { Camera } from 'lucide-react'
export default function PhotoSoon({ className = '', label = 'Foto menyusul' }: { className?: string; label?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 bg-sage text-forest/70 ${className}`} role="img" aria-label={label}>
      <Camera className="h-8 w-8" aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  )
}
