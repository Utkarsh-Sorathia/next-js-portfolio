import { MetadataRoute } from 'next'
import { getAllBlogPosts } from '@/lib/sanity'
import { baseURL } from '@/utils/api';
import { IBlogPost } from '@/interfaces';

// Built on each request, like rss.xml. As a cached file, Vercel ignored the publish
// webhook's refresh and only updated it hourly, so new posts showed up late.
export const dynamic = 'force-dynamic';

const baseUrl = baseURL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllBlogPosts()
  
  // Real dates only: Google ignores lastmod if it changes on every build
  const latestPostDate = posts.reduce((latest: Date | undefined, post: IBlogPost) => {
    const date = new Date(post._updatedAt || post._createdAt)
    return !latest || date > latest ? date : latest
  }, undefined)

  const staticRoutes = [
    {
      url: baseUrl,
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: latestPostDate,
      changeFrequency: 'daily' as const, 
      priority: 0.9, 
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: 'yearly' as const,
      priority: 0.2,
    },
  ]
  
  const blogRoutes = posts.map((post: IBlogPost) => ({
    url: `${baseUrl}/blogs/${post.slug.current}`,
    lastModified: new Date(post._updatedAt || post._createdAt),
    changeFrequency: 'weekly' as const,
    priority: 0.8, // Good priority for blog posts
  }))
  
  return [...staticRoutes, ...blogRoutes]
}
