export default function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="bg-sage-light pb-14 pt-32 sm:pb-20 sm:pt-40">
      <div className="container-page">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-forest sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">{text}</p>
      </div>
    </section>
  )
}
