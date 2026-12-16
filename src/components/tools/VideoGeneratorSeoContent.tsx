import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Camera, Check, Clapperboard, Focus, Image as ImageIcon, Music2, Play, ScanEye, Sparkles, Video } from "lucide-react";
import { PostCard } from "@/components/blog/PostCard";
import { fetchAllPosts, type PostListItem } from "@/lib/sanity";

export const videoGeneratorFaqs = [
  ["What does an AI video generator do?", "It creates a moving video clip from a written description. Depending on the selected mode, reference images, videos, or audio can also guide the result."],
  ["How is this different from an AI reel maker?", "This generator is designed for creating an individual video shot from a prompt or reference media. Reel Studio is a separate workflow for building a longer, multi-scene social video with script, narration, music, and captions."],
  ["How long can a generated clip be?", "The duration control supports clips from 1 to 10 seconds. A short, clearly defined action is usually easier to evaluate than several unrelated events packed into one clip."],
  ["Which resolutions are available?", "Choose 720p HD or 1080p Full HD. The available output may depend on the selected generation provider."],
  ["Which aspect ratios are supported?", "The generator offers 16:9 landscape, 9:16 portrait, and 1:1 square."],
  ["How many credits does generation use?", "The current interface displays a 30-credit estimate per video. Check the estimate and your wallet balance in the generator before submitting."],
  ["Can I add sound to the generated video?", "Yes. The Generate Audio switch requests accompanying AI-generated audio. Turn it off if you plan to add sound separately."],
  ["Can I use my own reference files?", "Reference mode accepts up to 9 images, 3 videos, and 3 audio files. The current upload limit is 50 MB per file. Refer to uploaded assets in your prompt with markers such as [image1], [video1], and [audio1]."],
  ["Why does the result sometimes differ from my prompt?", "Generative video can interpret motion, small objects, text, and physical interactions unpredictably. Simplify the action, provide a useful reference, and review the full clip before using it."],
  ["Can I use generated clips commercially?", "Usage depends on Auto Seedance's current terms, the selected provider's terms, and applicable law. Make sure you have permission to use any uploaded references, logos, music, or people."],
];

function getVideoRelatedPosts(posts: PostListItem[]) {
  const terms = ["video", "text to video", "text-to-video", "image to video", "image-to-video", "video prompt", "ai video"];
  const scored = posts.map((post) => {
    const searchable = [post.title, post.excerpt, post.category, ...(post.tags || [])].join(" ").toLowerCase();
    const score = terms.reduce((total, term) => total + (searchable.includes(term) ? 1 : 0), 0);
    return { post, score };
  });
  const relevant = scored.filter(({ score }) => score > 0).sort((a, b) => b.score - a.score);
  return (relevant.length ? relevant : scored).slice(0, 3).map(({ post }) => post);
}

export function VideoGeneratorSeoContent({ initialPosts }: { initialPosts: PostListItem[] }) {
  const { data: posts = [], isLoading, isError } = useQuery({
    queryKey: ["sanity", "posts", "video-generator-guides"],
    queryFn: fetchAllPosts,
    initialData: initialPosts,
    staleTime: 60_000,
  });
  const videoPosts = getVideoRelatedPosts(posts);

  return (
    <article className="mx-auto mt-20 max-w-6xl space-y-20 px-4 pb-20">
      <header className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Auto Seedance video creation guide</p>
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">AI Video Generator: turn a scene description into moving footage</h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">Build a single shot by describing what is in frame, what changes during the shot, and how the camera should move. Generate from text or add reference media, then choose clip length, resolution, frame shape, and optional audio.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="#video-shot-design" className="inline-flex items-center gap-2 rounded-xl btn-gradient px-5 py-3 text-sm font-semibold text-white"><Play className="size-4" /> Explore shot ideas</a>
          <a href="#video-workflow" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold hover:bg-muted">Generation workflow <ArrowRight className="size-4" /></a>
        </div>
      </header>

      <section id="video-shot-design" className="scroll-mt-24">
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Think in shots, not scenes</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Four ways to direct a short AI video shot</h2>
          <p className="mt-3 leading-7 text-muted-foreground">A strong generation brief gives the model one visible subject, one main movement, and a camera instruction that can happen within the selected duration. Use these shot types as starting points for your own prompts.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { icon: Camera, title: "Establishing movement", detail: "Reveal the scale of a place with a controlled aerial drift or a slow forward camera move. Keep the environment and direction of travel consistent." },
            { icon: Focus, title: "Macro detail", detail: "Bring attention to one small object or surface. Specify the focus area, depth of field, material, and the single detail the camera should reveal." },
            { icon: Clapperboard, title: "Product motion", detail: "Show one deliberate movement such as a rotating object, opening lid, flowing liquid, or moving light reflection. Keep the product design stable." },
            { icon: ScanEye, title: "Process demonstration", detail: "Capture one understandable step in a physical process. Describe the starting state, the action, and what should be visible at the end." },
          ].map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></span>
              <div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Plan the motion</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">What should happen during those few seconds?</h2>
          <p className="mt-4 leading-7 text-muted-foreground">The duration is short, so decide what changes from the first frame to the last. A prompt becomes easier to follow when the movement has a clear beginning, direction, and finish.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["Starting frame", "Name the subject's position, visible surroundings, and the composition at the beginning."],
            ["Main action", "Describe one observable action such as turning, opening, pouring, passing, or approaching."],
            ["Camera behavior", "Choose a static frame, slow push-in, pull-back, pan, tilt, or tracking move. Avoid conflicting camera directions."],
            ["End state", "Explain what the viewer should see when the movement finishes. This helps keep the shot purposeful."],
            ["Light and material", "Mention practical light sources, reflections, texture, weather, or surface details that matter to the image."],
            ["Visual continuity", "Keep the subject, location, and time of day consistent unless a transformation is the point of the shot."],
          ].map(([title, description]) => (
            <div key={title} className="rounded-xl border border-border bg-card p-4"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p></div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-7 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Generator controls</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Choose the output before you generate</h2><p className="mt-3 leading-7 text-muted-foreground">The controls affect the shape and presentation of the generated clip. Match them to where the footage will be viewed and check the displayed estimate before submitting.</p></div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Sparkles, title: "Text-to-video", text: "Describe a scene in natural language. Focus on visible details and a single coherent action." },
            { icon: ImageIcon, title: "Reference-to-video", text: "Add up to 9 images, 3 videos, and 3 audio files to provide visual or sound context. Reference uploads are limited to 50 MB per file." },
            { icon: Video, title: "1–10 second duration", text: "Set the length to give the requested movement enough time without asking for a complete multi-part story." },
            { icon: ScanEye, title: "720p or 1080p", text: "Choose HD or Full HD output based on the intended use and the available generation options." },
            { icon: Clapperboard, title: "Three frame shapes", text: "Select 16:9 landscape, 9:16 portrait, or 1:1 square to match the destination canvas." },
            { icon: Music2, title: "Optional generated audio", text: "Enable Generate Audio for accompanying sound, or disable it when audio will be handled in a separate edit." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-5"><span className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></span><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></div>
          ))}
        </div>
      </section>

      <section id="video-workflow" className="scroll-mt-24">
        <div className="mb-7 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">From brief to clip</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">How to use the AI Video Generator</h2><p className="mt-3 leading-7 text-muted-foreground">Follow this focused workflow when creating a shot from a prompt or reference files.</p></div>
        <ol className="grid gap-4 md:grid-cols-2">
          {[
            ["01", "Choose text or reference mode", "Use Text to Video for a written brief. Choose Reference to Video when you have images, footage, or audio that should guide the generation."],
            ["02", "Describe the visible shot", "State the subject, location, starting composition, main movement, and the visual details that must remain consistent."],
            ["03", "Add reference assets if needed", "Upload only files that contribute useful information. Mention each one in the prompt with its matching marker, such as [image1] or [video1]."],
            ["04", "Set duration and framing", "Choose 1–10 seconds, 720p or 1080p, and the aspect ratio that matches the final placement."],
            ["05", "Decide on generated audio", "Turn Generate Audio on or off, then review the displayed credit estimate and your available wallet balance."],
            ["06", "Generate and inspect the result", "Watch the entire clip. Check subject consistency, movement, camera behavior, sound, and unwanted artifacts before downloading."],
          ].map(([number, title, description]) => (
            <li key={number} className="flex gap-4 rounded-2xl border border-border bg-card p-5"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">{number}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p></div></li>
          ))}
        </ol>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Prompt structure</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">A practical formula for text-to-video prompts</h2><p className="mt-3 leading-7 text-muted-foreground">Use a simple order so the important visual information is easy to understand. You do not need to add every detail to every prompt; include only what changes the shot.</p><ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">{["Subject and its visible characteristics","Location, background, and time of day","One physical action or movement","Camera angle and movement","Lighting, texture, and visual treatment","What should remain stable or be avoided"].map((item) => <li key={item} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" />{item}</li>)}</ul></div>
        <div className="rounded-2xl border border-border bg-muted/30 p-6"><p className="text-xs font-semibold uppercase tracking-wide text-primary">Original text-to-video sample</p><h3 className="mt-2 text-lg font-semibold">Precision watch mechanism</h3><p className="mt-4 rounded-xl border border-border bg-card p-4 text-sm leading-7 text-muted-foreground">Create an 8-second macro video of a precision mechanical watch movement operating on a dark workbench. Begin with a sharp close-up of the balance wheel, then make a slow, steady camera slide across the exposed brass gears as they rotate in sync. Cool directional workshop light catches the brushed metal edges, with shallow depth of field and realistic mechanical motion. Keep the mechanism's layout consistent throughout the shot. No hands, no extra objects, no labels, and no on-screen text.</p><p className="mt-3 text-xs leading-5 text-muted-foreground">This sample is written for one continuous product-detail shot. If you need a specific watch design, upload a clear reference image and check that the generated mechanism retains its important features.</p></div>
      </section>

      <section><div className="mb-7 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Review before use</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">AI video quality checklist</h2></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[
        ["Subject stability", "Does the subject retain its shape, color, and important details?"],
        ["Motion quality", "Does the action move naturally without sudden jumps or unwanted deformation?"],
        ["Camera direction", "Does the camera move as requested and keep the important subject in frame?"],
        ["Technical finish", "Check resolution, crop, flicker, visual artifacts, and generated audio."],
      ].map(([title, description]) => <div key={title} className="rounded-xl border border-border bg-card p-4"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p></div>)}</div></section>

      <section><div className="mb-7 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Questions and answers</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">AI Video Generator FAQs</h2></div><div className="space-y-2">{videoGeneratorFaqs.map(([question, answer]) => <details key={question} className="group rounded-xl border border-border bg-card p-5"><summary className="cursor-pointer list-none pr-6 font-semibold">{question}<span className="float-right text-primary transition group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{answer}</p></details>)}</div></section>

      <section aria-labelledby="video-blog-heading">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Learn and improve</p><h2 id="video-blog-heading" className="mt-2 font-display text-2xl font-bold md:text-3xl">AI video tutorials and prompt guides</h2><p className="mt-3 leading-7 text-muted-foreground">Explore practical articles related to video generation, prompt writing, visual direction, and the tools used in an AI video workflow.</p></div><Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Visit the blog <ArrowRight className="size-4" /></Link></div>
        {isLoading ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="h-80 animate-pulse rounded-2xl border border-border bg-card" />)}</div> : isError ? <p className="rounded-xl border border-border p-5 text-sm text-muted-foreground">Blog articles are temporarily unavailable. Visit the Auto Seedance blog to browse all guides.</p> : videoPosts.length > 0 ? <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">{videoPosts.map((post, index) => <PostCard key={post._id} post={post} priority={index === 0} />)}</div> : <p className="rounded-xl border border-border p-5 text-sm text-muted-foreground">New video guides will appear here as they are published.</p>}
      </section>

      <section className="rounded-3xl border border-border bg-muted/30 p-7 md:p-10">
        <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">More AI tools</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Create the other assets in your workflow</h2><p className="mt-3 leading-7 text-muted-foreground">Use the image tool to prepare visual assets, or switch to Reel Studio when your project needs a multi-scene social video with narration and captions.</p></div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link to="/tools/image" className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 text-sm font-semibold transition-colors hover:border-primary/50"><span><span className="block">AI Image Generator</span><span className="mt-1 block text-xs font-normal text-muted-foreground">Create images and visual references for your projects.</span></span><ArrowRight className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" /></Link>
          <Link to="/tools/reel-studio" className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 text-sm font-semibold transition-colors hover:border-primary/50"><span><span className="block">AI Reel Studio</span><span className="mt-1 block text-xs font-normal text-muted-foreground">Build multi-scene short videos with script, voice, music, and captions.</span></span><ArrowRight className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" /></Link>
        </div>
      </section>
    </article>
  );
}
