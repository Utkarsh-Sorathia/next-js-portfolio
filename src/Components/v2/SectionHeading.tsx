import { Reveal } from '@/Components/v2/fx/Reveal'

// Shared section header: numbered kicker, big display title, optional intro
const SectionHeading = ({
  index,
  kicker,
  title,
  accent,
  intro,
}: Readonly<{ index: string; kicker: string; title: string; accent?: string; intro?: string }>) => (
  <Reveal>
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
      <span className="text-highlight">{index}</span>
      <span className="h-px w-10 bg-line" />
      {kicker}
    </p>
    <h2 className="mt-5 max-w-4xl font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
      {title}
      {accent && (
        <>
          {' '}
          <em className="font-serif font-normal normal-case italic text-highlight">{accent}</em>
        </>
      )}
    </h2>
    {intro && <p className="mt-5 max-w-xl text-lg text-muted">{intro}</p>}
  </Reveal>
)

export default SectionHeading
