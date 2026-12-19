import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clapperboard, Film, Image as ImageIcon, Music2, Play, Sparkles, Video } from "lucide-react";

const examples = [
  { number: "01", title: "Ancient City at Golden Hour", type: "Cinematic history / documentary", prompt: "A sweeping aerial establishing shot of an ancient stone city at golden hour, warm atmospheric haze, realistic weathered architecture, slow controlled camera movement, historically grounded details, cinematic documentary photography.", poster: "https://images.pexels.com/videos/30414468/4k-aerial-aerial-by-drone-aerial-photography-ancient-architecture-30414468.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=900", source: "https://www.pexels.com/video/drone-view-of-ancient-roman-amphitheater-ruins-30768967/" },
  { number: "02", title: "Premium Product Reveal", type: "Product advertising / commercial", prompt: "A premium wireless audio product displayed on a clean sculptural surface, controlled studio lighting, elegant reflections, a slow cinematic push-in, crisp material detail, minimal luxury advertising aesthetic.", poster: "https://images.pexels.com/videos/8551814/pexels-photo-8551814.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=900", source: "https://www.pexels.com/video/a-woman-wearing-wireless-headphones-8551818/" },
  { number: "03", title: "Skincare Texture Close-up", type: "Beauty / product film", prompt: "A skincare serum bottle in a bright minimal studio, soft diffused daylight, macro detail of glass and liquid texture, gentle camera slide, refined neutral palette, premium beauty campaign look.", poster: "https://images.pexels.com/videos/7305131/adult-aid-bottle-chemistry-7305131.jpeg?auto=compress&dpr=1&h=750&w=900", source: "https://www.pexels.com/video/a-woman-holding-a-bottle-of-serum-7305131/" },
  { number: "04", title: "Creator Presenter Shot", type: "Talking-head / creator content", prompt: "A confident presenter speaking directly to camera in a tidy modern creator studio, natural soft key light, medium close-up composition, subtle camera movement, authentic editorial look, uncluttered background.", poster: "https://images.pexels.com/videos/6324569/pexels-photo-6324569.jpeg?auto=compress&dpr=1&h=750&w=900", source: "https://www.pexels.com/video/man-recording-himself-6324569/" },
];

const faqs = [
  ["What is an AI video generator?", "An AI video generator creates moving footage from a written prompt and, where supported, reference images, videos, or audio. Auto Seedance lets you describe a scene, choose output settings, and submit a generation."],
  ["How do I create a video with Auto Seedance?", "Write a clear scene prompt, choose text or reference mode, set duration, resolution and aspect ratio, decide whether to generate audio, then start generation. Review the result before downloading or publishing."],
  ["How long can a generated video be?", "The current duration control supports short clips from 1 to 10 seconds. Choose a length that fits the action and camera movement described in your prompt."],
  ["Which video resolutions are available?", "The interface offers 720p HD and 1080p Full HD. Higher resolution can affect generation cost or availability depending on the selected provider."],
  ["Which aspect ratios can I choose?", "Choose 16:9 landscape, 9:16 portrait, or 1:1 square. Match the ratio to the placement where the clip will appear."],
  ["How many credits does a video cost?", "The current interface displays a 30-credit estimate per video. Check the estimate and your wallet balance in the tool before starting because provider settings and product pricing can change."],
  ["Can I generate audio with my video?", "The Generate Audio control can request AI-generated audio alongside the video. You can switch it off when you plan to add narration, music, or sound design separately."],
  ["Can I upload reference images, videos, and audio?", "Reference mode supports up to 9 images, 3 videos, and 3 audio tracks. The current upload control has a 50 MB per-file limit. Use the prompt markers such as [image1], [video1], or [audio1] to refer to uploaded assets."],
  ["How do I write a better text-to-video prompt?", "Describe one main subject and action, the setting, lighting, visual style, shot size, camera movement, and mood. Keep the action physically clear and avoid combining several unrelated shots in one prompt."],
  ["Can I create vertical videos for Reels and Shorts?", "Yes. Select 9:16 portrait for vertical placements such as Instagram Reels, TikTok, and YouTube Shorts. Check safe areas and framing before publishing."],
  ["Are generated videos always accurate?", "No. AI footage can contain distorted details, inconsistent objects, unexpected text, or motion that differs from the prompt. Review the complete clip and regenerate or refine the prompt when needed."],
  ["Can I use generated videos commercially?", "Permitted use depends on Auto Seedance's current terms, the selected model provider's terms, and applicable law. Make sure you have rights to uploaded reference media, logos, music, and identifiable people."],
];

export function VideoGeneratorSeoContent() {
  return (
    <article className="mx-auto mt-20 max-w-6xl space-y-20 px-4 pb-20">
      <section className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Auto Seedance creator guide</p>
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">AI Video Generator: create cinematic videos from text and reference media</h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">Auto Seedance AI Video Generator turns a written scene description into a short video clip. Define the subject, action, camera, and atmosphere, then choose duration, resolution, aspect ratio, and optional generated audio. You can also guide supported generations with your own reference images, videos, and audio.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="#video-examples" className="inline-flex items-center gap-2 rounded-xl btn-gradient px-5 py-3 text-sm font-semibold text-white"><Play className="size-4" /> Explore video concepts</a>
          <a href="#video-how-to" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold hover:bg-muted">How it works <ArrowRight className="size-4" /></a>
        </div>
      </section>

      <section id="video-examples" className="scroll-mt-24">
        <div className="mb-7 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Creative directions</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Four video concepts to explore different visual styles</h2><p className="mt-3 leading-7 text-muted-foreground">These examples show how a focused prompt can shape different kinds of short video: documentary atmosphere, product advertising, beauty visuals, and presenter-led content.</p></div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {examples.map((item) => <article key={item.number} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <a href={item.source} target="_blank" rel="noreferrer" className="relative block aspect-[9/14] overflow-hidden bg-muted" aria-label={`View footage source for ${item.title}`}>
              <img src={item.poster} alt={`${item.title} visual reference`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
              <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white">{item.number}</span><span className="absolute bottom-3 right-3 inline-flex size-11 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-lg"><Play className="ml-0.5 size-4 fill-current"/></span><span className="absolute bottom-3 left-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] text-white">Footage reference</span>
            </a>
            <div className="space-y-3 p-4"><div><p className="text-[11px] font-semibold uppercase tracking-wide text-primary">{item.type}</p><h3 className="mt-1 font-semibold leading-snug">{item.title}</h3></div><p className="text-sm leading-6 text-muted-foreground">{item.prompt}</p><a href={item.source} target="_blank" rel="noreferrer" className="text-xs underline underline-offset-2">View footage source</a></div>
          </article>)}
        </div>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">The cards use third-party Pexels footage as visual references, not videos generated by Auto Seedance. They illustrate creative directions and are not demonstrations of model output.</p>
      </section>

      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Made for different projects</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">What can you create with text-to-video AI?</h2><p className="mt-4 leading-7 text-muted-foreground">Start with the job the clip needs to do. A product reveal needs controlled composition; a documentary shot needs atmosphere and believable detail; a social clip needs a clear subject that reads quickly on a phone.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">{[
          ["Product ads and launches","Create short product reveals, feature highlights, packaging shots, and campaign visuals."],
          ["Historical and documentary scenes","Visualize places, environments, and atmospheric establishing shots for narrated explainers."],
          ["Beauty and lifestyle visuals","Build clean product imagery, routine scenes, and mood-led campaign footage."],
          ["Social media clips","Generate vertical or square clips for short-form posts, stories, and social campaigns."],
          ["Education and explainers","Illustrate a process, concept, or topic with a single focused visual scene."],
          ["Creative storyboarding","Explore shot ideas, environments, and visual directions before a larger production."]
        ].map(([title,desc])=><div key={title} className="rounded-xl border border-border bg-card p-4"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{desc}</p></div>)}</div>
      </section>

      <section>
        <div className="mb-7 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Inside the generator</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">Video settings that shape the result</h2><p className="mt-3 leading-7 text-muted-foreground">Choose settings to match the destination and complexity of your shot. The available options are shown directly in the generator above.</p></div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[
          {icon:Sparkles,title:"Text-to-video prompts",text:"Describe a subject, action, location, lighting, camera framing, movement, and visual mood in a single coherent scene."},
          {icon:ImageIcon,title:"Reference media",text:"Guide supported generations with up to 9 reference images, 3 reference videos, and 3 audio tracks. Use the matching [image1], [video1], and [audio1] markers in your prompt."},
          {icon:Film,title:"1–10 second clips",text:"Choose a short duration that gives the subject enough time to perform one clear action without overloading the shot."},
          {icon:Video,title:"720p and 1080p",text:"Select HD or Full HD output. Consider the intended platform, detail level, and displayed credit estimate."},
          {icon:Clapperboard,title:"Three aspect ratios",text:"Use 16:9 for landscape, 9:16 for vertical short-form content, or 1:1 for square social placements."},
          {icon:Music2,title:"Optional generated audio",text:"Enable Generate Audio when you want the model to create accompanying sound. Turn it off if you plan to add audio separately."},
        ].map(({icon:Icon,title,text})=><div key={title} className="rounded-2xl border border-border bg-card p-5"><span className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5"/></span><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></div>)}</div>
      </section>

      <section id="video-how-to" className="scroll-mt-24">
        <div className="mb-7 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Step-by-step workflow</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">How to generate an AI video with Auto Seedance</h2><p className="mt-3 leading-7 text-muted-foreground">A repeatable process helps you get from an initial idea to a clip you can evaluate and refine.</p></div>
        <ol className="grid gap-4 md:grid-cols-2">{[
          ["01","Define the shot","Decide what the viewer should see and what the subject should do. Keep the clip focused on one main action."],
          ["02","Write the prompt","Add the setting, time of day, lighting, visual style, shot size, and camera movement. Be specific without adding conflicting directions."],
          ["03","Choose the output","Set a duration from 1 to 10 seconds, select 720p or 1080p, and choose 16:9, 9:16, or 1:1."],
          ["04","Add reference media if useful","Switch to reference mode and upload the relevant image, video, or audio assets. Mention each asset with its supported prompt marker."],
          ["05","Set audio and check credits","Decide whether to enable generated audio. Review the displayed credit estimate and your available balance before starting."],
          ["06","Generate and inspect","Check motion, subject details, framing, audio, and any unexpected artifacts. Refine the prompt or references when the result misses the brief."],
        ].map(([n,title,desc])=><li key={n} className="flex gap-4 rounded-2xl border border-border bg-card p-5"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">{n}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{desc}</p></div></li>)}</ol>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Prompt writing</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">How to write a strong text-to-video prompt</h2><p className="mt-3 leading-7 text-muted-foreground">Video prompts work best when they describe a visible action rather than a collection of abstract adjectives. Give the model a subject, a place, and a camera plan it can represent within a few seconds.</p><ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">{["Name one main subject and one visible action.","Describe the environment, time, weather, and lighting.","Specify shot size and camera movement only when they matter.","Use concrete visual details instead of vague quality words.","Avoid multiple scene changes in a very short clip.","Review generated text, faces, hands, logos, and physical details before publishing."].map(x=><li key={x} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-primary"/>{x}</li>)}</ul></div>
        <div className="rounded-2xl border border-border bg-muted/30 p-6"><p className="text-xs font-semibold uppercase tracking-wide text-primary">Example prompt</p><h3 className="mt-2 text-lg font-semibold">Cinematic product reveal</h3><p className="mt-4 rounded-xl border border-border bg-card p-4 text-sm leading-7 text-muted-foreground">Create a 6-second cinematic product shot of a premium wireless headphone set resting on a dark stone display. A slow camera push-in reveals the brushed metal details as a narrow strip of soft studio light moves across the surface. Keep the product centered, preserve its shape and proportions, use a deep charcoal background, realistic materials, controlled reflections, and no extra text or logos.</p><p className="mt-3 text-xs leading-5 text-muted-foreground">If the product's exact design matters, provide a clear reference image and inspect the output for changes to its shape, branding, and small details.</p></div>
      </section>

      <section><div className="mb-7 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Before you publish</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">A practical AI video quality checklist</h2></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[
        ["Subject consistency","Does the main subject remain recognizable and keep the expected shape throughout the clip?"],
        ["Motion and physics","Do movement, object contact, and camera motion look plausible?"],
        ["Composition","Is the subject visible and correctly framed for the selected aspect ratio?"],
        ["Sound and artifacts","Check generated audio, unwanted noise, flicker, distorted details, and unexpected text."]
      ].map(([t,d])=><div key={t} className="rounded-xl border border-border bg-card p-4"><h3 className="font-semibold">{t}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{d}</p></div>)}</div></section>

      <section><div className="mb-7 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Frequently asked questions</p><h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">AI Video Generator FAQs</h2></div><div className="space-y-2">{faqs.map(([q,a])=><details key={q} className="group rounded-xl border border-border bg-card p-5"><summary className="cursor-pointer list-none pr-6 font-semibold">{q}<span className="float-right text-primary transition group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{a}</p></details>)}</div></section>

      
<section className="rounded-3xl border border-border bg-muted/30 p-7 md:p-10">
  <div className="max-w-3xl">
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
      Explore more creator tools
    </p>
    <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
      Build your content workflow with Auto Seedance
    </h2>
    <p className="mt-3 leading-7 text-muted-foreground">
      Create supporting visuals and short-form edits with the other tools in the Auto Seedance workspace.
    </p>
  </div>

  <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <Link to="/tools/image" className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-sm font-semibold hover:border-primary/50">
      AI Image Generator <ArrowRight className="size-4 text-primary" />
    </Link>

    <Link to="/tools/reel-studio" className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-sm font-semibold hover:border-primary/50">
      AI Reel Studio <ArrowRight className="size-4 text-primary" />
    </Link>

    <Link to="/how-we-test-ai-video-tools" className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-sm font-semibold hover:border-primary/50">
      How We Test AI Video Tools <ArrowRight className="size-4 text-primary" />
    </Link>

    <Link to="/blog" className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-sm font-semibold hover:border-primary/50">
      Creator Guides & Blogs <ArrowRight className="size-4 text-primary" />
    </Link>
  </div>
</section>

    </article>
  );
}
