import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight, BadgeCheck, Captions, Check, Clapperboard,
  Film, Image as ImageIcon, Lightbulb, Mic2, Music2, Play, Sparkles, Video,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { PostListItem } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity";

const sampleReels = [
  {
    number: "01",
    title: "Ancient Rome: A History Hook",
    type: "Historical documentary",
    niche: "Documentary",
    style: "Cinematic Realistic",
    duration: "10-second concept",
    description: "A dramatic history opener built around ancient amphitheater architecture, atmospheric pacing, and a concise narration hook about the fall of Rome.",
    poster: "https://images.pexels.com/videos/30414468/4k-aerial-aerial-by-drone-aerial-photography-ancient-architecture-30414468.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=900",
    source: "https://www.pexels.com/video/drone-view-of-ancient-roman-amphitheater-ruins-30768967/",
    creator: "Samir Smier",
  },
  {
    number: "02",
    title: "Wireless Headphones: Quick Review",
    type: "Product review / UGC direction",
    niche: "Product/Ad",
    style: "UGC Style",
    duration: "10-second concept",
    description: "A creator-friendly product angle showing the headphones in everyday use, with room for a clear benefit and a short call to action.",
    poster: "https://images.pexels.com/videos/8551814/pexels-photo-8551814.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=900",
    source: "https://www.pexels.com/video/a-woman-wearing-wireless-headphones-8551818/",
    creator: "Liliana Drew",
  },
  {
    number: "03",
    title: "A Simple Skincare Moment",
    type: "Beauty / product campaign",
    niche: "Product/Ad",
    style: "Cinematic Realistic",
    duration: "10-second concept",
    description: "A clean beauty visual direction for a serum or skincare brand, designed around close-up product detail and a calm, polished mood.",
    poster: "https://images.pexels.com/videos/7305131/adult-aid-bottle-chemistry-7305131.jpeg?auto=compress&dpr=1&h=750&w=900",
    source: "https://www.pexels.com/video/a-woman-holding-a-bottle-of-serum-7305131/",
    creator: "Kaboompics",
  },
  {
    number: "04",
    title: "AI Creator Tips: On-Camera Presenter",
    type: "Avatar / presenter direction",
    niche: "Tech / Educational",
    style: "Cinematic Realistic",
    duration: "10-second concept",
    description: "A talking-head style reference for an educational reel, with a direct opening line, presenter framing, and readable captions.",
    poster: "https://images.pexels.com/videos/6324569/pexels-photo-6324569.jpeg?auto=compress&dpr=1&h=750&w=900",
    source: "https://www.pexels.com/video/man-recording-himself-6324569/",
    creator: "Vanessa Garcia",
  },
];

const faqs = [
  {
    question: "What is an AI reel generator?",
    answer: "An AI reel generator helps turn a written idea into a short-form video. Auto Seedance Reel Studio structures an idea into a script and scenes, then provides a workflow for generating clips, adding narration and captions, assembling the result, and exporting a finished reel.",
  },
  {
    question: "How do I create a reel with Auto Seedance?",
    answer: "Enter a clear video idea, choose a niche and length, select a visual style, aspect ratio, model, and quality mode, then configure voiceover, music, and captions. Generate and review the script before approving the video generation step.",
  },
  {
    question: "Can I create Instagram Reels and YouTube Shorts?",
    answer: "The 9:16 portrait option is designed for vertical short-form placements such as Instagram Reels, TikTok, and YouTube Shorts. Review the final crop and platform requirements before publishing.",
  },
  {
    question: "Can I create landscape videos too?",
    answer: "Yes. Reel Studio offers both 9:16 portrait and 16:9 landscape aspect ratios. Choose the format that matches where you plan to publish the video.",
  },
  {
    question: "Which AI video models are available?",
    answer: "The current model selector lists Wan 2.5 / 2.6, Kling 1.6 / 2.6, Veo 3, and Seedance 2.0. Availability can depend on the selected workflow and provider configuration.",
  },
  {
    question: "Can I add an AI voiceover and background music?",
    answer: "You can enable AI-generated narration and optionally add a mood-matching background soundtrack. The available voice and music controls are shown in the Reel Studio interface.",
  },
  {
    question: "Can I add subtitles to my reel?",
    answer: "Auto Captions can burn subtitles into the reel in sync with the voiceover. Available caption choices include Karaoke Word-Highlight, Simple Subtitle, and None.",
  },
  {
    question: "Can I keep a character or brand look consistent?",
    answer: "The optional Character / Branding reference-image input can guide the visual direction. Reference images can help, but exact identity or frame-to-frame consistency is not guaranteed.",
  },
  {
    question: "How much does an AI reel cost?",
    answer: "The cost estimate changes with the selected length, quality mode, voiceover, and captions. The interface displays the estimated credit total before you generate. Credits are deducted when generation starts, and the interface states that failed generations are refunded automatically.",
  },
  {
    question: "How long can a generated reel be?",
    answer: "The current Reel Studio length choices are 30, 60, and 90 seconds. The sample concepts below are short creative examples, not a promise that every generated scene or final export will have the same duration.",
  },
  {
    question: "Can I use the generated videos commercially?",
    answer: "Permitted use depends on the applicable Auto Seedance terms, the selected model provider's terms, and applicable law. Review those terms and confirm that you have rights to any reference images, logos, voices, or other materials you upload.",
  },
  {
    question: "Does AI generation always produce perfect results?",
    answer: "No. Generated footage may contain visual inconsistencies, inaccurate details, unexpected text, or changes between scenes. Review the script and finished video carefully, then adjust the prompt or scene direction before publishing.",
  },
];

export function ReelStudioSeoContent({ latestPosts }: { latestPosts: PostListItem[] }) {
  return (
    <article className="mx-auto mt-20 max-w-6xl space-y-20 px-4 pb-20">
      <section className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Auto Seedance creator guide</p>
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">AI Reel Generator: create short videos from ideas, stories, and products</h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
          Auto Seedance Reel Studio turns a video idea into a structured short-form production workflow. Shape the script, choose the visual direction and AI model, generate scenes, add narration and captions, and review the assembled video before you publish.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="#reel-examples" className="inline-flex items-center gap-2 rounded-xl btn-gradient px-5 py-3 text-sm font-semibold text-white"><Play className="size-4" /> Explore reel examples</a>
          <a href="#how-to-create" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold hover:bg-muted">How it works <ArrowRight className="size-4" /></a>
        </div>
      </section>

      <section id="reel-examples" className="scroll-mt-24">
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Creative directions</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Four reel concepts to inspire your next video</h2>
          <p className="mt-3 leading-7 text-muted-foreground">Explore different formats creators can build with the Reel Studio workflow, from documentary storytelling to product-led and presenter-style content.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {sampleReels.map((reel) => (
            <article key={reel.number} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <a href={reel.source} target="_blank" rel="noreferrer" aria-label={`View source video for ${reel.title}`} className="relative block aspect-[9/14] overflow-hidden bg-muted">
                <img src={reel.poster} alt={`${reel.title} visual reference`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">{reel.number}</span>
                <span className="absolute bottom-3 right-3 inline-flex size-11 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-lg"><Play className="ml-0.5 size-4 fill-current" /></span>
                <span className="absolute bottom-3 left-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">Visual reference</span>
              </a>
              <div className="space-y-3 p-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">{reel.type}</p>
                  <h3 className="mt-1 font-semibold leading-snug">{reel.title}</h3>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">{reel.description}</p>
                <dl className="grid grid-cols-2 gap-2 border-t border-border pt-3 text-xs">
                  <div><dt className="text-muted-foreground">Niche</dt><dd className="mt-1 font-medium">{reel.niche}</dd></div>
                  <div><dt className="text-muted-foreground">Style</dt><dd className="mt-1 font-medium">{reel.style}</dd></div>
                  <div><dt className="text-muted-foreground">Target format</dt><dd className="mt-1 font-medium">9:16 vertical</dd></div>
                  <div><dt className="text-muted-foreground">Concept length</dt><dd className="mt-1 font-medium">{reel.duration}</dd></div>
                </dl>
                <p className="text-[11px] text-muted-foreground">Reference footage by {reel.creator}. <a className="underline underline-offset-2 hover:text-foreground" href={reel.source} target="_blank" rel="noreferrer">View source on Pexels</a>.</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">These cards are creative references using free-to-use Pexels footage, not finished videos generated by Auto Seedance. Use them to understand the subject and format; create your own reel in the tool above.</p>
      </section>

      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">One workflow, multiple formats</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">What you can create with an AI reel maker</h2>
          <p className="mt-4 leading-7 text-muted-foreground">A useful reel starts with a clear audience and one central message. Choose a format that fits the story, then match its visuals, pacing, narration, and captions to the intended viewer.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["Historical documentaries", "Turn a historical event, place, or turning point into a concise narrated explainer."],
            ["Product reviews and UGC ads", "Show a product in context, explain one useful benefit, and close with a clear next step."],
            ["Beauty and skincare reels", "Build a polished product story around texture, routine, packaging, and brand mood."],
            ["AI avatar and presenter videos", "Use a presenter-led structure for tutorials, explainers, announcements, and creator updates."],
            ["Educational explainers", "Break a lesson or technical idea into scenes with a clear voiceover and readable subtitles."],
            ["Motivational stories", "Pair a focused message with visual progression, music mood, and concise narration."],
          ].map(([title, description]) => (
            <div key={title} className="rounded-xl border border-border bg-card p-4">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Inside Reel Studio</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Tools and controls for shaping your reel</h2>
          <p className="mt-3 leading-7 text-muted-foreground">The current interface combines creative direction and production settings in one place. Choose only the controls that support the result you want.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Lightbulb, title: "Core idea and 12 niches", text: "Start with a prompt and choose Educational, Documentary, Real Stories, Entertainment, Finance, Sports, Cartoon/Kids, Motivational, Product/Ad, Tech, Food, or Travel." },
            { icon: Clapperboard, title: "23 visual styles", text: "Choose 2D Animation, 3D Animation, Anime / Ghibli, Cutout Animation, Claymation, Chibi/Cartoon, Pixel Art / 8-bit, Comic Book, Origami/Paper Craft, Isometric, Cinematic Realistic, Noir, Nature/Documentary, Retro/VHS, Vintage Film, UGC Style, Cyberpunk, Neon/Synthwave, Watercolor/Illustration, Minimalist Flat, Fantasy/Epic, Horror/Dark, or Sketch/Hand-drawn." },
            { icon: Film, title: "Portrait and landscape", text: "Select 9:16 for vertical short-form placements or 16:9 for landscape video layouts." },
            { icon: Sparkles, title: "AI video model choices", text: "The model selector currently lists Wan 2.5/2.6, Kling 1.6/2.6, Veo 3, and Seedance 2.0. Model behavior and availability can vary." },
            { icon: BadgeCheck, title: "Budget or Premium quality", text: "Choose the quality mode that fits your project. Review the credit estimate before starting generation." },
            { icon: ImageIcon, title: "Character and branding reference", text: "Optionally upload a reference image to guide a character or brand look. Results can vary and exact consistency is not guaranteed." },
            { icon: Mic2, title: "AI voiceover", text: "Add generated narration to carry the story, explain a product, or guide viewers through an educational reel." },
            { icon: Music2, title: "Background music", text: "Optionally add a soundtrack and select a mood such as Upbeat, Calm, Dramatic, or Cinematic." },
            { icon: Captions, title: "Auto captions", text: "Burn subtitles in sync with the voiceover using Karaoke Word-Highlight, Simple Subtitle, or no captions." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-5">
              <span className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></span>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-to-create" className="scroll-mt-24">
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Step-by-step</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">How to make an AI reel with Auto Seedance</h2>
          <p className="mt-3 leading-7 text-muted-foreground">Use this sequence to move from a rough idea to a reviewable video. The tool shows the available controls and estimated credits before generation begins.</p>
        </div>
        <ol className="grid gap-4 md:grid-cols-2">
          {[
            ["01", "Write one clear idea", "Describe the subject, audience, key message, tone, and the action you want viewers to take. Keep one main idea per reel."],
            ["02", "Choose a niche and duration", "Select the closest niche and choose 30, 60, or 90 seconds based on how much explanation the idea needs."],
            ["03", "Set the visual direction", "Pick a style, 9:16 or 16:9 aspect ratio, AI model, and Budget or Premium quality mode."],
            ["04", "Configure audio and captions", "Choose whether to add narration, background music, and burned-in subtitles. Select the caption style that suits the pace."],
            ["05", "Generate and review the script", "Inspect the proposed scenes and voiceover before approving video generation. Edit scene descriptions that are vague or visually difficult to render."],
            ["06", "Review, assemble, and export", "Check the generated clips for continuity, readable captions, correct details, and suitable framing. Download only after reviewing the final result."],
          ].map(([number, title, text]) => (
            <li key={number} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">{number}</span>
              <div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Prompt guide</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Write prompts that give scenes a clear direction</h2>
          <p className="mt-3 leading-7 text-muted-foreground">A useful video prompt describes what the viewer should see, how the camera should behave, and what feeling the scene should create. Avoid stacking unrelated actions into one shot.</p>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">
            <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" /> Name one visible subject and one main action.</li>
            <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" /> Describe location, time of day, lighting, and atmosphere.</li>
            <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" /> Specify shot size or camera movement when it matters.</li>
            <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" /> Keep on-screen text short and check it after generation.</li>
            <li className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-primary" /> Use a reference image only when it adds useful identity or brand context.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-muted/30 p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Prompt example</p>
          <h3 className="mt-2 text-lg font-semibold">Historical documentary opening</h3>
          <p className="mt-4 rounded-xl border border-border bg-card p-4 text-sm leading-7 text-muted-foreground">Create a vertical historical documentary opening about the decline of the Roman Empire. Show a wide cinematic view of ancient Roman architecture at dusk, then move into a closer atmospheric shot of weathered stone columns. Use realistic historical textures, warm torchlight, deep shadows, restrained camera movement, and a serious documentary mood. Leave clean space for short subtitles. Avoid modern objects and inaccurate on-screen lettering.</p>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">Treat this as a starting prompt. Verify historical details separately and review generated architecture and costumes before publishing.</p>
        </div>
      </section>

      <section>
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Quality checklist</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Review the reel before publishing</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Story clarity", "Does the opening establish the topic quickly, and does every scene support the main idea?"],
            ["Visual continuity", "Check faces, clothing, products, backgrounds, and object positions across scenes."],
            ["Audio balance", "Make sure narration is understandable and music does not overpower the voice."],
            ["Captions and framing", "Check spelling, timing, safe areas, crop, and mobile readability."],
          ].map(([title, text]) => <div key={title} className="rounded-xl border border-border bg-card p-4"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></div>)}
        </div>
        <p className="mt-5 text-sm leading-7 text-muted-foreground">For Instagram and Facebook placements, check the final 9:16 crop, keep important text inside platform-safe areas, and make sure the audio supports the story. <a href="https://www.facebook.com/business/learn/lessons/create-fb-ig-reels" target="_blank" rel="noreferrer" className="font-medium text-primary underline underline-offset-4">Meta's Reels creative guidance</a> recommends content that grabs attention, maintains interest, and rewards the viewer.</p>
      </section>

      <section>
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Frequently asked questions</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">AI Reel Generator FAQs</h2>
          <p className="mt-3 leading-7 text-muted-foreground">Quick answers about creating, customizing, and exporting short-form videos with Reel Studio.</p>
        </div>
        <div className="divide-y divide-border rounded-2xl border border-border bg-card px-5">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group py-4" open={index === 0}>
              <summary className="cursor-pointer list-none pr-8 font-medium marker:hidden">
                <span className="flex items-center justify-between gap-4">{faq.question}<span className="text-primary transition-transform group-open:rotate-45">+</span></span>
              </summary>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Explore Auto Seedance</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">More AI tools for your content workflow</h2>
          <p className="mt-3 leading-7 text-muted-foreground">Create the visuals, videos, and supporting assets you need for your next project.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="flex flex-col border-border bg-card p-6">
            <ImageIcon className="size-6 text-primary" />
            <h3 className="mt-4 font-display text-lg font-semibold">AI Image Generator</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">Create original images, thumbnails, product visuals, and creative concepts from text prompts or reference images.</p>
            <Button asChild variant="outline" className="mt-5 w-fit"><Link to="/tools/image">Explore image generator <ArrowRight className="ml-2 size-4" /></Link></Button>
          </Card>
          <Card className="flex flex-col border-border bg-card p-6">
            <Video className="size-6 text-primary" />
            <h3 className="mt-4 font-display text-lg font-semibold">AI Video Generator</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">Generate video clips from creative prompts and build visual scenes for your projects.</p>
            <Button asChild variant="outline" className="mt-5 w-fit"><Link to="/tools/video">Explore video generator <ArrowRight className="ml-2 size-4" /></Link></Button>
          </Card>
        </div>
      </section>

      <section>
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Latest from the Auto Seedance blog</p>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">More guides for AI creators</h2>
          <p className="mt-3 leading-7 text-muted-foreground">Explore tutorials, creative ideas, and updates to help plan your next video.</p>
        </div>
        {latestPosts.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-3">
            {latestPosts.slice(0, 3).map((post) => (
              <Card key={post._id} className="overflow-hidden border-border bg-card">
                <Link to="/blog/$slug" params={{ slug: post.slug.current }} className="block">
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
        <Button asChild variant="outline" className="mt-6"><Link to="/blog">Read all posts <ArrowRight className="ml-2 size-4" /></Link></Button>
      </section>

      <section className="rounded-3xl border border-border bg-card p-7 text-center md:p-10">
        <Lightbulb className="mx-auto size-7 text-primary" />
        <h2 className="mt-3 font-display text-2xl md:text-3xl font-bold">Ready to create your next reel?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">Choose your style, write a clear idea, and start building your next short-form video.</p>
        <Button asChild className="mt-6 btn-gradient text-white border-0"><a href="#top">Start creating <ArrowRight className="ml-2 size-4" /></a></Button>
      </section>
    </article>
  );
}
