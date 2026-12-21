import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight, Calculator, CheckCircle2, Film, Image as ImageIcon, Info, Video } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

type Plan = { id: string; name: string; display_name: string | null; price_monthly: number | null; monthly_credits: number };
const FALLBACK: Plan[] = [
  { id: "basic", name: "basic", display_name: "Basic", price_monthly: 10, monthly_credits: 450 },
  { id: "standard", name: "standard", display_name: "Standard", price_monthly: 24.9, monthly_credits: 1600 },
  { id: "pro", name: "pro", display_name: "Pro", price_monthly: 49.9, monthly_credits: 4000 }
];
const RATES = { image: 5, video: 30, reel: 40 };

async function getPlans(): Promise<Plan[]> {
  const { data, error } = await supabase.from("plans").select("id, name, display_name, price_monthly, monthly_credits").eq("is_active", true).neq("name", "free").order("sort_order", { ascending: true });
  return error || !data?.length ? FALLBACK : data as Plan[];
}

export const Route = createFileRoute("/tools/ai-cost-calculator")({
  loader: async () => ({ plans: await getPlans() }),
  component: CalculatorPage,
  head: () => ({
    meta: [
      { title: "Free AI Cost Calculator | Image, Video & Reel Credits — Auto Seedance" },
      { name: "description", content: "Estimate AI image, video and Reel Studio credits with the free Auto Seedance calculator. Choose a plan, adjust quantities and instantly see your monthly credit usage." },
      { name: "keywords", content: "AI cost calculator, AI credit calculator, AI image generation cost, AI video credits, Reel Studio credits" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Free AI Cost Calculator | Auto Seedance" },
      { property: "og:description", content: "Estimate how many AI images, videos and reels fit into your monthly credit plan." },
      { property: "og:url", content: "https://www.autoseedance.site/tools/ai-cost-calculator" }
    ],
    links: [{ rel: "canonical", href: "https://www.autoseedance.site/tools/ai-cost-calculator" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
        { "@type": "Question", name: "How many credits does an AI image use?", acceptedAnswer: { "@type": "Answer", text: "One AI image generation uses 5 credits." } },
        { "@type": "Question", name: "How many credits does an AI video use?", acceptedAnswer: { "@type": "Answer", text: "One AI video generation uses 30 credits." } },
        { "@type": "Question", name: "How many credits does Reel Studio use?", acceptedAnswer: { "@type": "Answer", text: "One Reel Studio project is listed at 40 credits." } }
      ]
    }) }]
  })
});

function CalculatorPage() {
  const { plans: initial } = Route.useLoaderData();
  const [plans, setPlans] = useState<Plan[]>(initial?.length ? initial : FALLBACK);
  const [planId, setPlanId] = useState(initial?.find((p) => p.name.toLowerCase() === "basic")?.id ?? "basic");
  const [images, setImages] = useState(0);
  const [videos, setVideos] = useState(0);
  const [reels, setReels] = useState(0);

  useEffect(() => {
    let active = true;
    getPlans().then((rows) => {
      if (!active) return;
      setPlans(rows);
      setPlanId((current) => rows.some((p) => p.id === current) ? current : (rows.find((p) => p.name.toLowerCase() === "basic")?.id ?? rows[0]?.id ?? "basic"));
    });
    return () => { active = false; };
  }, []);

  const plan = plans.find((p) => p.id === planId) ?? plans[0] ?? FALLBACK[0];
  const credits = Number(plan.monthly_credits) || 0;
  const price = Number(plan.price_monthly) || 0;
  const needed = images * RATES.image + videos * RATES.video + reels * RATES.reel;
  const balance = credits - needed;
  const fits = balance >= 0;
  const valueUsed = credits > 0 ? needed / credits * price : 0;
  const maxByType = useMemo(() => [
    { key: "image", label: "AI images", icon: ImageIcon, rate: RATES.image, count: Math.floor(credits / RATES.image) },
    { key: "video", label: "AI videos", icon: Video, rate: RATES.video, count: Math.floor(credits / RATES.video) },
    { key: "reel", label: "Reel Studio projects", icon: Film, rate: RATES.reel, count: Math.floor(credits / RATES.reel) }
  ], [credits]);

  return <main className="min-h-screen bg-gradient-to-b from-[#fbf8f4] via-[#f4f0f8] to-[#faf6f2] text-foreground">
    <Navbar />
    <section className="relative overflow-hidden px-4 pb-20 pt-36 md:pt-44">
      <div className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="bg-white/75"><Calculator className="mr-1.5 size-3.5 text-primary" />Free creator utility</Badge>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-6xl">AI Image, Video & Reel Cost Calculator</h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">Plan your AI content before you generate. Choose a monthly plan, set the number of images, videos and reels you need, and see your credit total update instantly.</p>
        </header>

        <div className="mt-12 grid gap-7 lg:grid-cols-[1.1fr_.9fr]">
          <Card className="border-border bg-white/85 p-5 shadow-sm backdrop-blur md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">01 · Choose your plan</p><h2 className="mt-2 font-display text-2xl font-bold">What plan are you considering?</h2></div>
              <Link to="/pricing" className="text-sm font-semibold text-primary hover:underline">View full pricing <ArrowRight className="ml-1 inline size-4" /></Link>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {plans.map((item) => <button key={item.id} type="button" onClick={() => setPlanId(item.id)} aria-pressed={item.id === plan.id} className={item.id === plan.id ? "rounded-xl border border-primary bg-primary/5 p-4 text-left ring-2 ring-primary/20" : "rounded-xl border border-border bg-white p-4 text-left hover:border-primary/40"}>
                <span className="flex items-center justify-between"><strong>{item.display_name ?? item.name}</strong>{item.id === plan.id && <CheckCircle2 className="size-4 text-primary" />}</span>
                <span className="mt-2 block font-display text-2xl font-bold">{"$" + Number(item.price_monthly ?? 0).toFixed(2)}<small className="ml-1 text-xs font-normal text-muted-foreground">/month</small></span>
                <span className="mt-1 block text-sm text-muted-foreground">{Number(item.monthly_credits).toLocaleString()} credits each month</span>
              </button>)}
            </div>

            <div className="mt-9 border-t border-border pt-7">
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">02 · Set your monthly content needs</p>
              <h2 className="mt-2 font-display text-2xl font-bold">What do you want to create?</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Move each slider or enter a quantity. You can mix images, videos and Reel Studio projects.</p>
              <div className="mt-7 space-y-7">
                <Quantity label="AI images" description="Thumbnails, artwork and visual assets" icon={<ImageIcon className="size-5" />} quantity={images} rate={RATES.image} max={Math.max(1, Math.floor(credits / RATES.image))} onChange={setImages} />
                <Quantity label="AI videos" description="Individual AI-generated video clips" icon={<Video className="size-5" />} quantity={videos} rate={RATES.video} max={Math.max(1, Math.floor(credits / RATES.video))} onChange={setVideos} />
                <Quantity label="Reel Studio" description="Complete Reel Studio creation projects" icon={<Film className="size-5" />} quantity={reels} rate={RATES.reel} max={Math.max(1, Math.floor(credits / RATES.reel))} onChange={setReels} />
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => { setImages(0); setVideos(0); setReels(0); }}>Reset quantities</Button>
                <Button type="button" variant="outline" size="sm" onClick={() => { setImages(Math.floor(credits / 3 / RATES.image)); setVideos(Math.floor(credits / 3 / RATES.video)); setReels(Math.floor(credits / 3 / RATES.reel)); }}>Try a balanced mix</Button>
              </div>
            </div>
          </Card>

          <div className="space-y-5">
            <Card className="overflow-hidden border-border bg-white/90 p-0 shadow-sm">
              <div className="bg-gradient-to-br from-primary/10 via-white to-secondary/10 p-6 md:p-7">
                <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">03 · Your estimate</p>
                <p className="mt-3 text-sm text-muted-foreground">{plan.display_name ?? plan.name} plan · {"$" + price.toFixed(2)}/month</p>
                <div className="mt-1 flex items-end gap-2"><span className="font-display text-5xl font-bold tabular-nums">{needed.toLocaleString()}</span><span className="pb-1 text-sm text-muted-foreground">credits needed</span></div>
                <div className="mt-5 h-3 overflow-hidden rounded-full bg-muted"><div className={fits ? "h-full rounded-full bg-primary transition-all" : "h-full rounded-full bg-destructive transition-all"} style={{ width: String(credits > 0 ? Math.min(100, needed / credits * 100) : 0) + "%" }} /></div>
                <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>{credits.toLocaleString()} monthly credits included</span><span>{credits > 0 ? Math.round(needed / credits * 100) : 0}% used</span></div>
              </div>
              <div className="p-6 md:p-7">
                <div className={fits ? "rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4" : "rounded-xl border border-destructive/30 bg-destructive/5 p-4"}>
                  <div className="flex items-center gap-2 font-semibold">{fits ? <CheckCircle2 className="size-5 text-emerald-600" /> : <Info className="size-5 text-destructive" />}{fits ? "Your selected mix fits this plan" : "Your selected mix exceeds this plan"}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{fits ? balance.toLocaleString() + " credits will remain for other generations." : "You need " + Math.abs(balance).toLocaleString() + " more credits than this plan includes."}</p>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-muted/50 p-4"><p className="text-xs text-muted-foreground">Monthly plan credits</p><p className="mt-1 font-display text-2xl font-bold">{credits.toLocaleString()}</p></div>
                  <div className="rounded-xl bg-muted/50 p-4"><p className="text-xs text-muted-foreground">{fits ? "Credits remaining" : "Credits short"}</p><p className="mt-1 font-display text-2xl font-bold">{Math.abs(balance).toLocaleString()}</p></div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm"><span className="text-muted-foreground">Estimated plan value used*</span><strong>{"$" + valueUsed.toFixed(2)}</strong></div>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">*An allocation estimate based on this plan's price per credit. It is not an extra charge or a separate checkout amount.</p>
                <Link to="/pricing"><Button className="mt-6 w-full btn-gradient border-0 text-white">Compare plans <ArrowRight className="ml-1.5 size-4" /></Button></Link>
              </div>
            </Card>

            <Card className="border-border bg-white/85 p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold">If you used all your plan credits for one type</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">Maximum whole outputs per month, before mixing different generation types.</p>
              <div className="mt-4 space-y-3">
                {maxByType.map((item) => <div key={item.key} className="flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary"><item.icon className="size-4" /></span><div><p className="text-sm font-medium">{item.label}</p><p className="text-xs text-muted-foreground">{item.rate} credits each</p></div></div><div className="text-right"><p className="font-display text-xl font-bold">{item.count.toLocaleString()}</p><p className="text-[11px] text-muted-foreground">max per month</p></div></div>)}
              </div>
            </Card>
          </div>
        </div>

        <section className="mt-16 grid gap-8 border-t border-border pt-12 md:grid-cols-2">
          <div><h2 className="font-display text-2xl font-bold">How the AI credit calculator works</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">The estimate multiplies each selected quantity by Auto Seedance's published base credit rate, then compares the total with the selected plan's active monthly credit allowance. Plan prices and credit allowances are loaded from the live plans table, with a fallback for temporary data-loading issues.</p></div>
          <div><h2 className="font-display text-2xl font-bold">Published credit rates</h2><ul className="mt-3 space-y-2 text-sm text-muted-foreground"><li className="flex justify-between border-b border-border pb-2"><span>AI image generation</span><strong className="text-foreground">5 credits / image</strong></li><li className="flex justify-between border-b border-border pb-2"><span>AI video generation</span><strong className="text-foreground">30 credits / video</strong></li><li className="flex justify-between"><span>Reel Studio</span><strong className="text-foreground">40 credits / project</strong></li></ul></div>
        </section>
        <section className="mt-12 rounded-2xl border border-border bg-white/75 p-6 md:p-8">
          <h2 className="font-display text-2xl font-bold">A note about estimated credit usage</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">This calculator is a planning guide based on published base rates and monthly plan allowances. The actual credit charge shown inside a generation tool before you confirm a job takes priority. Model, duration, resolution, optional features or workflow settings may affect the final charge if the tool displays a different rate. Unused monthly subscription credits follow the plan terms shown on the Pricing page.</p>
        </section>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm"><Link to="/tools/image" className="font-semibold text-primary hover:underline">AI Image Generator</Link><span className="text-muted-foreground">·</span><Link to="/tools/video" className="font-semibold text-primary hover:underline">AI Video Generator</Link><span className="text-muted-foreground">·</span><Link to="/tools/reel-studio" className="font-semibold text-primary hover:underline">Reel Studio</Link></div>
      </div>
    </section>
  </main>;
}

function Quantity({ label, description, icon, quantity, rate, max, onChange }: { label: string; description: string; icon: ReactNode; quantity: number; rate: number; max: number; onChange: (value: number) => void }) {
  return <div className="rounded-xl border border-border bg-white/70 p-4">
    <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">{icon}</span><div><h3 className="font-semibold">{label}</h3><p className="text-xs text-muted-foreground">{description}</p></div></div><div className="text-right"><input aria-label={label + " quantity"} type="number" min={0} max={max} value={quantity} onChange={(event) => onChange(Math.min(max, Math.max(0, Number(event.target.value))))} className="w-20 rounded-lg border border-border bg-background px-2 py-1.5 text-right font-semibold tabular-nums" /><p className="mt-1 text-[11px] text-muted-foreground">quantity</p></div></div>
    <input aria-label={label + " quantity slider"} type="range" min={0} max={max} step={1} value={Math.min(quantity, max)} onChange={(event) => onChange(Number(event.target.value))} className="mt-5 w-full cursor-pointer accent-primary" />
    <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>0</span><span>Up to {max}</span></div>
    <div className="mt-3 flex justify-between border-t border-border pt-3 text-sm"><span className="text-muted-foreground">{quantity} × {rate} credits</span><strong>{(quantity * rate).toLocaleString()} credits</strong></div>
  </div>;
}
