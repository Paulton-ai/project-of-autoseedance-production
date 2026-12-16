import { createClient, type SanityClient } from "@sanity/client";
import { supabase } from "@/integrations/supabase/client";
import imageUrlBuilder from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/react";

export const SANITY_PROJECT_ID = "wazk28tf";
export const SANITY_DATASET = "production";
export const SANITY_API_VERSION = "2024-01-01";

export const sanityClient: SanityClient = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  apiVersion: SANITY_API_VERSION,
  useCdn: true,
  perspective: "published",
});

const builder = imageUrlBuilder(sanityClient);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
  return builder.image(source).auto("format");
}

export interface SanityImage {
  asset?: { _ref?: string; _id?: string; url?: string };
  alt?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export interface FaqItem {
  _key?: string;
  question: string;
  answer: string;
}

export interface PostListItem {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  mainImage?: SanityImage;
  publishedAt: string;
  updatedAt?: string;
  readingMinutes?: number;
  category?: string;
  author?: string;
  authorImage?: SanityImage;
  authorBio?: string;
  tags?: string[];
}

export interface PostDetail {
  _id: string;
  title: string;
  slug: { current: string };
  body?: PortableTextBlock[];
  mainImage?: SanityImage;
  publishedAt: string;
  updatedAt?: string;
  readingMinutes?: number;
  excerpt?: string;
  seoTitle?: string;
  seoDescription?: string;
  category?: string;
  author?: string;
  authorImage?: SanityImage;
  authorBio?: string;
  faqs?: FaqItem[];
  tags?: string[];
  relatedPosts?: PostListItem[];
}

const POST_CARD_FIELDS = `
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  publishedAt,
  "updatedAt": _updatedAt,
  readingMinutes,
  "category": category->title,
  "author": author->name,
  "authorImage": coalesce(author->image, author->profileImage),
  "authorBio": coalesce(author->bio, author->shortBio, author->description),
  tags
`;

export const POSTS_LIST_QUERY = /* groq */ `
*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
  ${POST_CARD_FIELDS}
}
`;

export const POST_DETAIL_QUERY = /* groq */ `
*[_type == "post" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  body,
  mainImage,
  publishedAt,
  "updatedAt": _updatedAt,
  readingMinutes,
  excerpt,
  seoTitle,
  seoDescription,
  "category": category->title,
  "author": author->name,
  "authorImage": coalesce(author->image, author->profileImage),
  "authorBio": coalesce(author->bio, author->shortBio, author->description),
  faqs,
  tags,
  "relatedPosts": relatedPosts[]->{
    _id,
    title,
    slug,
    excerpt,
    mainImage,
    publishedAt,
    "updatedAt": _updatedAt,
    readingMinutes,
    "category": category->title,
    "author": author->name,
    "authorImage": coalesce(author->image, author->profileImage),
    "authorBio": coalesce(author->bio, author->shortBio, author->description),
    tags
  }
}
`;

export const RELATED_POSTS_QUERY = /* groq */ `
*[_type == "post" && defined(slug.current) && slug.current != $slug && category->title == $category]
  | order(publishedAt desc)[0...4]{
    ${POST_CARD_FIELDS}
  }
`;

export const RECENT_POSTS_QUERY = /* groq */ `
*[_type == "post" && defined(slug.current) && slug.current != $slug]
  | order(publishedAt desc)[0...4]{
    ${POST_CARD_FIELDS}
  }
`;

export const POSTS_COUNT_QUERY = /* groq */ `count(*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))])`;

export async function fetchAllPosts(): Promise<PostListItem[]> {
  return sanityClient.fetch<PostListItem[]>(POSTS_LIST_QUERY);
}

export async function fetchPopularBlogPosts(posts: PostListItem[], limit = 30): Promise<PostListItem[]> {
  if (posts.length === 0) return [];
  const { data, error } = await supabase.rpc("get_popular_blog_posts", { p_days: 30, p_limit: limit });
  const bySlug = new Map(posts.map((post) => [post.slug.current, post]));
  if (!error && data?.length) {
    const tracked = data.map((item) => bySlug.get(item.slug)).filter((post): post is PostListItem => Boolean(post));
    if (tracked.length >= 9) return tracked.slice(0, limit);
  }

  // Until enough real readership data exists, rotate a clearly editorial fallback
  // from complete, useful-looking articles rather than showing an empty section.
  const day = Math.floor(Date.now() / 86400000);
  const candidates = posts
    .map((post) => {
      const qualitySignals = (post.excerpt ? 1 : 0) + (post.mainImage ? 1 : 0) + (post.category ? 1 : 0) + ((post.tags?.length || 0) ? 1 : 0);
      const hash = (post._id + day).split("").reduce((value, char) => (value * 31 + char.charCodeAt(0)) >>> 0, 7);
      return { post, qualitySignals, hash };
    })
    .sort((a, b) => b.qualitySignals - a.qualitySignals || a.hash - b.hash)
    .slice(0, Math.min(24, posts.length));
  if (!candidates.length) return [];
  const start = day % candidates.length;
  return Array.from({ length: candidates.length }, (_, index) => candidates[(start + index) % candidates.length].post).slice(0, limit);
}

const BROKEN_INTERNAL_HREF_MAP: Array<[string, string]> = [
  ["/blog/why-ai-character-consistency-is-broken", "/blog/ai-character-consistency-problem-2026"],
  ["/blog/chatgpt-sketch-feature-drawing-to-ai-image-gpt-image-2-5", "/blog/chatgpt-images-2-5-ai-photo-editing-guide"],
  ["/tools/ai-auto-captions-generator", "/tools/reel-studio"],
];

function normalizeSanityHref(raw: string): string {
  let next = raw.replace(/^https?:\/\/(www\.)?autoseedance\.site/i, "https://www.autoseedance.site");
  for (const [broken, target] of BROKEN_INTERNAL_HREF_MAP) {
    if (next === broken) return target;
    if (next === `https://www.autoseedance.site${broken}`) return `https://www.autoseedance.site${target}`;
  }
  return next;
}

function normalizePostBodyLinks(body?: PortableTextBlock[]): PortableTextBlock[] | undefined {
  if (!Array.isArray(body)) return body;
  return body.map((block) => {
    const anyBlock = block as unknown as Record<string, unknown>;
    let updated = anyBlock;
    if (Array.isArray(anyBlock.markDefs)) {
      updated = {
        ...updated,
        markDefs: anyBlock.markDefs.map((def: Record<string, unknown>) =>
          typeof def?.href === "string" ? { ...def, href: normalizeSanityHref(def.href) } : def,
        ),
      };
    }
    if (Array.isArray(anyBlock.children)) {
      updated = {
        ...updated,
        children: anyBlock.children.map((child: Record<string, unknown>) => {
          if (typeof child?.text !== "string") return child;
          let text = child.text.replace(/https?:\/\/(www\.)?autoseedance\.site/gi, "https://www.autoseedance.site");
          for (const [broken, target] of BROKEN_INTERNAL_HREF_MAP) {
            text = text.replaceAll(broken, target);
          }
          return text === child.text ? child : { ...child, text };
        }),
      };
    }
    return updated as unknown as PortableTextBlock;
  });
}

export async function fetchPostBySlug(slug: string): Promise<PostDetail | null> {
  const post = await sanityClient.fetch<PostDetail | null>(POST_DETAIL_QUERY, { slug });
  if (!post) return null;
  return { ...post, body: normalizePostBodyLinks(post.body) };
}

export async function fetchRelatedPosts(
  slug: string,
  category?: string,
  manualRelatedPosts?: PostListItem[],
): Promise<PostListItem[]> {
  const manual = (manualRelatedPosts || []).filter((post) => post?.slug?.current && post.slug.current !== slug);

  // When the editor selects related articles in Sanity, preserve that exact editorial selection.
  if (manual.length > 0) return manual.slice(0, 4);

  const automatic = category
    ? await sanityClient.fetch<PostListItem[]>(RELATED_POSTS_QUERY, { slug, category })
    : await sanityClient.fetch<PostListItem[]>(RECENT_POSTS_QUERY, { slug });

  if (automatic.length >= 4) return automatic.slice(0, 4);

  const existing = new Set(automatic.map((post) => post._id));
  const recent = await sanityClient.fetch<PostListItem[]>(RECENT_POSTS_QUERY, { slug });
  return [...automatic, ...recent.filter((post) => !existing.has(post._id) && post.slug.current !== slug)].slice(0, 4);
}

export async function fetchPostsCount(): Promise<number> {
  return sanityClient.fetch<number>(POSTS_COUNT_QUERY);
}

export function formatReadingTime(minutes?: number): string {
  const m = Math.max(1, Math.round(minutes || 1));
  return `${m} min read`;
}