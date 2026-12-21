import { Link } from "@tanstack/react-router";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { urlFor } from "@/lib/sanity";
import type { PostListItem } from "@/lib/sanity";

export function LatestToolBlogs({ posts }: { posts: PostListItem[] }) {
  return (
    <section aria-labelledby="latest-tool-blogs-title" className="mx-auto mt-16 max-w-6xl px-4">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Latest articles</p>
          <h2 id="latest-tool-blogs-title" className="mt-2 font-display text-2xl font-bold md:text-3xl">Latest from the Auto Seedance blog</h2>
          <p className="mt-2 text-muted-foreground">Guides, prompts and updates to help you create better content.</p>
        </div>
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Read more <ArrowRight className="size-4" /></Link>
      </div>
      {posts.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Card key={post._id} className="overflow-hidden border-border bg-card">
              <Link to="/blog/$slug" params={{ slug: post.slug.current }} className="block h-full">
                {post.mainImage ? <img src={urlFor(post.mainImage).width(640).height(400).fit("crop").url()} alt={post.mainImage.alt || post.title} loading="lazy" width="640" height="400" className="aspect-[8/5] w-full object-cover" /> : <div className="flex aspect-[8/5] items-center justify-center bg-muted"><ImageIcon className="size-8 text-muted-foreground" /></div>}
                <div className="p-5">
                  <p className="text-xs text-muted-foreground">{new Date(post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</p>
                  <h3 className="mt-2 font-semibold leading-snug">{post.title}</h3>
                  {post.excerpt && <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{post.excerpt}</p>}
                </div>
              </Link>
            </Card>
          ))}
        </div>
      ) : <p className="text-sm text-muted-foreground">Recent articles will appear here when published.</p>}
    </section>
  );
}
