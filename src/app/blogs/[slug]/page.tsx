import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Breadcrumbs from '@/Components/common/Breadcrumbs';
import MarkdownRenderer from '@/Components/UI/MarkdownRenderer';
import { getTimeSincePublished, getBlogPostBySlug, getAllBlogPostSlugs } from '@/lib/sanity';
import BlogCard from '@/Components/UI/BlogCard';
import { getBlogAltText } from '@/utils/imageValidation';
import BlogImageWithLoader from '@/Components/UI/BlogImageWithLoader';
import { getArticleSchema, getBreadcrumbSchema } from '@/utils/structuredData';
import { baseURL } from '@/utils/api';
import ReadingProgressBar from '@/Components/UI/ReadingProgressBar';
import ShareButtons from '@/Components/UI/ShareButtons';
import { getBlogExcerpt, formatDate, getReadingTime, getPostMarkdown } from '@/utils/blog';
import { parseMarkdownToHtml } from '@/utils/markdown';
import { PALETTE, PALETTE_THEME_COLOR } from '@/config/palette';

export const revalidate = 2592000; // Revalidate every 30 days (ISR with webhook support)
export const dynamicParams = true; // Allow new blogs without rebuild

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  const slugs = await getAllBlogPostSlugs();
  return slugs.map((slug: string) => ({
    slug: slug,
  }));
}

export const viewport = {
  themeColor: PALETTE_THEME_COLOR[PALETTE],
  width: 'device-width',
  initialScale: 1,
};

// Generate metadata for each blog post
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  // Throw here (not just in the page) so the response is a real 404
  // instead of a 200 soft-404 with indexable metadata.
  if (!post) {
    notFound();
  }

  const excerpt = getBlogExcerpt(post, 160);
  const metaDescription = excerpt || `Explore insights on ${post.title}, web development, and modern technology by Utkarsh Sorathia.`;

  return {
    title: `${post.title} | Utkarsh Sorathia`,
    description: metaDescription,
    keywords: [
      'blog',
      'web development',
      'programming',
      'technology',
      'utkarsh sorathia',
      post.title.toLowerCase(),
      'tutorial',
      'coding',
      'software development'
    ],
    authors: [{ name: 'Utkarsh Sorathia' }],
    creator: 'Utkarsh Sorathia',
    publisher: 'Utkarsh Sorathia',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: post.title,
      description: excerpt,
      url: `${baseURL}/blogs/${post.slug.current}`,
      images: post.image?.asset?.url
        ? [post.image.asset.url]
        : [{
          // No cover image: use a generated title card
          url: `${baseURL}/og?kind=post&title=${encodeURIComponent(post.title)}`,
          alt: post.title,
          width: 1200,
          height: 630,
        }],
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      authors: ['Utkarsh Sorathia'],
      locale: 'en_US',
      siteName: 'Utkarsh Sorathia Portfolio',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: excerpt,
      images: post.image?.asset?.url
        ? [post.image.asset.url]
        : [`${baseURL}/og?kind=post&title=${encodeURIComponent(post.title)}`],
      creator: '@utkarshsor03',
    },
    alternates: {
      canonical: `${baseURL}/blogs/${post.slug.current}`,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const recommendedPosts = post.recommended || [];

  const publishedDate = formatDate(post.publishedAt);

  const timeSincePublished = getTimeSincePublished(post.publishedAt);
  const readingTime = getReadingTime(post.body);

  // Convert body to markdown string if needed
  const bodyMarkdown = getPostMarkdown(post);

  const bodyHtml = await parseMarkdownToHtml(bodyMarkdown);

  // Get image URL for structured data
  const imageUrl = post.image?.asset?.url || `${baseURL}/UtkarshSorathia.webp`;
  const excerpt = getBlogExcerpt(post, 160);

  // Generate structured data
  const articleSchema = getArticleSchema(
    post.title,
    excerpt || `Read about ${post.title}`,
    imageUrl,
    post.publishedAt,
    post._updatedAt,
    post.slug.current
  );

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: baseURL },
    { name: 'Blogs', url: `${baseURL}/blogs` },
    { name: post.title, url: `${baseURL}/blogs/${post.slug.current}` },
  ]);

  return (
    <div className="relative overflow-x-clip">
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <section id="blog-post" className="mx-auto max-w-[84rem] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-10">
        <Breadcrumbs
          items={[
            { name: 'Blogs', url: `${baseURL}/blogs` },
            { name: post.title, url: `${baseURL}/blogs/${post.slug.current}` }
          ]}
        />

        <article className="mt-6">
          {/* Article Header */}
          <header className="mx-auto max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              <time dateTime={post.publishedAt}>{publishedDate}</time>
              <span aria-hidden="true"> · </span>
              {readingTime}
              <span aria-hidden="true"> · </span>
              {timeSincePublished}
            </p>
            <h1 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <div className="mt-6 flex items-center gap-3">
              <Image
                src="/android-chrome-192x192.png"
                alt=""
                width={36}
                height={36}
                className="rounded-full bg-white"
              />
              <div className="text-sm">
                <p className="font-semibold text-ink">Utkarsh Sorathia</p>
                <p className="text-muted">Full Stack &amp; Mobile App Developer</p>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          {post.image?.asset?.url && (
            <div className="relative mx-auto mt-10 aspect-video w-full max-w-5xl overflow-hidden rounded-3xl bg-raised">
              <BlogImageWithLoader
                src={post.image.asset.url}
                alt={post.image.asset.altText || getBlogAltText(post.title)}
                className="h-full w-full"
                roundedClass="rounded-3xl"
                priority
                blurDataURL={post.image.asset.lqip}
              />
            </div>
          )}

          {/* Article Content */}
          <div className="mx-auto mt-12 max-w-3xl">
            {bodyHtml && <MarkdownRenderer html={bodyHtml} />}

            <div className="mt-12 border-t border-line pt-8">
              <ShareButtons url={`${baseURL}/blogs/${post.slug.current}`} title={post.title} />
            </div>

            {/* Article Footer */}
            <footer className="glass glass-lite mt-10 flex flex-col gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">About the author</p>
                <p className="mt-3 text-ink">
                  I&apos;m Utkarsh Sorathia, a full stack and mobile app developer working with Next.js, the MERN stack
                  and React Native. I write about what I learn shipping real products.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link
                  href="/#contact"
                  className="rounded-full bg-accent px-5 py-3 text-sm font-bold text-on-accent transition-opacity hover:opacity-90"
                >
                  Work with me
                </Link>
                <Link
                  href="/blogs"
                  className="rounded-full border border-glass-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-highlight hover:text-highlight"
                >
                  More posts
                </Link>
              </div>
            </footer>
          </div>
        </article>

        {/* Recommended Posts */}
        {recommendedPosts.length > 0 && (
          <aside aria-labelledby="recommended-heading" className="mt-20">
            <h2 id="recommended-heading" className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
              Keep <em className="font-serif font-normal normal-case italic text-highlight">reading.</em>
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedPosts.map((recommendedPost: any) => (
                <BlogCard key={recommendedPost._id} post={recommendedPost} headingLevel="h3" />
              ))}
            </div>
          </aside>
        )}
      </section>
    </div>
  );
}
