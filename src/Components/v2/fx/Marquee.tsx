import { cn } from '@/utils/cn'

// Endless horizontal ticker. The list is rendered twice and the track slides
// by -50%, so each copy must be at least as wide as the screen or a gap shows
// at the loop point. Short lists can pass `repeat` to fill each copy; the
// duration scales with it so the scrolling speed stays the same.
// Everything after the first pass is hidden from screen readers.
const Marquee = ({
  items,
  className,
  reverse = false,
  duration = 30,
  repeat = 1,
  separator = '✦',
}: Readonly<{
  items: string[]
  className?: string
  reverse?: boolean
  duration?: number
  repeat?: number
  separator?: string
}>) => {
  const run = Array.from({ length: repeat }, () => items).flat()

  return (
    // Duration var lives on the wrapper so callers can override it per breakpoint via className
    <div
      className={cn('overflow-hidden', className)}
      style={{ '--marquee-duration': `${duration * repeat}s` } as React.CSSProperties}
    >
      <div className={cn('marquee-track', reverse && 'reverse')}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center">
            {run.map((item, i) => (
              <li key={i} aria-hidden={(copy === 0 && i >= items.length) || undefined} className="flex items-center">
                <span className="px-6">{item}</span>
                <span aria-hidden="true" className="opacity-60">
                  {separator}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export default Marquee
