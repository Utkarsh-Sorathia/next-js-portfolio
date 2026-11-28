"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { motion } from "framer-motion";

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

// Callers pass absolute URLs (shared with the JSON-LD). Link to the path only,
// so navigation stays client-side and preview deploys don't jump to production.
const toPath = (url: string) => {
  try {
    const u = new URL(url);
    return u.pathname + u.search + u.hash;
  } catch {
    return url; // already relative
  }
};

const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 py-2">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
        {/* Home Icon */}
        <li className="flex items-center">
          <Link
            href="/"
            className="flex items-center transition-colors duration-200 hover:text-ink"
            title="Home"
          >
            <Home className="w-4 h-4" />
            <span className="sr-only">Home</span>
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <motion.li
              key={item.url}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2"
            >
              <ChevronRight className="h-3.5 w-3.5 flex-shrink-0 opacity-50" />
              {isLast ? (
                <span className="line-clamp-1 max-w-[60vw] text-ink" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={toPath(item.url)}
                  className="transition-colors duration-200 hover:text-ink"
                >
                  {item.name}
                </Link>
              )}
            </motion.li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
