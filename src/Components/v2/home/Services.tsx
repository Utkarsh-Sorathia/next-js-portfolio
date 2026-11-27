'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus } from 'lucide-react'
import services from '@/data/services'
import type { IServiceItem } from '@/interfaces'
import SectionHeading from '@/Components/v2/SectionHeading'
import { Reveal } from '@/Components/v2/fx/Reveal'
import { cn } from '@/utils/cn'
import { iconChipClass } from '@/Components/v2/iconChip'

const Services = () => {
  const [open, setOpen] = useState<IServiceItem["id"] | null>(services[0]?.id ?? null)

  return (
    <section id="services" className="relative scroll-mt-24">
      <div className="mx-auto max-w-[84rem] px-4 py-8 sm:px-6 lg:px-10">
        <SectionHeading
          index="04"
          kicker="Services"
          title="What I can"
          accent="do for you."
          intro="From a single landing page to a full product with an API, an admin and a mobile app."
        />

        <Reveal className="mt-10">
          <ul className="border-t border-line">
            {services.map((service, i) => {
              const isOpen = open === service.id
              const panelId = `service-panel-${service.id}`
              return (
                <li key={service.id} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : service.id)}
                      className="group flex w-full items-center gap-5 py-6 text-left sm:gap-8 sm:py-8"
                    >
                      <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex-1">
                        <span
                          className={cn(
                            'block font-display text-2xl font-bold uppercase tracking-tight transition-colors sm:text-4xl',
                            isOpen ? 'text-highlight' : 'text-ink group-hover:text-highlight'
                          )}
                        >
                          {service.title}
                        </span>
                        <span className="mt-1 block text-muted">{service.shortDescription}</span>
                      </span>
                      <span
                        className={cn(
                          'grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-300',
                          isOpen ? 'rotate-45 border-highlight bg-highlight text-on-highlight' : 'border-glass-line text-ink'
                        )}
                      >
                        <Plus className="h-5 w-5" />
                      </span>
                    </button>
                  </h3>

                  {/* grid-rows 0fr → 1fr animates height without measuring in JS */}
                  <div
                    id={panelId}
                    role="region"
                    className={cn(
                      'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-6 pb-8 sm:grid-cols-[1fr_auto] sm:items-end sm:pl-[3.25rem]">
                        <p className="max-w-2xl leading-relaxed text-muted">{service.description}</p>
                        <ul className="flex gap-2" aria-hidden="true">
                          {service.icons.map((icon) => (
                            <li key={icon} className={cn('grid h-11 w-11 place-items-center rounded-full border border-glass-line', iconChipClass(icon))}>
                              <Image src={icon} alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default Services
