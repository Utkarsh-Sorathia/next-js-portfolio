import { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/sanity";


import { getBlogListingSchema, getBreadcrumbSchema, getCompleteBlogSchema } from "@/utils/structuredData";
import { baseURL } from "@/utils/api";
import BlogsPageClient from "@/app/blogs/BlogsPageClient";

export const revalidate = 2592000; // Revalidate every 30 days

export const metadata: Metadata = {
  title: "Blogs | Utkarsh Sorathia - Full Stack Developer",
  description:
    "Practical tutorials and insights on Next.js, React, and full-stack development — drawn from real production work.",
  alternates: { canonical: `${baseURL}/blogs` },
  openGraph: {
    title: "Blogs | Utkarsh Sorathia - Full Stack Developer",
    description: "Practical tutorials and insights on Next.js, React, and full-stack development — drawn from real production work.",
    url: `${baseURL}/blogs`,
    siteName: "Utkarsh Sorathia Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${baseURL}/og?title=${encodeURIComponent("Practical notes on Next.js, React & full-stack development")}`,
        alt: "Utkarsh Sorathia - Full Stack Developer Blog",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs | Utkarsh Sorathia - Full Stack Developer",
    description: "Practical tutorials and insights on Next.js, React, and full-stack development — drawn from real production work.",
    creator: "@utkarshsor03",
    images: [`${baseURL}/og?title=${encodeURIComponent("Practical notes on Next.js, React & full-stack development")}`],
  },
};


export default async function BlogsPage() {
  const posts = await getAllBlogPosts();

  const blogListingSchema = getBlogListingSchema();
  const completeBlogSchema = getCompleteBlogSchema(posts);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: baseURL },
    { name: "Blogs", url: `${baseURL}/blogs` },
  ]);

  return (
    <div className="relative overflow-x-clip">
      {/* SEO STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(completeBlogSchema) }}
      />

      <section className="mx-auto max-w-[84rem] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-10">
        <BlogsPageClient
          posts={posts}
          breadcrumbs={[{ name: "Blogs", url: `${baseURL}/blogs` }]}
        />
      </section>
    </div>
  );
}
