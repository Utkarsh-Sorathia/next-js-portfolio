import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import { cache } from 'react';

// Sanity CMS configuration
const sanityConfig = {
  projectId: 'roupwgmh',
  dataset: 'production',
  apiVersion: '2022-06-01',
  // Read from the live API, not Sanity's CDN. The CDN can lag a few seconds behind a
  // publish, so the refresh webhook could re-cache the old data (or a 404 for a new
  // post). Next.js caches these responses anyway, so few requests reach Sanity.
  useCdn: false,
  perspective: 'published' as const,
  stega: {
    enabled: false,
  },
};

// Create Sanity client
const client = createClient(sanityConfig);

// Image URL builder
const builder = imageUrlBuilder(client);

export function urlFor(source: any) {
  return builder.image(source);
}

// GROQ query for fetching all blog posts
const getAllBlogPostsQuery = `
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    _createdAt,
    _updatedAt,
    title,
    publishedAt,
    excerpt,
    slug {
      current
    },
    image {
      _key,
      _type,
      asset->{
        altText,
        title,
        description,
        url,
        "lqip": metadata.lqip
      }
    }
  }
`;


// GROQ query for fetching a single blog post by slug
const getBlogPostBySlugQuery = `
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    _createdAt,
    _updatedAt,
    title,
    publishedAt,
    excerpt,
    body[] {
      ...,
      "listItem": listItem,
      "style": style,
      "level": level,
      children[] {
        ...,
        marks,
        text
      },
      markDefs[]{
        ...,
        _type == "link" => {
          ...,
          "href": href
        }
      }
    },
    slug {
      current
    },
    image {
      _key,
      _type,
      asset->{
        altText,
        title,
        description,
        url,
        "lqip": metadata.lqip
      }
    },
    "recommended": *[_type == "post" && slug.current != $slug] | order(publishedAt desc) [0...3] {
      _id,
      _createdAt,
      _updatedAt,
      title,
      publishedAt,
      slug {
        current
      },
      image {
        asset->{
          url,
          altText,
          "lqip": metadata.lqip
        }
      }
    }
  }
`;

// GROQ query for the RSS feed: like the listing query, plus the full body so
// feed readers and cross-posting services (dev.to, Hashnode) get the whole post.
const getAllBlogPostsForFeedQuery = `
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    _createdAt,
    _updatedAt,
    title,
    publishedAt,
    excerpt,
    body,
    slug {
      current
    },
    image {
      asset->{
        url,
        altText,
        "mimeType": mimeType
      }
    }
  }
`;

// GROQ query for fetching all blog post slugs (for static generation)
const getAllBlogPostSlugsQuery = `
  *[_type == "post"] {
    slug {
      current
    }
  }
`;

// Utility function to calculate time since published
export function getTimeSincePublished(publishedAt: string): string {
  const now = new Date();
  const published = new Date(publishedAt);
  const diffInMs = now.getTime() - published.getTime();
  
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  const diffInWeeks = Math.floor(diffInDays / 7);
  const diffInMonths = Math.floor(diffInDays / 30);
  const diffInYears = Math.floor(diffInDays / 365);
  
  if (diffInYears > 0) {
    return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`;
  } else if (diffInMonths > 0) {
    return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`;
  } else if (diffInWeeks > 0) {
    return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''} ago`;
  } else if (diffInDays > 0) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  } else {
    return 'Today';
  }
}


// API Functions
export const getAllBlogPosts = cache(async function getAllBlogPosts() {
  try {
    const posts = await client.fetch(
      getAllBlogPostsQuery, 
      {}, 
      { 
        next: { 
          revalidate: 86400, // Cache for 1 day, works with ISR
          tags: ['blog-posts'] // Tag for on-demand revalidation
        } 
      }
    );
    return posts || [];
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
});

export const getBlogPostBySlug = cache(async function getBlogPostBySlug(slug: string) {
  try {
    const post = await client.fetch(
      getBlogPostBySlugQuery, 
      { slug }, 
      { 
        next: { 
          revalidate: 86400, // Cache for 1 day, works with ISR
          tags: ['blog-posts', `blog-${slug}`] // Tag for on-demand revalidation
        } 
      }
    );
    return post || null;
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
});

export async function getAllBlogPostSlugs() {
  try {
    const slugs = await client.fetch(
      getAllBlogPostSlugsQuery,
      {}, 
      { 
        next: { 
          revalidate: 86400, // Cache for 1 day, works with ISR
          tags: ['blog-slugs'] // Tag for on-demand revalidation
        } 
      }
    );
    return slugs?.map((item: any) => item.slug.current) || [];
  } catch (error) {
    console.error('Error fetching blog post slugs:', error);
    return [];
  }
}

export async function getAllBlogPostsForFeed() {
  try {
    const posts = await client.fetch(
      getAllBlogPostsForFeedQuery,
      {},
      {
        next: {
          revalidate: 3600,
          tags: ['blog-posts'], // Revalidated with the other blog data on publish
        },
      }
    );
    return posts || [];
  } catch (error) {
    console.error('Error fetching blog posts for feed:', error);
    return [];
  }
}
