import { cn } from '@/utils/cn'

// Endless horizontal ticker. Items are rendered twice; the second copy is
// hidden from screen readers so the list is only read once.
const Marquee = ({
  items,
  className,
  reverse = false,
  duration = 30,
  separator = '✦',
}: Readonly<{ items: string[]; className?: string; reverse?: boolean; duration?: number; separator?: string }>) => (
  // Duration var lives on the wrapper so callers can override it per breakpoint via className
  <div
    className={cn('overflow-hidden', className)}
    style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
  >
    <div className={cn('marquee-track', reverse && 'reverse')}>
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center">
          {items.map((item) => (
            <li key={item} className="flex items-center">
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

export default Marquee
