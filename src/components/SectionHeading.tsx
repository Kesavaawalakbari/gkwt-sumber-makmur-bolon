interface Props { eyebrow: string; title: string; text?: string; center?: boolean; light?: boolean }
export default function SectionHeading({ eyebrow, title, text, center, light }: Props) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow ${light ? '!text-sage' : ''}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-semibold leading-tight sm:text-4xl ${light ? 'text-white' : 'text-forest'}`}>{title}</h2>
      {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/85' : 'text-ink/75'}`}>{text}</p>}
    </div>
  )
}
