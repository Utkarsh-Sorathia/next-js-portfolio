"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { IBlogPost } from "@/interfaces";
import BlogCard from "@/Components/UI/BlogCard";
import Breadcrumbs from "@/Components/common/Breadcrumbs";
import { useDebounce } from "@/hooks/useDebounce";

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BlogsPageClientProps {
  posts: IBlogPost[];
  breadcrumbs: BreadcrumbItem[];
}

const PAGE_SIZE = 9;

export default function BlogsPageClient({ posts, breadcrumbs }: BlogsPageClientProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);

  const isSearching = debouncedQuery.trim().length > 0;

  const filteredPosts = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return posts;

    const terms = q.split(/\s+/).filter(Boolean);

    return posts
      .map((post) => {
        const title = post.title.toLowerCase();
        const excerpt = (post.excerpt ?? "").toLowerCase();
        let score = 0;
        for (const term of terms) {
          if (title.includes(term)) score += 3;
          if (excerpt.includes(term)) score += 1;
        }
        return { post, score };
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ post }) => post);
  }, [posts, debouncedQuery]);

  const showLoadMore = !isSearching && visibleCount < posts.length;

  const handleLoadMore = () => setVisibleCount((prev) => prev + PAGE_SIZE);
  const handleClear = () => setQuery("");

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      {/* Header */}
      <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-highlight">{String(posts.length).padStart(2, "0")}</span>
            <span className="h-px w-10 bg-line" />
            Posts
          </p>
          <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-7xl">
            Writing <em className="font-serif font-normal normal-case italic text-highlight">from the work.</em>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Practical notes on Next.js, React and full-stack development, drawn from real production work.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts"
            aria-label="Search blog posts"
            className="glass glass-lite w-full rounded-full py-3 pl-11 pr-11 text-sm text-ink placeholder:text-muted focus:border-highlight focus:outline-none [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
          />
          {query && (
            <button
              onClick={handleClear}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted transition-colors hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Blog Posts Grid */}
      {/* Every card stays in the HTML (hidden past the "Load more" cutoff) so
          crawlers can follow a link to every post from this page. */}
      {filteredPosts.length > 0 && (
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, index) => (
            <div key={post._id} className={isSearching || index < visibleCount ? "h-full" : "hidden"}>
              <BlogCard post={post} />
            </div>
          ))}
        </div>
      )}

      {/* Load More Button */}
      {showLoadMore && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={handleLoadMore}
            className="glass glass-lite rounded-full px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:text-highlight"
          >
            Load more posts
          </button>
        </div>
      )}

      {/* No Results (Searching) */}
      {isSearching && filteredPosts.length === 0 && (
        <div className="py-16 text-center">
          <h2 className="font-display text-2xl font-bold uppercase text-ink">No posts found</h2>
          <p className="mt-2 text-muted">Try a different keyword or clear the search.</p>
        </div>
      )}

      {/* No Posts At All */}
      {!isSearching && posts.length === 0 && (
        <div className="py-16 text-center">
          <h2 className="font-display text-2xl font-bold uppercase text-ink">No posts yet</h2>
          <p className="mt-2 text-muted">Check back soon for new writing.</p>
        </div>
      )}
    </>
  );
}
