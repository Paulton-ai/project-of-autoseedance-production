import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import {
  ArrowRight,
  BookOpen,
  Facebook,
  Film,
  Image as ImageIcon,
  Instagram,
  Linkedin,
  Music2,
  Sparkles,
  Video,
  Youtube,
} from "lucide-react";

const SITE_URL = "https://www.autoseedance.site";

const team = [
  {
    name: "Anthony Rushby",
    role: "Founder",
    description:
      "Anthony Rushby is the Founder of AutoSeedance. He supports the project through investment, strategic input, and ideas around new innovations and future development opportunities.",
  },
  {
    name: "Umer Khan",
    role: "Co-Founder · Software Engineer",
    description:
      "Umer Khan is a Software Engineer and Co-Founder of AutoSeedance. He started the project in early 2026 and contributes to its product direction, technical development, and exploration of new AI creative technologies.",
  },
  {
    name: "Paul Bowers",
    role: "CEO",
    description:
      "Paul Bowers serves as the CEO of AutoSeedance. His responsibilities include managing the platform's social media presence, monitoring the website, and keeping track of operational issues and areas that need attention.",
  },
];

const timeline = [
  {
    date: "Early 2026",
    title: "The Beginning",
    description:
      "Umer Khan started the AutoSeedance project with the vision of making modern AI creative tools more accessible through one platform.",
  },
  {
    date: "Platform Development",
    title: "Building a Multi-Model Platform",
    description:
      "The project developed around the idea of bringing multiple AI models and creative capabilities together rather than depending on a single model.",
  },
  {
    date: "Creative Tools",
    title: "Expanding the Experience",
    description:
      "AI image generation, video generation, and reel creation became important parts of the platform's growing collection of tools.",
  },
  {
    date: "Learning Resources",
    title: "Growing Beyond Tools",
    description:
      "Educational content, tutorials, practical guides, and updates about emerging AI technologies became another important part of AutoSeedance.",
  },
  {
    date: "Looking Ahead",
    title: "What Comes Next",
    description:
      "Our long-term direction includes introducing more AI tools, exploring new models, improving existing experiences, and working towards a future AutoSeedance mobile application.",
  },
];

const faqs = [
  {
    question: "What is AutoSeedance?",
    answer:
      "AutoSeedance is an AI-powered creative platform that brings multiple AI models and tools together for image generation, video creation, and short-form content production.",
  },
  {
    question: "What tools are available on AutoSeedance?",
    answer:
      "Users can currently explore the AI Image Generator, AI Video Generator, and AI Reel Studio. More tools and capabilities may be introduced as the platform develops.",
  },
  {
    question: "Is AutoSeedance a single AI model?",
    answer:
      "No. AutoSeedance is a creative platform that aims to provide access to multiple AI models and workflows through different tools. Available models and options can vary by feature.",
  },
  {
    question: "Who founded AutoSeedance?",
    answer:
      "AutoSeedance was started in early 2026 by Umer Khan. Anthony Rushby is the Founder, Umer Khan is the Co-Founder, and Paul Bowers serves as CEO.",
  },
  {
    question: "Does AutoSeedance publish AI tutorials and guides?",
    answer:
      "Yes. The AutoSeedance Blog covers AI tutorials, creative workflows, prompt-writing guidance, new technologies, and educational articles.",
  },
  {
    question: "How can I contact AutoSeedance?",
    answer:
      "You can reach the team through the Contact Us page for questions, feedback, and support.",
  },
];

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About AutoSeedance | Our Story, Mission & Team" },
      {
        name: "description",
        content:
          "Learn about AutoSeedance, an AI creative platform bringing multiple models, image and video tools, reel creation, tutorials, and practical AI guides together.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: "About AutoSeedance | Our Story, Mission & Team" },
      {
        property: "og:description",
        content:
          "Discover the story, mission, creative tools, and people behind AutoSeedance.",
      },
      { property: "og:url", content: `${SITE_URL}/about` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About AutoSeedance" },
      {
        name: "twitter:description",
        content: "Discover the story, mission, creative tools, and people behind AutoSeedance.",
      },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": `${SITE_URL}/about#webpage`,
              url: `${SITE_URL}/about`,
              name: "About AutoSeedance",
              description:
                "Learn about AutoSeedance, its story, mission, creative tools, and team.",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              about: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "AutoSeedance",
              url: SITE_URL,
              founder: {
                "@type": "Person",
                name: "Anthony Rushby",
                jobTitle: "Founder",
              },
              employee: [
                {
                  "@type": "Person",
                  name: "Umer Khan",
                  jobTitle: "Co-Founder",
                },
                {
                  "@type": "Person",
                  name: "Paul Bowers",
                  jobTitle: "CEO",
                },
              ],
              sameAs: [],
            },
            {
              "@type": "Person",
              name: "Umer Khan",
              jobTitle: "Co-Founder · Software Engineer",
              worksFor: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "Person",
              name: "Anthony Rushby",
              jobTitle: "Founder",
              worksFor: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "Person",
              name: "Paul Bowers",
              jobTitle: "CEO",
              worksFor: { "@id": `${SITE_URL}/#organization` },
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }),
      },
    ],
  }),
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-24 pt-32">
        <article className="mx-auto max-w-4xl px-4">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <a href="/" className="hover:text-foreground hover:underline">Home</a>
            <span className="mx-2">/</span>
            <span>About AutoSeedance</span>
          </nav>

          <header className="mt-8 border-b border-border pb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              About AutoSeedance
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
              About AutoSeedance
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              AutoSeedance is an AI-powered creative platform built to make modern
              artificial intelligence tools more accessible to creators, businesses,
              and individuals. It brings multiple AI models and creative tools together,
              helping users explore new ways to generate images, create videos, and
              produce short-form content.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              Our goal is simple: make it easier for people to discover useful AI tools,
              understand how they work, and use them in their creative projects.
            </p>
          </header>

          <section className="mt-12 rounded-2xl border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold">What Is AutoSeedance?</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              AutoSeedance is an independent AI creative platform that brings different
              AI models and creative capabilities into one place. Instead of focusing
              on a single AI model, the platform aims to give users access to multiple
              models and creative workflows. This allows people to explore different
              approaches depending on their projects, preferences, and creative needs.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              Our platform currently includes several creative tools:
            </p>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-3">
                <ImageIcon className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <a href="/tools/image" className="font-semibold text-primary hover:underline">
                    AI Image Generator
                  </a>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">
                    Create images from text prompts, explore different visual styles,
                    and use available reference-image options.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <Video className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <a href="/tools/video" className="font-semibold text-primary hover:underline">
                    AI Video Generator
                  </a>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">
                    Turn creative ideas and supported references into AI-generated
                    video clips.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <Film className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <a href="/tools/reel-studio" className="font-semibold text-primary hover:underline">
                    AI Reel Studio
                  </a>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">
                    Develop short-form videos through a workflow that includes scripts,
                    scenes, voiceovers, captions, and video assembly.
                  </p>
                </div>
              </li>
            </ul>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Explore the tools through our <a href="/#tools" className="font-medium text-primary hover:underline">creative tools section</a>,
              or compare available plans on the <a href="/pricing" className="font-medium text-primary hover:underline">Pricing page</a>.
              Features and model availability can vary by tool.
            </p>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold">The Story Behind AutoSeedance</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              AutoSeedance started in early 2026 with an idea from Umer Khan: to build
              a platform where people could explore multiple AI creative models and use
              modern AI technology without having to navigate numerous separate services.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              The project began with a focus on AI image and video creation. As the idea
              developed, the vision expanded beyond individual tools into a broader
              creative platform that could bring together different models, workflows,
              and educational resources.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              AutoSeedance is still growing. We are gradually developing new features,
              improving existing tools, and exploring opportunities to make the platform
              more useful for its users.
            </p>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold">AutoSeedance Journey</h2>
            <ol className="mt-7 space-y-0 border-l border-border pl-6">
              {timeline.map((item) => (
                <li key={item.date} className="relative pb-8 last:pb-0">
                  <span className="absolute -left-[1.95rem] top-1 size-3 rounded-full border-2 border-primary bg-background" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">{item.date}</p>
                  <h3 className="mt-1 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold">What Makes AutoSeedance Different?</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              AI technology is developing quickly, with new models and creative
              possibilities emerging regularly. AutoSeedance was started with the idea
              of helping people explore this changing landscape through a growing
              collection of creative tools and learning resources.
            </p>
            <ul className="mt-5 list-disc space-y-3 pl-6 text-sm leading-7 text-muted-foreground">
              <li><strong className="text-foreground">Multiple AI Models:</strong> Explore different available models and creative capabilities instead of relying on just one.</li>
              <li><strong className="text-foreground">Creative Tools in One Place:</strong> Access image, video, and short-form content creation tools through one platform.</li>
              <li><strong className="text-foreground">Learning Resources:</strong> Find practical tutorials, guides, and explanations that help make AI technology easier to understand.</li>
              <li><strong className="text-foreground">An Evolving Platform:</strong> We continue to explore new technologies and opportunities to expand our tools and resources.</li>
            </ul>
            <p className="mt-4 leading-8 text-muted-foreground">
              Our focus is on building something useful over time rather than simply
              adding features without considering their value to users.
            </p>
          </section>

          <section className="mt-14 rounded-2xl border border-border bg-card p-6 md:p-8">
            <div className="flex items-center gap-3">
              <BookOpen className="size-6 text-primary" />
              <h2 className="font-display text-2xl font-bold">Learn and Explore with AutoSeedance</h2>
            </div>
            <p className="mt-4 leading-8 text-muted-foreground">
              We believe access to technology is only part of the experience.
              Understanding how to use it is equally important. That is why AutoSeedance
              also publishes educational content covering AI tutorials, image and video
              generation techniques, prompt-writing tips, new AI models, creative
              workflows, and explanations of AI-powered platforms.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              Visit our <a href="/blog" className="font-semibold text-primary hover:underline">Blog</a> to
              explore tutorials, guides, and articles about AI tools and creative
              technology. Our <a href="/how-we-test-ai-video-tools" className="font-semibold text-primary hover:underline">How We Test AI Video Tools</a> page
              explains the evaluation framework we use when an article makes a genuine
              testing or comparison claim. Where an article is based on research rather
              than hands-on testing, we aim to make that distinction clear.
            </p>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold">Meet the People Behind AutoSeedance</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              AutoSeedance is being developed by a small team with different
              responsibilities and contributions.
            </p>
            <div className="mt-6 space-y-4">
              {team.map((member) => (
                <div key={member.name} className="rounded-xl border border-border bg-card p-5 md:p-6">
                  <h3 className="font-display text-lg font-semibold">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{member.role}</p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{member.description}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Together, the team is working towards developing and improving AutoSeedance
              as the platform grows.
            </p>
          </section>

          <section className="mt-14 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border p-6">
              <h2 className="font-display text-2xl font-bold">Our Mission</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Our mission is to help people discover, understand, and use modern AI
                technology through accessible creative tools and useful educational
                resources. We want creators, individuals, and businesses to have more
                opportunities to experiment with AI, explore different models, and turn
                their ideas into creative work.
              </p>
            </div>
            <div className="rounded-2xl border border-border p-6">
              <h2 className="font-display text-2xl font-bold">Our Vision</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Our vision is to build AutoSeedance into a recognised and trusted AI
                creative platform that continues to evolve alongside artificial
                intelligence. We aim to expand our collection of tools, introduce new
                models, improve the user experience, and eventually explore mobile
                access so people can work with AI creative technology in more ways.
              </p>
            </div>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold">Frequently Asked Questions</h2>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:hidden">
                    {faq.question}
                    <span className="text-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 pr-8 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-14 rounded-2xl border border-border bg-card p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold">Get in Touch</h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              We value feedback, questions, and suggestions from people who use or
              follow AutoSeedance. Whether you have a question about our tools, want to
              report a website issue, or have an idea that could help improve the
              platform, we welcome you to get in touch through our{" "}
              <a href="/contact" className="font-semibold text-primary hover:underline">Contact Us page</a>.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              You can also follow AutoSeedance on our official social media channels
              to stay informed about new tools, tutorials, updates, and developments.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-muted-foreground" aria-label="AutoSeedance social media channels">
              <span title="Facebook" aria-label="Facebook"><Facebook className="size-5" /></span>
              <span title="Instagram" aria-label="Instagram"><Instagram className="size-5" /></span>
              <span title="TikTok" aria-label="TikTok"><Music2 className="size-5" /></span>
              <span title="LinkedIn" aria-label="LinkedIn"><Linkedin className="size-5" /></span>
              <span title="YouTube" aria-label="YouTube"><Youtube className="size-5" /></span>
            </div>
            <p className="mt-6 text-sm leading-7 text-muted-foreground">
              For information about using our platform, please review our{" "}
              <a href="/terms" className="text-primary hover:underline">Terms of Service</a>,{" "}
              <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>, and{" "}
              <a href="/refund-policy" className="text-primary hover:underline">Refund Policy</a>.
            </p>
            <a href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              Contact AutoSeedance <ArrowRight className="size-4" />
            </a>
          </section>

          <p className="mt-10 text-center text-sm font-semibold text-muted-foreground">
            AutoSeedance – Explore AI. Create More.
          </p>
        </article>
      </main>
    </div>
  );
}
