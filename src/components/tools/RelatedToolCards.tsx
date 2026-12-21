import { Link } from "@tanstack/react-router";
import { ArrowRight, Clapperboard, Video } from "lucide-react";

const cards = [
  {
    title: "AI Video Generator",
    description: "Create video content from text prompts with the Auto Seedance video tool.",
    href: "/tools/video",
    label: "Explore video generator",
    icon: Video,
  },
  {
    title: "AI Reel Studio",
    description: "Explore the reel creation workflow for short-form video projects.",
    href: "/tools/reel-studio",
    label: "Explore Reel Studio",
    icon: Clapperboard,
  },
];

export function RelatedToolCards({ current }: { current: "video" | "reel" }) {
  return (
    <section aria-label="Explore other Auto Seedance tools" className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 px-4 md:grid-cols-2">
      {cards.filter((card) => current === "video" ? card.href !== "/tools/video" : card.href !== "/tools/reel-studio").map((card) => {
        const Icon = card.icon;
        return (
          <article key={card.href} className="flex min-h-[210px] flex-col items-start rounded-2xl border border-border bg-white/90 p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md md:p-7">
            <Icon className="size-6 text-primary" aria-hidden="true" />
            <h2 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{card.title}</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{card.description}</p>
            <Link to={card.href} className="mt-auto inline-flex items-center gap-3 rounded-xl border border-border bg-[#fbf8f1] px-4 py-2.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-primary/40 hover:bg-primary/5">
              {card.label}<ArrowRight className="size-4" />
            </Link>
          </article>
        );
      })}
    </section>
  );
}
