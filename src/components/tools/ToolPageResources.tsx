import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Clapperboard, Image as ImageIcon, Video } from "lucide-react";
import { PostCard } from "@/components/blog/PostCard";
import { fetchAllPosts, type PostListItem } from "@/lib/sanity";

type ToolKey = "image" | "video" | "reel";

const toolDetails: Record<ToolKey, {
  title: string;
  description: string;
  href: "/tools/image" | "/tools/video" | "/tools/reel-studio";
  icon: typeof ImageIcon;
}> = {
  image: {
    title: "AI Image Generator",
    description: "Create original images, artwork, product visuals, and reference frames from prompts.",
    href: "/tools/image",
    icon: ImageIcon,
  },
  video: {
    title: "AI Video Generator",
    description: "Turn a written scene or reference media into a short AI-generated video clip.",
    href: "/tools/video",
    icon: Video,
  },
  reel: {
    title: "AI Reel Studio",
    description: "Build multi-scene short videos with a script, generated scenes, voiceover, music, and captions.",
    href: "/tools/reel-studio",
    icon: Clapperboard,
  },
};

const blogTerms: Record<ToolKey, string[]> = {
  image: ["image", "image generator", "ai image", "image prompt", "text to image", "text-to-image", "gpt image", "seedream", "image editing", "ai art"],
  video: ["video", "text to video", "text-to-video", "image to video", "image-to-video", "video prompt", "ai video", "video generation"],
  reel: ["reel", "reels", "short video", "short-form video", "youtube shorts", "instagram reels", "voiceover", "captions", "video editing"],
};

function getRelatedPosts(posts: PostListItem[], tool: ToolKey) {
  const terms = blogTerms[tool];
  const ranked = posts
    .map((post) => {
      const searchable = [post.title, post.excerpt, post.category, ...(post.tags || [])].join(" ").toLowerCase();
      const score = terms.reduce((total, term) => total + (searchable.includes(term) ? 1 : 0), 0);
      return { post, score };
    })
    .sort((a, b) => b.score - a.score || new Date(b.post.publishedAt).getTime() - new Date(a.post.publishedAt).getTime());
  const relevant = ranked.filter(({ score }) => score > 0);
  return (relevant.length ? relevant : ranked).slice(0, 3).map(({ post }) => post);
}

export function ToolPageResources({ currentTool, initialPosts }: { currentTool: ToolKey; initialPosts: PostListItem[] }) {
  const { data: posts = initialPosts, isError } = useQuery({
    queryKey: ["sanity", "posts", "tool-resources"],
    queryFn: fetchAllPosts,
    initialData: initialPosts,
    staleTime: 60_000,
  });
  const relatedPosts = getRelatedPosts(posts, currentTool);
  const otherTools = (Object.keys(toolDetails) as ToolKey[]).filter((key) => key !== currentTool);

  return (
    <div className="space-y-16 pt-4">
      <section aria-labelledby="more-tools-heading">
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Explore more tools</p>
          <h2 id="more-tools-heading" className="mt-2 font-display text-2xl font-bold md:text-3xl">More creative tools from Auto Seedance</h2>
          <p className="mt-3 leading-7 text-muted-foreground">Move between image creation, individual AI video shots, and complete short-form video production in one workspace.</p>
        </div>
        <div className="grid items-stretch gap-5 md:grid-cols-2">
          {otherTools.map((key) => {
            const tool = toolDetails[key];
            const Icon = tool.icon;
            return (
              <article key={key} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                <div className="flex items-center gap-4 border-b border-border bg-gradient-to-br from-primary/10 via-card to-secondary/10 p-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-primary/10 bg-white/90 text-primary shadow-sm">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Auto Seedance tool</p>
                    <h3 className="mt-1 font-display text-lg font-bold">{tool.title}</h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="flex-1 text-sm leading-6 text-muted-foreground">{tool.description}</p>
                  <Link to={tool.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3">
                    Explore {tool.title} <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="related-blog-heading">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Learn and improve</p>
            <h2 id="related-blog-heading" className="mt-2 font-display text-2xl font-bold md:text-3xl">Latest guides and tutorials</h2>
            <p className="mt-3 leading-7 text-muted-foreground">Read practical tutorials, prompt guides, and tool explainers selected for this creative workflow.</p>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">View all blogs <ArrowRight className="size-4" /></Link>
        </div>
        {isError ? (
          <p className="rounded-xl border border-border p-5 text-sm text-muted-foreground">Blog articles are temporarily unavailable. Visit the blog to browse all guides.</p>
        ) : relatedPosts.length > 0 ? (
          <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((post, index) => <PostCard key={post._id} post={post} priority={index === 0} />)}
          </div>
        ) : (
          <p className="rounded-xl border border-border p-5 text-sm text-muted-foreground">New guides for this tool will appear here as relevant articles are published.</p>
        )}
      </section>
    </div>
  );
}
