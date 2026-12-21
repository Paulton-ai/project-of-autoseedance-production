import { Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, Image as ImageIcon, BookOpen, ShieldCheck } from "lucide-react";

const cards = [
  { title: "AI Image Generator", description: "Create original images, artwork and visual assets from prompts or reference images.", href: "/tools/image", icon: ImageIcon },
  { title: "AI Cost Calculator", description: "Estimate monthly image, video and Reel Studio credits before choosing a plan.", href: "/tools/ai-cost-calculator", icon: Calculator },
  { title: "How We Test AI Video Tools", description: "Read about our testing approach, evaluation criteria and review process.", href: "/how-we-test-ai-video-tools", icon: ShieldCheck },
  { title: "Creator Guides & Blogs", description: "Explore practical tutorials, prompt ideas and updates for AI creators.", href: "/blog", icon: BookOpen },
];

export function RelatedToolCards() {
  return (
    <section aria-labelledby="related-tools-title" className="mx-auto mt-16 max-w-6xl px-4">
      <div className="rounded-3xl border border-border bg-card p-7 md:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Explore related resources</p>
        <h2 id="related-tools-title" className="mt-2 font-display text-2xl font-bold md:text-3xl">More tools and guides for your workflow</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">Find supporting tools, understand credit usage and explore practical resources to plan your next project.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ title, description, href, icon: Icon }) => (
            <Link key={href} to={href} className="group flex min-h-[156px] flex-col rounded-2xl border border-border bg-background p-4 transition-colors hover:border-primary/40 hover:bg-primary/[0.03]">
              <Icon className="size-5 text-primary" aria-hidden="true" />
              <span className="mt-3 text-sm font-semibold">{title}</span>
              <span className="mt-1 flex-1 text-xs leading-5 text-muted-foreground">{description}</span>
              <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-primary">Explore <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
