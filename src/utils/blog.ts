import { IBlogPost } from "@/interfaces";

/** Shortens text to `length` characters at a word boundary, ending in "…" when cut. */
function truncateText(text: string, length: number): string {
  const clean = text.trim();
  if (clean.length <= length) return clean;
  return clean.slice(0, length).replace(/\s+\S*$/, "").replace(/[\s.,;:—-]+$/, "") + "…";
}

/**
 * Extracts a plain text excerpt from blog post body
 */
export function getBlogExcerpt(post: IBlogPost, length: number = 160): string {
  if (!post) return "";

  // Use manual excerpt if it exists
  if (post.excerpt) {
    return truncateText(post.excerpt, length);
  }

  if (!post.body) return "";

  let excerpt = "";
  if (typeof post.body === "string") {
    // Basic markdown to text conversion
    excerpt = post.body.replace(/[#*`[\]()]/g, "").trim();
  } else if (Array.isArray(post.body)) {
    // Portable Text extraction
    const firstTextBlock = post.body.find(
      (block: any) =>
        block._type === "block" &&
        block.children?.some((child: any) => child.text?.trim())
    );
    excerpt = firstTextBlock?.children?.map((c: any) => c.text).join("") || "";
  }

  return truncateText(excerpt, length);
}

/**
 * Calculates estimated reading time in minutes
 */
export function getReadingTime(text: string | any[]): string {
  let content = "";
  if (typeof text === "string") {
    content = text;
  } else if (Array.isArray(text)) {
    content = text
      .map((block: any) =>
        block.children?.map((child: any) => child.text).join("")
      )
      .join(" ");
  }

  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);

  return `${minutes} min read`;
}

/**
 * Formats a date string to a readable format
 */
export function formatDate(dateString: string): string {
  if (!dateString) return "Recently Published";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Converts a post body to Markdown. Bodies are either Markdown strings or
 * legacy Sanity Portable Text blocks (supports headings, lists, blockquotes
 * and strong/em/code marks). Used by the blog post page and the RSS feed.
 */
export function portableTextToMarkdown(body: any): string {
  if (!body) return '';
  if (typeof body === 'string') return body;
  if (!Array.isArray(body)) return '';

  let markdown = '';

  body.forEach((block: any) => {
    if (block._type === 'block') {
      const style = block.style || 'normal';
      const listItem = block.listItem;

      let text = '';

      if (block.children && Array.isArray(block.children)) {
        block.children.forEach((child: any) => {
          let childText = String(child?.text || '');

          // Apply marks from the child
          if (child?.marks && Array.isArray(child.marks)) {
            // Check for strong
            if (child.marks.includes('strong')) {
              childText = `**${childText}**`;
            }
            // Check for em
            if (child.marks.includes('em')) {
              childText = `*${childText}*`;
            }
            // Check for code
            if (child.marks.includes('code')) {
              childText = `\`${childText}\``;
            }
          }

          text += childText;
        });
      }

      // Handle lists
      if (listItem) {
        const prefix = listItem === 'bullet' ? '- ' : '1. ';
        markdown += `${prefix}${text}\n`;
      }
      // Apply block styles
      else if (style === 'h1') markdown += `# ${text}\n\n`;
      else if (style === 'h2') markdown += `## ${text}\n\n`;
      else if (style === 'h3') markdown += `### ${text}\n\n`;
      else if (style === 'h4') markdown += `#### ${text}\n\n`;
      else if (style === 'blockquote') markdown += `> ${text}\n\n`;
      else markdown += `${text}\n\n`;
    }
  });

  return markdown;
}

/** A post's body as Markdown, whichever format it was stored in. */
export function getPostMarkdown(post: IBlogPost): string {
  return typeof post.body === "string" ? post.body : portableTextToMarkdown(post.body);
}

const TITLE_SUFFIX = " | Utkarsh Sorathia";
const MAX_TITLE_LENGTH = 70; // Bing flags longer titles; Google truncates around 60

/**
 * Builds the <title> tag for a post: emoji stripped, name appended only when it
 * fits, and over-long headlines cut at their " — " break or a word boundary.
 * The full headline is still used for the H1 and social cards.
 */
export function getPostSeoTitle(title: string): string {
  const clean = title
    .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍]/gu, "")
    .replace(/\s+/g, " ")
    .trim();

  if (clean.length + TITLE_SUFFIX.length <= MAX_TITLE_LENGTH) return clean + TITLE_SUFFIX;
  if (clean.length <= MAX_TITLE_LENGTH) return clean;

  const beforeDash = clean.split(" — ")[0];
  if (beforeDash.length >= 40 && beforeDash.length <= MAX_TITLE_LENGTH) return beforeDash;

  // Cut at a word boundary, then drop dangling words like "in" or "for"
  return clean
    .slice(0, MAX_TITLE_LENGTH + 1)
    .replace(/\s+\S*$/, "")
    .replace(/\s*\([^)]*$/, "") // a bracket cut in half, e.g. "… (That Turns"
    .replace(/(\s+(a|an|and|the|in|for|of|to|with|by|on))+$/i, "")
    .replace(/[\s:,—-]+$/, "");
}
