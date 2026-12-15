import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { hasValidSecret } from "@/lib/webhookSecret";
import { submitToIndexNow } from "@/lib/indexnow";

export async function POST(req: NextRequest) {
  if (!hasValidSecret(req, process.env.REVALIDATE_SECRET)) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const data = await req.json().catch(() => null);

  const slug =
    typeof data?.slug === "string"
      ? data.slug
      : typeof data?.slug?.current === "string"
        ? data.slug.current
        : null;

  // Slugs are used to build a path, so only allow URL-safe slug characters
  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
    return NextResponse.json({ message: "Invalid slug format" }, { status: 400 });
  }

  try {
    // Expire the cached Sanity data behind every blog page, so the post itself, the
    // list and other posts' "Recommended" cards all pick up the change. `expire: 0`
    // means the next visitor gets fresh data, not one last stale copy.
    revalidateTag("blog-posts", { expire: 0 });
    revalidateTag("blog-slugs", { expire: 0 });

    // Expire the pages too. Don't pass "page" as the second argument here: that is
    // only for route patterns like "/blogs/[slug]". With a real URL it matches
    // nothing, so the call succeeds but the old page stays cached.
    revalidatePath("/blogs");
    revalidatePath(`/blogs/${slug}`);
    revalidatePath("/sitemap.xml"); // so Google discovers the new post
    revalidatePath("/rss.xml"); // so feed readers and dev.to / Hashnode pick it up

    // Tell Bing & co. right away (Google reads the sitemap instead)
    const indexNow = await submitToIndexNow([`/blogs/${slug}`, "/blogs"]);

    return NextResponse.json({ 
      revalidated: true, 
      slug,
      paths: ["/blogs", `/blogs/${slug}`, "/sitemap.xml", "/rss.xml"],
      indexNow,
    });
  } catch (err) {
    console.error("Revalidation failed:", err);
    return NextResponse.json({ message: "Error revalidating" }, { status: 500 });
  }
}
