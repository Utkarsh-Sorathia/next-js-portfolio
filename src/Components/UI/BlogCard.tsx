import { IBlogPost } from '@/interfaces';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getTimeSincePublished } from '@/lib/sanity';
import { getBlogAltText, validateAltText } from '@/utils/imageValidation';
import BlogImageWithLoader from './BlogImageWithLoader';
import { getBlogExcerpt, formatDate } from '@/utils/blog';
import GlassCard from '@/Components/v2/fx/GlassCard';

interface BlogCardProps {
  post: IBlogPost;
  headingLevel?: 'h2' | 'h3';
}

export default function BlogCard({ post, headingLevel = 'h2' }: BlogCardProps) {
  const publishedDate = formatDate(post.publishedAt);
  const timeSincePublished = getTimeSincePublished(post.publishedAt);
  const excerpt = getBlogExcerpt(post, 150);
  const href = `/blogs/${post.slug.current}`;
  const Heading = headingLevel;

  return (
    <GlassCard as="article" className="h-full p-2.5" contentClassName="flex flex-col">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-raised">
          {post.image?.asset?.url ? (
            <BlogImageWithLoader
              src={post.image.asset.url}
              alt={validateAltText(post.image.asset.altText, getBlogAltText(post.title), 'Blog post image')}
              className="h-full w-full transition-transform duration-500 group-hover/glass:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              blurDataURL={post.image.asset.lqip}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-4xl text-muted">📝</div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-5">
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
          <time dateTime={post.publishedAt}>{publishedDate}</time>
          <span aria-hidden="true"> · </span>
          {timeSincePublished}
        </p>

        <Heading className="mt-3 line-clamp-2 font-display text-xl font-bold leading-snug text-ink">
          <Link href={href} className="transition-colors hover:text-highlight">
            {post.title}
          </Link>
        </Heading>

        {excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{excerpt}</p>}

        <Link
          href={href}
          className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-ink transition-colors hover:text-highlight"
        >
          Read post
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover/glass:rotate-45" />
          <span className="sr-only">: {post.title}</span>
        </Link>
      </div>
    </GlassCard>
  );
}
