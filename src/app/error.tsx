'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, RefreshCw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="mx-auto flex min-h-[85vh] max-w-[84rem] flex-col items-center justify-center px-4 pb-16 pt-28 text-center sm:px-6 lg:px-10">
      <p
        aria-hidden="true"
        className="text-outline pop-in pointer-events-none select-none font-display text-[6.5rem] font-extrabold leading-none tracking-tighter opacity-60 sm:text-[12rem] lg:text-[18rem]"
      >
        500
      </p>
      <p className="rise mt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">Error 500 · Something broke</p>
      <h1 className="rise mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
        My <em className="font-serif font-normal normal-case italic text-highlight">bad.</em>
      </h1>
      <p className="rise mt-5 max-w-md text-lg text-muted">
        Something went wrong on my end. Try again, or head back home.
      </p>
      <div className="rise mt-9 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-bold text-on-accent shadow-[0_0_40px_-8px_var(--fx-glow)] transition-transform hover:-translate-y-0.5"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
        <Link
          href="/"
          className="glass glass-lite inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:text-highlight"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </section>
  )
}
