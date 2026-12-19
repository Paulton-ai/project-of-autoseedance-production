import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Card } from "@/components/ui/card";
import { Mail, MessageSquare, Home, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Us | AutoSeedance" },
      { name: "description", content: "Contact AutoSeedance for help with AI image, video, and reel tools, technical issues, feedback, or business inquiries." },
      { name: "keywords", content: "contact AutoSeedance, AI tool support, feedback, technical help, partnership inquiries" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Contact Us | AutoSeedance" },
      { property: "og:description", content: "Have a question or feedback about AutoSeedance? Send our team a message." },
      { property: "og:url", content: "https://www.autoseedance.site/contact" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.autoseedance.site/og-image.png" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Contact Us | AutoSeedance" },
      { name: "twitter:description", content: "Get in touch with the AutoSeedance team." },
    ],
    links: [{ rel: "canonical", href: "https://www.autoseedance.site/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact AutoSeedance",
          description: "Contact the AutoSeedance team for product support, feedback, and business inquiries.",
          url: "https://www.autoseedance.site/contact",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.autoseedance.site/" },
            { "@type": "ListItem", position: 2, name: "Contact Us", item: "https://www.autoseedance.site/contact" },
          ],
        }),
      },
    ],
  }),
});

function ContactPage() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const subject = String(formData.get("subject") || "AutoSeedance website inquiry");
    const message = String(formData.get("message") || "");
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    window.location.href = `mailto:paultonai26@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <a href="/" className="inline-flex items-center gap-1.5 hover:text-foreground"><Home className="size-3.5" /> Home</a>
            <span aria-hidden="true">›</span>
            <span className="text-foreground">Contact Us</span>
          </nav>

          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Contact Us</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Get in touch</h1>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Have a question about AutoSeedance, found an issue with one of our tools, or want to share feedback?
              Send us a message. We read every inquiry and will get back to you as soon as we can.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(260px,0.8fr)]">
            <Card className="glass border border-border/70 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold">Send us a message</h2>
              <p className="mt-2 text-sm text-muted-foreground">Fill in the form below and tell us how we can help.</p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">Your name</label>
                    <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder="Your name"
                      className="w-full rounded-lg border border-border bg-background/70 px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">Email address</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com"
                      className="w-full rounded-lg border border-border bg-background/70 px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium">Subject</label>
                  <select id="contact-subject" name="subject" required defaultValue=""
                    className="w-full rounded-lg border border-border bg-background/70 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                    <option value="" disabled>Select a topic</option>
                    <option value="Technical support">Technical support</option>
                    <option value="Bug report">Report a bug</option>
                    <option value="Feedback or feature request">Feedback or feature request</option>
                    <option value="Billing or account question">Billing or account question</option>
                    <option value="Business or partnership inquiry">Business or partnership inquiry</option>
                    <option value="Other inquiry">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">Message</label>
                  <textarea id="contact-message" name="message" required minLength={10} rows={7}
                    placeholder="Tell us what's on your mind..."
                    className="w-full resize-y rounded-lg border border-border bg-background/70 px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </div>

                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
                  <Send className="size-4" /> Send message
                </button>
                <p className="text-xs leading-5 text-muted-foreground">
                  Submitting opens your default email app with your message prepared for our team. You can review it before sending.
                </p>
              </form>
            </Card>

            <aside className="space-y-5">
              <Card className="glass border border-border/70 p-6">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Mail className="size-5" /></div>
                <h2 className="mt-4 font-display text-lg font-semibold">Other ways to reach us</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Prefer email? You can contact the AutoSeedance team directly.</p>
                <a href="mailto:paultonai26@gmail.com" className="mt-4 inline-block break-all text-sm font-medium text-primary hover:underline">paultonai26@gmail.com</a>
              </Card>

              <Card className="glass border border-border/70 p-6">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><MessageSquare className="size-5" /></div>
                <h2 className="mt-4 font-display text-lg font-semibold">What can we help with?</h2>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                  <li>Questions about our AI tools</li>
                  <li>Technical problems or bug reports</li>
                  <li>Product feedback and suggestions</li>
                  <li>Business and partnership inquiries</li>
                </ul>
              </Card>

              <p className="px-1 text-xs leading-5 text-muted-foreground">
                AutoSeedance is an independent AI creative platform. For help with a specific third-party model or service, please contact that provider directly.
              </p>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
