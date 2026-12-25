import { Droplets, Flower2, Recycle, Shovel, Sprout, Wheat } from 'lucide-react'
import type { Program } from '../data/programs'

const map = { sprout: Sprout, leaf: Droplets, vine: Flower2, seedling: Shovel, recycle: Recycle, bean: Wheat }

export default function ProgramIcon({ name, className }: { name: Program['icon']; className?: string }) {
  const I = map[name]
  return <I className={className} aria-hidden="true" />
}
