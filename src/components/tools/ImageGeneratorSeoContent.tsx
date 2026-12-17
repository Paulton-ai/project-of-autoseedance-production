import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PostCard } from "@/components/blog/PostCard";
import { ArrowRight, Image as ImageIcon, Sparkles, WandSparkles, Layers3, Maximize2, Palette, Images, CreditCard, ShieldCheck, Lightbulb, Video, Clapperboard, Presentation, Printer, Camera } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchAllPosts, type PostListItem } from "@/lib/sanity";
import type { LucideIcon } from "lucide-react";

const styles = [
  { name: "Realistic Photo", description: "Photographic lighting, textures and natural detail.", imageUrl: "https://vcercajwtbjbvjhzivjb.supabase.co/storage/v1/object/public/image-style-gallery/realistic-photo.webp" },
  { name: "Digital Illustration", description: "Illustrated scenes with a designed, expressive finish.", imageUrl: "https://vcercajwtbjbvjhzivjb.supabase.co/storage/v1/object/public/image-style-gallery/digital-illustration.webp" },
  { name: "Vector Art", description: "Clean shapes, crisp edges and simplified forms.", imageUrl: "https://vcercajwtbjbvjhzivjb.supabase.co/storage/v1/object/public/image-style-gallery/vector-art.webp" },
  { name: "3D Render", description: "Dimensional objects, materials and studio-style scenes.", imageUrl: "https://vcercajwtbjbvjhzivjb.supabase.co/storage/v1/object/public/image-style-gallery/3d-render.webp" },
  { name: "Anime/Manga", description: "Anime-inspired character and environment styling.", imageUrl: "https://vcercajwtbjbvjhzivjb.supabase.co/storage/v1/object/public/image-style-gallery/anime-manga.webp" },
  { name: "Oil Painting", description: "Painterly texture and traditional fine-art character.", imageUrl: "https://vcercajwtbjbvjhzivjb.supabase.co/storage/v1/object/public/image-style-gallery/oil-painting.webp" },
  { name: "Watercolor", description: "Soft washes, delicate edges and translucent colour.", imageUrl: "https://vcercajwtbjbvjhzivjb.supabase.co/storage/v1/object/public/image-style-gallery/watercolor.webp" },
];

export const imageGeneratorFaqs = [
  ["What is GPT Image 2.5?", "GPT Image 2.5 is OpenAI’s newer image-generation family. Its API includes Flare and Sunburst. Flare is aimed at fast everyday generation, Sunburst at work that needs more detail and tighter control. ChatGPT uses a separate experience called ChatGPT Images 2.5."],
  ["What is the difference between Flare and Sunburst?", "Flare is the quicker, lower-cost option at 6 credits, suited to social graphics and thumbnails. Sunburst costs 10 credits and is meant for polished concepts, detailed layouts and prompts where precision matters."],
  ["Which model should I start with?", "Start with Seedream 4.5 or Flare while you work out your prompt, then move to Sunburst when the idea is clear and you want the most detail."],
  ["How does the AI image generator work?", "You describe the image, or add reference images, and the model generates a new picture that matches your description. It does not copy an existing image."],
  ["Is the AI image generator free?", "Generating uses credits: 5, 6 or 10 per generation depending on the model. Your balance is visible in the top bar after you sign in, and the Generate button shows the cost before you commit."],
  ["What image styles are available?", "Realistic Photo, Digital Illustration, Vector Art, 3D Render, Anime/Manga, Oil Painting and Watercolor."],
  ["Can I use reference images?", "Yes. In Reference to Image mode you can add up to 10 images by upload or URL. They guide the style and composition of the result."],
  ["What sizes are supported?", "Auto 2K, Auto 4K, Square HD, Landscape (4:3) and Portrait."],
  ["Why does text in my image look wrong?", "Image models still struggle with long or complex text. Keep text short and in quotation marks, generate a few versions and check the spelling, or add exact wording afterward in a design tool."],
  ["Can I use generated images commercially?", "It depends on your Auto Seedance plan, the model provider’s terms and the law where you live. Read the current Terms of Service before publishing commercially, and avoid real people’s likenesses, logos and protected characters."],
];

const guides = [
  ["Your first image from text", "Beginner", "Start with one clear subject and one setting, then add light and mood. Generate once, then improve a single detail."],
  ["Pick a model without overthinking", "Beginner", "Draft on Seedream 4.5 or Flare. Keep Sunburst for the final version of a prompt you have already tested."],
  ["Make variations of one idea", "Intermediate", "Keep the prompt, change only the style setting. You will see quickly which look fits."],
  ["Use references well", "Intermediate", "One or two references with a clear instruction work better than ten with none."],
  ["Text inside images", "Intermediate", "Keep it short and in quotation marks, generate a few versions, and check every letter. Add long text later in a design tool."],
  ["Spend credits wisely", "Advanced", "Change one thing at a time, save good prompts, and download results you like right away because outputs are not repeatable."],
];

const featureCards: Array<[LucideIcon, string, string]> = [
  [WandSparkles, "Three image models", "Choose Seedream 4.5, GPT Image 2.5 Flare or GPT Image 2.5 Sunburst."],
  [Palette, "Seven visual styles", "Switch between photo, illustration, vector, 3D, anime, oil painting and watercolor."],
  [Images, "Reference image input", "Add up to 10 reference images by uploading files or using image URLs."],
  [Maximize2, "Five image sizes", "Choose Auto 2K, Auto 4K, Square HD, Landscape (4:3) or Portrait."],
  [ImageIcon, "Detailed prompts", "Write prompts up to 4,000 characters to describe the image you have in mind."],
  [CreditCard, "Know the cost first", "The Generate button displays the credit cost before you start a generation."],
  [Layers3, "Generation queue", "Keep generation attempts together in the queue while you work."],
  [ShieldCheck, "Browser-based workflow", "Use the tool in your browser without installing image-generation software."],
];

const uses: Array<[LucideIcon, string, string]> = [
  [Camera, "Social media and thumbnails", "Test visual ideas before you spend time on a final design."],
  [Sparkles, "Marketing and ad concepts", "Explore campaign directions and product settings before a photo shoot."],
  [ImageIcon, "Art, illustration and concept work", "Compare moods, palettes and characters across styles."],
  [Presentation, "Presentations and business visuals", "Create original illustrations when stock photos feel generic."],
  [Printer, "Posters and print ideas", "Use Auto 4K when you want room to crop or print larger."],
];

function SectionTitle({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return <div className="max-w-3xl mb-8">{eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">{eyebrow}</p>}<h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>{children && <p className="mt-3 text-muted-foreground leading-7">{children}</p>}</div>;
}

function getImageRelatedPosts(posts: PostListItem[]) {
  const terms = ["image", "image generator", "ai image", "image prompt", "text to image", "text-to-image", "gpt image", "seedream", "image editing", "ai art"];
  const scored = posts.map((post) => {
    const searchable = [post.title, post.excerpt, post.category, ...(post.tags || [])].join(" ").toLowerCase();
    const score = terms.reduce((total, term) => total + (searchable.includes(term) ? 1 : 0), 0);
    return { post, score };
  });
  const relevant = scored.filter(({ score }) => score > 0).sort((a, b) => b.score - a.score);
  return (relevant.length ? relevant : scored).slice(0, 3).map(({ post }) => post);
}

export function ImageGeneratorSeoContent({ latestPosts }: { latestPosts: PostListItem[] }) {
  const { data: posts = [], isLoading, isError } = useQuery({
    queryKey: ["sanity", "posts", "image-generator-guides"],
    queryFn: fetchAllPosts,
    initialData: latestPosts,
    staleTime: 60_000,
  });
  const imagePosts = getImageRelatedPosts(posts);

  return (
    <div className="asd-seo mt-16 space-y-20">
      <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-7 md:p-12">
        <div className="absolute -right-16 -top-24 size-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="relative max-w-3xl">
          <p className="text-sm font-semibold text-primary mb-3">Auto Seedance AI Image Studio</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight leading-tight">Three image models, seven styles, one generator</h2>
          <p className="mt-4 text-muted-foreground text-base md:text-lg leading-7">Compare Seedream 4.5, GPT Image 2.5 Flare and GPT Image 2.5 Sunburst without leaving the page.</p>
          <Button asChild className="mt-7 btn-gradient text-white border-0"><a href="#top">Generate an image <ArrowRight className="ml-2 size-4" /></a></Button>
        </div>
      </section>

      <section>
        <SectionTitle eyebrow="AI image generation" title="Turn a simple prompt into a finished image">Describe what you want, or add reference images, and Auto Seedance generates a new picture. You choose the model, the size and the style, then press Generate. Results land in your generation queue so you can compare attempts and keep the best one.</SectionTitle>
        <div className="flex flex-wrap gap-2">{["3 image models", "7 styles", "Up to 10 reference images", "Auto 2K and 4K output", "Prompts up to 4,000 characters"].map((item) => <span key={item} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground">{item}</span>)}</div>
      </section>

      <section>
        <SectionTitle title="How it works">Four steps take you from an idea to an image you can review.</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "Pick a mode", "Choose Text to Image to start from words, or Reference to Image to guide the result with up to 10 pictures."],
            ["02", "Choose a model", "Seedream 4.5 costs 5 credits, GPT Image 2.5 Flare 6 and Sunburst 10. The Generate button shows the cost first."],
            ["03", "Write your prompt", "Name the subject, setting, light, mood and style. A few specific sentences beat a short phrase."],
            ["04", "Generate and refine", "Check the result in your queue. If it is close, change one detail in the prompt and run it again."],
          ].map(([number, title, body]) => <Card key={number} className="border-border bg-card p-5"><span className="text-sm font-bold text-primary">{number}</span><h3 className="mt-3 font-display text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></Card>)}
        </div>
      </section>

      <section>
        <SectionTitle title="Explore the AI image models">There is no single best model. Pick by how much control you need and how many credits you want to spend on this image.</SectionTitle>
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="overflow-hidden border-border bg-card"><div className="h-2 bg-gradient-to-r from-sky-400 to-cyan-300" /><div className="p-6"><p className="text-xs uppercase tracking-wider text-muted-foreground">5 credits / generation</p><h3 className="mt-2 font-display text-xl font-bold">Seedream 4.5</h3><p className="mt-3 text-sm text-muted-foreground leading-6">The existing Auto Seedance image model, a sensible default for drafts and trying many ideas.</p><p className="mt-4 text-sm font-medium">Good for: cheap drafts and trying many ideas</p></div></Card>
          <Card className="overflow-hidden border-border bg-card"><div className="h-2 bg-gradient-to-r from-violet-400 to-fuchsia-300" /><div className="p-6"><p className="text-xs uppercase tracking-wider text-muted-foreground">6 credits / generation</p><h3 className="mt-2 font-display text-xl font-bold">GPT Image 2.5 Flare</h3><p className="mt-3 text-sm text-muted-foreground leading-6">Built for fast, high-quality everyday work such as social graphics, thumbnails and product concepts.</p><p className="mt-4 text-sm font-medium">Good for: social graphics and product concepts</p></div></Card>
          <Card className="overflow-hidden border-border bg-card"><div className="h-2 bg-gradient-to-r from-amber-400 to-orange-300" /><div className="p-6"><p className="text-xs uppercase tracking-wider text-muted-foreground">10 credits / generation</p><h3 className="mt-2 font-display text-xl font-bold">GPT Image 2.5 Sunburst</h3><p className="mt-3 text-sm text-muted-foreground leading-6">Intended for detailed concepts, layouts and prompts that need tighter control.</p><p className="mt-4 text-sm font-medium">Good for: polished concepts and detailed layouts</p></div></Card>
        </div>
        <p className="mt-5 rounded-xl bg-muted/40 p-4 text-sm leading-6 text-muted-foreground">A practical way to spend credits: explore on Seedream 4.5 or Flare, and run the final, tested prompt on Sunburst if the image needs more detail.</p>
      </section>

      <section>
        <SectionTitle title="What you can do with it">Write a prompt, get a picture. Use a structure that works: subject, setting, light, mood, composition and style.</SectionTitle>
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="border-border bg-card p-6"><h3 className="font-display text-lg font-semibold">Start with a specific prompt</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">“A white ceramic cup on a wooden desk beside an open notebook, soft morning light from the left, close-up with a blurred background” gives the model far more to work with than “a coffee cup”. Put the most important thing in the first sentence, describe what you want rather than what you don’t, and change one detail at a time when you iterate.</p></Card>
          <Card className="border-border bg-card p-6"><h3 className="font-display text-lg font-semibold">Same idea, seven visual styles</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">Pick Realistic Photo, Digital Illustration, Vector Art, 3D Render, Anime/Manga, Oil Painting or Watercolor before you generate. Use the prompt for what is in the picture and the style menu for how it looks, so you do not need to repeat “watercolor” five times in the text.</p></Card>
          <Card className="border-border bg-card p-6"><h3 className="font-display text-lg font-semibold">Guide the result with reference images</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">When words are not enough, add up to 10 reference images by uploading files or pasting image URLs. The references guide style and composition, while your prompt still decides the subject. Start with one or two references, say what each is for, and only use images you have the right to use.</p></Card>
          <Card className="border-border bg-card p-6"><h3 className="font-display text-lg font-semibold">Pick the size for where it will be used</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">Auto 2K for everyday use, Auto 4K when you want room to crop or print larger, Square HD for profile pictures and product tiles, Landscape (4:3) for slides and banners, Portrait for phone-first posts and posters. YouTube thumbnails are 16:9, wider than 4:3, so keep text away from the left and right edges and crop afterward.</p></Card>
        </div>
      </section>

      <section>
        <SectionTitle title="See how one prompt looks across seven styles">Every tile uses the same prompt: “A golden retriever in a yellow raincoat walking on a city street.” Only the style setting changes.</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {styles.map((style, index) => <div key={style.name} className="overflow-hidden rounded-2xl border border-border bg-card"><div className="relative aspect-[4/5] bg-muted"><img src={style.imageUrl} alt={`${style.name} AI image style example`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" /><span className="absolute left-3 bottom-3 rounded-full bg-black/65 px-2.5 py-1 text-xs font-medium text-white">{style.name}</span><span className="absolute right-3 top-3 rounded-full bg-black/45 px-2 py-1 text-xs text-white">0{index + 1}</span></div><div className="p-3"><p className="text-xs leading-5 text-muted-foreground">{style.description}</p></div></div>)}
        </div>
      </section>

      <section>
        <SectionTitle title="Create AI images for any project">For anything that must be exact, such as a real label, a logo or a person’s likeness, treat the result as a starting point and finish it in a design tool.</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {uses.map(([Icon, title, body]) => <Card key={title as string} className="border-border bg-card p-5"><Icon className="size-5 text-primary" /><h3 className="mt-3 font-display font-semibold">{title as string}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body as string}</p></Card>)}
          <Card className="border-border bg-muted/40 p-5"><Clapperboard className="size-5 text-primary" /><h3 className="mt-3 font-display font-semibold">Storyboards and mood boards</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Try a scene, a palette or a character look quickly.</p></Card>
        </div>
      </section>

      <section>
        <SectionTitle title="Go beyond a basic image generator">A quick look at the capabilities available in the image workflow.</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {featureCards.map(([Icon, title, body]) => <Card key={title as string} className="border-border bg-card p-4"><Icon className="size-5 text-primary" /><h3 className="mt-3 text-sm font-semibold">{title as string}</h3><p className="mt-1.5 text-xs leading-5 text-muted-foreground">{body as string}</p></Card>)}
        </div>
      </section>

      <section>
        <SectionTitle title="Credits and model comparison">Each generation uses credits. Your balance is shown in the top bar after you sign in.</SectionTitle>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-muted/60"><tr><th className="p-4 font-semibold"> </th><th className="p-4 font-semibold">Seedream 4.5</th><th className="p-4 font-semibold">GPT Image 2.5 Flare</th><th className="p-4 font-semibold">GPT Image 2.5 Sunburst</th></tr></thead>
            <tbody className="divide-y divide-border">
              <tr><th className="p-4 font-medium">Credits per generation</th><td className="p-4">5</td><td className="p-4">6</td><td className="p-4">10</td></tr>
              <tr><th className="p-4 font-medium">Positioning</th><td className="p-4">The existing Auto Seedance image model</td><td className="p-4">Fast, high-quality everyday generation</td><td className="p-4">Higher detail and precision</td></tr>
              <tr><th className="p-4 font-medium">Good for</th><td className="p-4">Cheap drafts and trying many ideas</td><td className="p-4">Social graphics, thumbnails, product concepts</td><td className="p-4">Polished concepts and detailed layouts</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <SectionTitle title="Understand AI image generation">Six quick guides to help you get more useful results from each prompt.</SectionTitle>
        <div className="grid gap-3 md:grid-cols-2">
          {guides.map(([title, level, body]) => <Card key={title} className="border-border bg-card p-5"><div className="flex items-center justify-between gap-3"><h3 className="font-semibold">{title}</h3><span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] text-muted-foreground">{level}</span></div><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></Card>)}
        </div>
      </section>

      <section className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-6 md:p-8">
        <div className="flex items-start gap-3"><ShieldCheck className="mt-1 size-5 shrink-0 text-amber-600" /><div><h2 className="font-display text-xl font-bold">Limitations and responsible use</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">Check before you publish. Text inside images can be misspelled. Hands, small objects, reflections and crowded scenes can be distorted. The same prompt can give different results each time, and references guide the result without copying it exactly. Use it responsibly. Do not use generated images to mislead people, to imitate a real person without consent, or to copy a brand, character or artist’s work. Review images of real people, companies or sensitive subjects carefully, and make sure your use is lawful and appropriate. Read the current Terms of Service before commercial use.</p></div></div>
      </section>

      <section>
        <SectionTitle title="Frequently asked questions">Answers about models, styles, reference images, sizes and credit use.</SectionTitle>
        <div className="divide-y divide-border rounded-2xl border border-border bg-card px-5">
          {imageGeneratorFaqs.map(([question, answer], index) => <details key={question} className="group py-4" open={index === 0}><summary className="cursor-pointer list-none pr-8 font-medium marker:hidden"><span className="flex items-center justify-between gap-4">{question}<span className="text-primary transition-transform group-open:rotate-45">+</span></span></summary><p className="mt-3 max-w-4xl text-sm leading-7 text-muted-foreground">{answer}</p></details>)}
        </div>
      </section>

      <section>
        <SectionTitle title="More Auto Seedance tools">Turn your images into video, or explore other creative tools on Auto Seedance.</SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="flex flex-col border-border bg-card p-6"><Video className="size-6 text-primary" /><h3 className="mt-4 font-display text-lg font-semibold">AI Video Generator</h3><p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">Create video content from text prompts with the Auto Seedance video tool.</p><Button asChild variant="outline" className="mt-5 w-fit"><Link to="/tools/video">Explore video generator <ArrowRight className="ml-2 size-4" /></Link></Button></Card>
          <Card className="flex flex-col border-border bg-card p-6"><Clapperboard className="size-6 text-primary" /><h3 className="mt-4 font-display text-lg font-semibold">AI Reel Studio</h3><p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">Explore the reel creation workflow for short-form video projects.</p><Button asChild variant="outline" className="mt-5 w-fit"><Link to="/tools/reel-studio">Explore Reel Studio <ArrowRight className="ml-2 size-4" /></Link></Button></Card>
        </div>
      </section>

      <section aria-labelledby="image-blog-heading">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Learn and improve</p>
            <h2 id="image-blog-heading" className="mt-2 font-display text-2xl font-bold md:text-3xl">AI image tutorials and prompt guides</h2>
            <p className="mt-3 leading-7 text-muted-foreground">Explore image-generation tutorials, prompt examples, model comparisons, editing techniques, and practical ideas for creating stronger visuals.</p>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Visit the blog <ArrowRight className="size-4" /></Link>
        </div>
        {isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="h-80 animate-pulse rounded-2xl border border-border bg-card" />)}</div>
        ) : isError ? (
          <p className="rounded-xl border border-border p-5 text-sm text-muted-foreground">Blog articles are temporarily unavailable. Visit the Auto Seedance blog to browse all guides.</p>
        ) : imagePosts.length > 0 ? (
          <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">{imagePosts.map((post, index) => <PostCard key={post._id} post={post} priority={index === 0} />)}</div>
        ) : (
          <p className="rounded-xl border border-border p-5 text-sm text-muted-foreground">New image-generation guides will appear here as they are published.</p>
        )}
      </section>

      <section className="rounded-3xl border border-border bg-card p-7 text-center md:p-10">
        <Lightbulb className="mx-auto size-7 text-primary" /><h2 className="mt-3 font-display text-2xl md:text-3xl font-bold">Ready to try your first prompt?</h2><p className="mx-auto mt-3 max-w-2xl text-muted-foreground">Pick a model, write one clear sentence and generate. Refine from there.</p><Button asChild className="mt-6 btn-gradient text-white border-0"><a href="#top">Start generating <ArrowRight className="ml-2 size-4" /></a></Button>
      </section>
    </div>
  );
}
