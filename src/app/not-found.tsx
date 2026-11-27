import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PALETTE, PALETTE_THEME_COLOR } from "@/config/palette";

export const metadata = {
  title: "404 | Page Not Found",
  description: "The page you are looking for does not exist on Utkarsh Sorathia's portfolio.",
};

export const viewport = {
  themeColor: PALETTE_THEME_COLOR[PALETTE],
  width: "device-width",
  initialScale: 1,
};

const shortcuts = [
  { label: "Selected work", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Writing", href: "/blogs" },
  { label: "Get in touch", href: "/#contact" },
];

// Server component with CSS-only motion (.rise / .pop-in), so it ships no extra JS.
export default function NotFound() {
  return (
    <section className="relative mx-auto flex min-h-[85vh] max-w-[84rem] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-28 text-center sm:px-6 lg:px-10">
      <p
        aria-hidden="true"
        className="text-outline pop-in pointer-events-none select-none font-display text-[6.5rem] font-extrabold leading-none tracking-tighter opacity-60 sm:text-[12rem] lg:text-[18rem]"
      >
        404
      </p>

      <p className="rise mt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">Error 404 · Page not found</p>
      <h1 className="rise mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl">
        Wrong <em className="font-serif font-normal normal-case italic text-highlight">turn.</em>
      </h1>
      <p className="rise mt-5 max-w-md text-lg text-muted">
        This page doesn&apos;t exist, or it moved. Here are a few places that do.
      </p>

      <div className="rise mt-9 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-bold text-on-accent shadow-[0_0_40px_-8px_var(--fx-glow)] transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>

      <ul className="rise mt-8 flex flex-wrap justify-center gap-2">
        {shortcuts.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="glass glass-lite group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-ink transition-colors hover:text-highlight"
            >
              {label}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
