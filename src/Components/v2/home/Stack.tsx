import Image from 'next/image'
import skills from '@/data/skills'
import { SkillLevel } from '@/interfaces'
import SectionHeading from '@/Components/v2/SectionHeading'
import GlassCard from '@/Components/v2/fx/GlassCard'
import { Reveal } from '@/Components/v2/fx/Reveal'
import { cn } from '@/utils/cn'
import { iconChipClass } from '@/Components/v2/iconChip'

// Wider cards for the bigger groups so the grid stays balanced
const span = (count: number) => (count >= 5 ? 'md:col-span-2' : '')

const Stack = () => (
  <section id="skills" className="relative scroll-mt-24">
    <div className="mx-auto max-w-[84rem] px-4 py-8 sm:px-6 lg:px-10">
      <SectionHeading index="05" kicker="Stack" title="Tools I" accent="reach for." />

      <Reveal className="mt-6">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
          <span className="h-2.5 w-2.5 rounded-full bg-highlight" /> Daily drivers
        </p>
      </Reveal>

      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {skills.map((group, i) => (
          <li key={group.title} className={cn('flex', span(group.items.length))}>
            <Reveal delay={(i % 3) * 0.05} className="flex w-full">
              <GlassCard className="w-full p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{group.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const daily = skill.level === SkillLevel.Expert
                    return (
                      <li
                        key={skill.title}
                        className={cn(
                          'inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 text-sm transition-transform duration-200 hover:-translate-y-0.5',
                          daily ? 'bg-highlight text-on-highlight' : 'border border-glass-line bg-glass text-ink'
                        )}
                      >
                        {skill.icon && (
                          <span className={cn('grid h-6 w-6 place-items-center rounded-full', iconChipClass(skill.icon))}>
                            <Image src={skill.icon} alt="" width={14} height={14} className="h-3.5 w-3.5 object-contain" />
                          </span>
                        )}
                        {skill.title}
                        {daily && <span className="sr-only">(daily driver)</span>}
                      </li>
                    )
                  })}
                </ul>
              </GlassCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default Stack
