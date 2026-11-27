import Image from 'next/image'
import SectionHeading from '@/Components/v2/SectionHeading'
import GlassCard from '@/Components/v2/fx/GlassCard'
import { Reveal } from '@/Components/v2/fx/Reveal'
import educations from '@/data/education'

const degree = educations[0]
const college = degree.educations[0]

const facts = [
  { label: 'Role', value: 'MERN Stack Developer, Sparkle Infotech' },
  { label: 'Focus', value: 'Next.js, Node.js APIs, React Native' },
  { label: 'Education', value: `B.E. Computer Engineering, SCET Surat (${college.startDate.slice(-4)}–${college.endDate?.slice(-4)})` },
  { label: 'Based', value: 'Surat, Gujarat, India' },
]

const About = () => (
  <section id="about" className="relative scroll-mt-24">
    <div className="mx-auto max-w-[84rem] px-4 py-8 sm:px-6 lg:px-10">
      <SectionHeading index="02" kicker="About" title="Full stack," accent="end to end." />

      <div className="mt-10 grid gap-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
        <Reveal className="mx-auto w-full max-w-[18rem] lg:max-w-none">
          <GlassCard tilt className="p-3">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/UtkarshSorathia.webp"
                alt="Utkarsh Sorathia"
                fill
                sizes="(min-width: 1024px) 22rem, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-2 pb-1 pt-3">
              <span className="font-display text-sm font-bold uppercase tracking-wider text-ink">Utkarsh Sorathia</span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">Surat, IN</span>
            </div>
          </GlassCard>
        </Reveal>

        <div className="flex flex-col justify-between gap-10">
          <Reveal delay={0.05}>
            <p className="font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
              I work across the whole stack, from pixel-precise interfaces in React and Next.js to Node.js APIs and
              MongoDB schemas that hold up under real traffic,{' '}
              <em className="font-serif font-normal italic text-highlight">and on to the Play Store.</em>
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              I care about clean architecture, honest performance, and shipping things that actually work, not just
              look good in a demo. When I&apos;m not building, I&apos;m usually writing about what I learned the hard way.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {facts.map((fact) => (
                <li key={fact.label} className="flex">
                  <GlassCard className="w-full px-5 py-4">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted">{fact.label}</p>
                    <p className="mt-1.5 text-ink">{fact.value}</p>
                  </GlassCard>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
)

export default About
