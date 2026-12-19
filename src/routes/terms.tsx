import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";

const SITE_URL = "https://www.autoseedance.site";

const sections = [
  ["scope", "1. About These Terms"],
  ["service", "2. Our Services"],
  ["eligibility", "3. Eligibility and Accounts"],
  ["user-inputs", "4. User Inputs and Uploads"],
  ["ai-outputs", "5. AI-Generated Content and Output Rights"],
  ["acceptable-use", "6. Acceptable Use"],
  ["credits", "7. Credits, Plans, and Pricing"],
  ["payments", "8. Payments and Billing"],
  ["refunds", "9. Refunds and Cancellations"],
  ["third-party", "10. Third-Party Services"],
  ["privacy", "11. Privacy and Data Processing"],
  ["ip", "12. Intellectual Property"],
  ["copyright", "13. Copyright and Rights Complaints"],
  ["availability", "14. Availability and Changes to the Service"],
  ["ads", "15. Advertising and External Links"],
  ["disclaimers", "16. AI and General Disclaimers"],
  ["liability", "17. Limitation of Liability"],
  ["indemnity", "18. Your Responsibility and Indemnification"],
  ["termination", "19. Suspension and Termination"],
  ["law", "20. Applicable Law and Disputes"],
  ["changes", "21. Changes to These Terms"],
  ["general", "22. General Provisions"],
  ["contact", "23. Contact Us"],
] as const;

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms of Service | AutoSeedance" },
      {
        name: "description",
        content:
          "Read the AutoSeedance Terms of Service covering AI image, video and reel generation, accounts, uploads, generated content, credits, payments, refunds and acceptable use.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Terms of Service | AutoSeedance" },
      {
        property: "og:description",
        content:
          "Terms governing access to and use of AutoSeedance AI image, video and reel creation tools.",
      },
      { property: "og:url", content: `${SITE_URL}/terms` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:title", content: "Terms of Service | AutoSeedance" },
      {
        name: "twitter:description",
        content: "Terms governing your use of AutoSeedance.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/terms` }],
  }),
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-40 pb-24">
        <article className="mx-auto max-w-4xl px-4">
          <header className="border-b border-border pb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              AutoSeedance Legal
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Last updated: December 20, 2026
            </p>
            <p className="mt-6 leading-7 text-muted-foreground">
              These Terms explain the rules that apply when you visit AutoSeedance,
              create an account, use our AI tools, purchase credits or plans, or
              access other features on our website. Please read them carefully.
              By accessing or using AutoSeedance, you agree to these Terms. If
              you do not agree, do not use the Service.
            </p>
          </header>

          <nav
            aria-label="Terms of Service contents"
            className="mt-8 rounded-2xl border border-border bg-card p-6"
          >
            <h2 className="font-display text-xl font-semibold text-foreground">
              On this page
            </h2>
            <ol className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
              {sections.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-10 space-y-10 text-sm leading-7 text-muted-foreground">
            <section id="scope" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                1. About These Terms
              </h2>
              <p className="mt-3">
                These Terms of Service ("Terms") form an agreement between you
                and AutoSeedance ("AutoSeedance", "Auto Seedance", "we", "us",
                or "our"). They apply to www.autoseedance.site, its pages,
                AI-powered tools, account and dashboard features, and related
                services that we make available (collectively, the "Service").
              </p>
              <p className="mt-3">
                These Terms should be read together with our{" "}
                <a href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="/refund-policy"
                  className="text-primary hover:underline"
                >
                  Refund Policy
                </a>
                . Additional terms shown for a particular feature, plan, or
                purchase also apply to that feature, plan, or purchase. If an
                additional term conflicts with these Terms, the additional term
                will control only for the specific feature or transaction it
                covers.
              </p>
            </section>

            <section id="service" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                2. Our Services
              </h2>
              <p className="mt-3">
                AutoSeedance provides online creative tools and resources, including AI image generation, AI video generation, AI reel creation, and related creator features, guides, and articles. Explore the available features on our <a href="/tools/image" className="text-primary hover:underline">AI Image Generator</a>, <a href="/tools/video" className="text-primary hover:underline">AI Video Generator</a>, and <a href="/tools/reel-studio" className="text-primary hover:underline">Reel Studio</a> pages. Models, generation options, output formats, credit costs, limits, and availability may vary by tool and may change over time.
              </p>
              <p className="mt-3">
                We may introduce, update, restrict, replace, or discontinue
                models and features as our platform develops or as technology
                and third-party providers change. A feature shown in a guide,
                article, preview, or announcement may not be available to every
                user or at every time.
              </p>
            </section>

            <section id="eligibility" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                3. Eligibility and Accounts
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>
                  You must be legally capable of entering into a binding
                  agreement under the laws that apply to you. If you are not,
                  you may use the Service only with the involvement and
                  permission of a parent or legal guardian where permitted by
                  law.
                </li>
                <li>
                  You must provide accurate, current information when creating
                  or maintaining an account.
                </li>
                <li>
                  You are responsible for keeping your sign-in details secure
                  and for activity carried out through your account.
                </li>
                <li>
                  Do not share access in a way that allows others to misuse
                  your account, bypass plan limits, or violate these Terms.
                </li>
                <li>
                  Notify us promptly if you believe your account has been
                  accessed without your permission.
                </li>
                <li>
                  If you use the Service on behalf of a business or
                  organization, you confirm that you have authority to accept
                  these Terms for it.
                </li>
              </ul>
              <p className="mt-3">
                We may take reasonable steps to protect accounts, verify
                activity, prevent fraud, and enforce usage limits.
              </p>
            </section>

            <section id="user-inputs" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                4. User Inputs and Uploads
              </h2>
              <p className="mt-3">
                You may submit prompts, text, images, video, audio, reference
                files, and other materials to create or edit content
                ("User Inputs"). You retain whatever rights you already hold
                in your User Inputs. You are responsible for making sure that
                you own or have permission to use, upload, and process them.
              </p>
              <p className="mt-3">
                You grant AutoSeedance a limited, non-exclusive, worldwide
                license to receive, transmit, temporarily process, and use
                your User Inputs only as reasonably necessary to provide and
                secure the Service, troubleshoot generation requests, enforce
                these Terms, and comply with legal obligations. This permission
                includes sending relevant inputs to the AI model and
                infrastructure providers used to fulfil your request. It does
                not transfer ownership of your User Inputs to AutoSeedance.
              </p>
              <p className="mt-3">
                Files submitted for generation are handled for the relevant
                processing workflow and are not offered as permanent file
                storage. Processing, temporary retention, technical logs, and
                deletion may depend on the feature and the systems involved.
                Please review the{" "}
                <a href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </a>{" "}
                for details about data handling and third-party processing.
                Do not upload sensitive or confidential material unless you
                are comfortable with the processing described there.
              </p>
              <p className="mt-3">
                You must not submit material that violates another person's
                copyright, trademark, privacy, publicity, or other rights, or
                that is unlawful. You must have permission from identifiable
                people whose images, voices, or personal information you
                submit.
              </p>
            </section>

            <section id="ai-outputs" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                5. AI-Generated Content and Output Rights
              </h2>
              <p className="mt-3">
                You may use content generated through the Service ("Outputs") subject to these Terms, applicable law, the feature and plan details shown to you, and any restrictions that apply to the AI model used. Our paid plans currently list a Commercial Use License as a plan feature. If you purchase an eligible paid plan, the commercial-use permission applies to Outputs covered by that plan, subject to these Terms and any applicable model-provider restrictions. Do not assume that free access, every model, or every Output carries identical commercial rights. Check the plan and tool information that applies to your generation.
              </p>
              <p className="mt-3">
                AI systems may generate results that are inaccurate,
                unexpected, incomplete, similar to results generated for
                others, or based on patterns in their training data. We do not
                promise that Outputs are unique, copyrightable, free of
                third-party rights, or suitable for a particular purpose.
                Copyright and other rights in AI-generated material can vary
                by jurisdiction and by the human contribution involved.
              </p>
              <p className="mt-3">
                You are responsible for reviewing Outputs before publishing,
                selling, distributing, or relying on them. You must not use an
                Output in a way that infringes rights, misleads others, or
                violates applicable law. You are also responsible for checking
                the license terms of any third-party model used to generate
                that Output.
              </p>
            </section>

            <section id="acceptable-use" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                6. Acceptable Use
              </h2>
              <p className="mt-3">
                You may use the Service only for lawful purposes and in
                accordance with these Terms. You must not, and must not help
                anyone else to:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>
                  Violate any applicable law, regulation, court order, or
                  third-party right.
                </li>
                <li>
                  Create, upload, or distribute content that is unlawful,
                  exploitative, abusive, threatening, harassing, hateful, or
                  intended to facilitate violence or serious wrongdoing.
                </li>
                <li>
                  Create or distribute child sexual abuse material or
                  sexualized content involving minors, or use the Service to
                  exploit or endanger a child.
                </li>
                <li>
                  Create non-consensual intimate imagery, deceptive
                  impersonations, or harmful synthetic media involving a real
                  person, or misrepresent AI-generated media as authentic in
                  a harmful or fraudulent context.
                </li>
                <li>
                  Infringe copyrights, trademarks, patents, trade secrets,
                  privacy, publicity, or other intellectual property or
                  personal rights.
                </li>
                <li>
                  Generate or distribute scams, phishing material, malware,
                  malicious code, or content intended to defraud or harm
                  people.
                </li>
                <li>
                  Upload viruses or files designed to disrupt, damage, or
                  obtain unauthorized access to systems or data.
                </li>
                <li>
                  Probe, scan, attack, overload, or interfere with the
                  Service, its servers, APIs, networks, or security controls.
                </li>
                <li>
                  Bypass or manipulate credit balances, payment requirements,
                  plan restrictions, rate limits, queues, or usage controls.
                </li>
                <li>
                  Use bots, scrapers, automated requests, or data extraction
                  methods to copy, harvest, or abuse the Service without our
                  written permission.
                </li>
                <li>
                  Reverse engineer, decompile, or attempt to extract source
                  code, model weights, or non-public technology, except where
                  applicable law does not permit that restriction.
                </li>
                <li>
                  Resell, sublicense, rent, or commercially exploit access to
                  the Service itself without our written permission.
                </li>
                <li>
                  Misrepresent your identity, create accounts deceptively, or
                  interfere with another user's access.
                </li>
                <li>
                  Manipulate advertising, clicks, impressions, referrals, or
                  other measurement systems through automated, deceptive, or
                  incentivized activity.
                </li>
              </ul>
              <p className="mt-3">
                We may review reported activity and take proportionate action
                where we reasonably believe these rules have been violated.
              </p>
            </section>

            <section id="credits" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                7. Credits, Plans, and Pricing
              </h2>
              <p className="mt-3">
                Some tools and generation requests use credits or require a paid plan. The credit cost of a generation, plan benefits, usage limits, and prices are shown on the relevant tool, <a href="/pricing" className="text-primary hover:underline">Pricing page</a>, or checkout screen. Costs may differ by model, resolution, duration, settings, and processing requirements.
              </p>
              <p className="mt-3">
                Free, promotional, and paid credits may have different conditions. The Pricing page currently states that new users receive 30 free credits with no expiration, while paid-plan credit allocations reset monthly. The number of credits included in a paid plan, its price, and other plan details are shown on the Pricing page and at checkout. Check those details before purchasing because unused paid-plan credits may not carry over into a later monthly allocation unless the plan expressly says otherwise.
              </p>
              <p className="mt-3">
                Credits are usage units for the Service, not money, a bank
                balance, or a transferable payment instrument. Unless
                expressly stated by us or required by law, credits cannot be
                exchanged for cash, transferred to another account, or
                resold. We may correct a clear display, calculation, or
                accounting error and may adjust credits where a generation
                fails or is reversed, subject to the applicable feature rules.
              </p>
              <p className="mt-3">
                We may change prices, credit costs, plans, or available
                benefits for future purchases. A change will not retroactively
                alter a completed purchase, except where required to correct
                an error or comply with law.
              </p>
            </section>

            <section id="payments" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                8. Payments and Billing
              </h2>
              <p className="mt-3">
                Paid plans and purchases are presented at checkout. The price,
                billing period, currency, included credits, and other material
                purchase details shown before you confirm payment form part of
                that transaction. You are responsible for checking those
                details before authorizing a payment.
              </p>
              <p className="mt-3">
                AutoSeedance currently uses PayPal to process plan purchases. The checkout flow creates a PayPal order in U.S. dollars and redirects you to PayPal to review and approve the displayed payment amount. PayPal processes the payment under the terms and privacy practices that apply to your PayPal account. AutoSeedance does not control PayPal's systems, account eligibility decisions, or payment processing decisions.
              </p>
              <p className="mt-3">
                You authorize PayPal to process the amount you approve at checkout. The current AutoSeedance plan checkout uses a PayPal order that you approve for the displayed purchase amount; it does not itself initiate an automatic recurring PayPal charge. If we introduce automatic renewals or recurring billing in the future, we will disclose the billing frequency, amount, cancellation process, and other material terms before you authorize it. Review the payment details shown by PayPal before approving a transaction.
              </p>
              <p className="mt-3">
                You are responsible for applicable taxes, duties, or charges
                imposed by your jurisdiction unless the checkout expressly
                states otherwise. If a payment is declined, reversed, disputed,
                or not completed, we may withhold the related paid features or
                credits until the payment issue is resolved.
              </p>
            </section>

            <section id="refunds" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                9. Refunds and Cancellations
              </h2>
              <p className="mt-3">
                Refund requests, cancellation conditions, and eligibility are
                explained in our separate{" "}
                <a
                  href="/refund-policy"
                  className="text-primary hover:underline"
                >
                  Refund Policy
                </a>{" "}
                and any purchase-specific terms shown at checkout. Please
                review that policy before buying a plan or credits.
              </p>
              <p className="mt-3">
                AI generation consumes processing resources. For that reason,
                credits already used for completed generations are generally
                not refundable, except where required by applicable law or
                expressly stated in the Refund Policy. If a generation fails,
                is interrupted, or appears to have been charged incorrectly,
                contact us with the account and transaction details so we can
                review it.
              </p>
              <p className="mt-3">
                If your plan includes recurring billing, cancellation of
                renewal does not automatically refund a previous payment.
                Access and remaining credits after cancellation are handled
                according to the plan terms displayed when you purchased and
                applicable law.
              </p>
            </section>

            <section id="third-party" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                10. Third-Party Services
              </h2>
              <p className="mt-3">
                Some features depend on independent providers. AI generation requests are currently processed using fal.ai services and may involve the models or infrastructure made available through that provider. Account authentication and related account functions are supported by Supabase. Payments are processed through PayPal. These providers operate their own services under their respective terms and privacy notices. For more information, review the <a href="https://fal.ai/legal/terms-of-service" target="_blank" rel="noreferrer" className="text-primary hover:underline">fal.ai Terms of Service</a> and <a href="https://supabase.com/terms" target="_blank" rel="noreferrer" className="text-primary hover:underline">Supabase Terms of Service</a>.
              </p>
              <p className="mt-3">
                Third-party providers operate under their own terms, privacy
                policies, technical rules, and service availability. Your use
                of an integrated third-party service may be subject to those
                terms. We are not responsible for independent third-party
                services, their content, or changes and outages outside our
                reasonable control.
              </p>
              <p className="mt-3">
                We may change providers or integrations when reasonably
                necessary to operate, secure, or improve AutoSeedance. The
                current data practices are described in the{" "}
                <a href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </a>
                .
              </p>
            </section>

            <section id="privacy" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                11. Privacy and Data Processing
              </h2>
              <p className="mt-3">
                Our{" "}
                <a href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </a>{" "}
                explains how information is collected, used, processed,
                retained, and shared when you use the Service. It also
                explains the use of cookies and similar technologies and any
                advertising-related disclosures that apply.
              </p>
              <p className="mt-3">
                By using the Service, you acknowledge that you have had the
                opportunity to review the Privacy Policy. These Terms do not
                replace the Privacy Policy or any privacy rights that cannot
                be waived under applicable law.
              </p>
            </section>

            <section id="ip" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                12. Intellectual Property
              </h2>
              <p className="mt-3">
                The Service and its original components, including its
                software, design, layout, branding, logos, text, graphics,
                documentation, and other materials supplied by AutoSeedance,
                are owned by or licensed to us and are protected by
                intellectual property laws. Except for the limited right to
                use the Service under these Terms, no ownership or other
                intellectual property rights in our materials are transferred
                to you.
              </p>
              <p className="mt-3">
                You may not copy, reproduce, modify, distribute, publicly
                display, sell, or create derivative works from our website
                materials or software without our prior written permission,
                except where applicable law permits or the material is
                expressly made available for that use.
              </p>
              <p className="mt-3">
                Any third-party names, logos, model names, and trademarks
                remain the property of their respective owners. Their
                appearance on AutoSeedance does not mean that those owners
                sponsor or endorse us.
              </p>
            </section>

            <section id="copyright" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                13. Copyright and Rights Complaints
              </h2>
              <p className="mt-3">
                We respect intellectual property rights. If you believe that
                material available through AutoSeedance infringes your
                copyright or other rights, contact us at{" "}
                <a
                  href="mailto:paultonai26@gmail.com"
                  className="text-primary hover:underline"
                >
                  paultonai26@gmail.com
                </a>{" "}
                with the subject "Copyright or Rights Complaint".
              </p>
              <p className="mt-3">
                Include enough information for us to identify the material
                and the location where it appears, explain the right you
                believe has been infringed, provide your contact details, and
                describe why you believe the use is unauthorized. If you are
                acting for a rights holder, explain your authority to do so.
                We may request additional information before taking action.
              </p>
              <p className="mt-3">
                We may remove or restrict access to material where
                appropriate and may take action against accounts involved in
                repeated or serious violations. Submitting a complaint does
                not guarantee removal, and knowingly submitting false or
                misleading information may have legal consequences.
              </p>
            </section>

            <section id="availability" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                14. Availability and Changes to the Service
              </h2>
              <p className="mt-3">
                We work to keep AutoSeedance available, but we do not promise
                uninterrupted, timely, secure, or error-free operation.
                Maintenance, internet or network problems, security incidents,
                provider outages, model limits, high demand, and events beyond
                our reasonable control may affect access or generation.
              </p>
              <p className="mt-3">
                We may update, replace, limit, suspend, or discontinue all or
                part of the Service. Where reasonably practicable, we will
                provide notice of material changes that affect active paid
                features. Nothing in this section limits rights that
                applicable consumer law gives you.
              </p>
            </section>

            <section id="ads" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                15. Advertising and External Links
              </h2>
              <p className="mt-3">
                AutoSeedance may display advertising or sponsored content through third-party advertising providers. As of December 20, 2026, our Google AdSense application is under review and Google AdSense advertisements are not currently being served on this website. If advertising is enabled in the future, advertisements will be distinguishable from AutoSeedance's own tools and editorial content. Advertising availability and personalization may depend on your location, consent choices, and applicable privacy settings. We do not ask users to click advertisements or interact with them to support the Service.
              </p>
              <p className="mt-3">
                The Service may link to third-party websites, products, or
                services. Those links are provided for convenience and do not
                necessarily mean that we endorse or control the linked
                provider. Your use of an external website or service is
                governed by its own terms and privacy policy. We are not
                responsible for third-party content, products, services, or
                practices.
              </p>
            </section>

            <section id="disclaimers" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                16. AI and General Disclaimers
              </h2>
              <p className="mt-3">
                AI-generated images, videos, text, audio, and other results
                may contain errors, artifacts, inaccuracies, unexpected
                elements, or material that requires further editing. Results
                can vary even when the same prompt or settings are used.
                AutoSeedance does not guarantee that an Output will meet your
                creative, technical, commercial, or legal requirements.
              </p>
              <p className="mt-3">
                Articles, tutorials, examples, prompts, and other information
                published on the website are provided for general
                informational and educational purposes. They are not legal,
                financial, medical, or other professional advice. You should
                independently verify information before relying on it.
              </p>
              <p className="mt-3">
                To the fullest extent permitted by applicable law, the
                Service is provided on an "as is" and "as available" basis.
                We disclaim warranties that cannot lawfully be excluded only
                to the extent permitted by law.
              </p>
            </section>

            <section id="liability" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                17. Limitation of Liability
              </h2>
              <p className="mt-3">
                To the fullest extent permitted by applicable law,
                AutoSeedance will not be liable for indirect, incidental,
                special, exemplary, punitive, or consequential loss, or for
                loss of profits, revenue, business opportunity, goodwill, or
                data arising from or related to your use of the Service.
              </p>
              <p className="mt-3">
                Any liability that cannot be excluded will be limited to the fullest
                extent permitted by the laws that apply to your claim. We do
                not seek to exclude or restrict any mandatory right or remedy
                available to you under applicable consumer protection law.
              </p>
              <p className="mt-3">
                Nothing in these Terms excludes or limits liability, rights,
                or remedies that cannot legally be excluded or limited,
                including any mandatory consumer protection rights that apply
                to you.
              </p>
            </section>

            <section id="indemnity" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                18. Your Responsibility and Indemnification
              </h2>
              <p className="mt-3">
                To the extent permitted by applicable law, you are
                responsible for claims, losses, and reasonable costs arising
                from your unlawful use of the Service, your User Inputs or
                Outputs, your infringement of another person's rights, or
                your material breach of these Terms. This does not require
                you to indemnify us for losses caused by our own unlawful
                conduct or where such an obligation is prohibited by law.
              </p>
            </section>

            <section id="termination" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                19. Suspension and Termination
              </h2>
              <p className="mt-3">
                You may stop using the Service at any time and may request
                account assistance through our Contact page. We may
                temporarily restrict or suspend access, remove content, or
                terminate an account where we reasonably believe it is
                necessary to address a breach of these Terms, suspected
                fraud, security risks, non-payment, abuse, legal requirements,
                or harm to the Service or other users.
              </p>
              <p className="mt-3">
                Where appropriate and reasonably practicable, we may give
                notice and an opportunity to address the issue. Termination
                does not remove payment obligations already incurred or
                provisions that by their nature should continue, including
                intellectual property, disclaimers, liability, and dispute
                provisions. Any remaining credits or refunds will be handled
                under the applicable purchase terms, Refund Policy, and law.
              </p>
            </section>

            <section id="law" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                20. Applicable Law and Disputes
              </h2>
              <p className="mt-3">
                These Terms and any non-contractual obligations arising out
                of or relating to them are governed by the laws of the
                Islamic Republic of Pakistan, without regard to conflict-of-law
                principles. This choice of law does not remove any mandatory
                consumer protection or other rights that apply to you under
                the laws of your country or that cannot lawfully be waived.
              </p>
              <p className="mt-3">
                If you have a concern or dispute about AutoSeedance, please
                contact us first so we can try to resolve it informally. If
                we cannot resolve the matter, it may be brought before the
                competent courts in Pakistan, subject to any mandatory right
                you may have to bring a claim before another court or
                authority. Nothing in these Terms creates a mandatory
                arbitration clause or prevents you from exercising a legal
                right that cannot lawfully be waived.
              </p>
            </section>

            <section id="changes" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                21. Changes to These Terms
              </h2>
              <p className="mt-3">
                We may revise these Terms to reflect changes to the Service,
                our business practices, third-party providers, or applicable
                law. The revised version will be posted on this page with an
                updated "Last updated" date. Changes take effect when posted
                unless a later effective date is stated or applicable law
                requires another process.
              </p>
              <p className="mt-3">
                We encourage you to review this page periodically. Where
                required by law, we will provide additional notice or obtain
                your consent to material changes. If you do not agree to
                revised Terms, stop using the Service.
              </p>
            </section>

            <section id="general" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                22. General Provisions
              </h2>
              <p className="mt-3">
                If any part of these Terms is found to be invalid or
                unenforceable, the remaining provisions will continue to
                apply to the extent permitted by law. A failure to enforce a
                provision is not a waiver of our right to enforce it later.
              </p>
              <p className="mt-3">
                You may not transfer your rights or obligations under these
                Terms without our prior written consent. We may transfer
                these Terms as part of a business reorganization, merger, or
                transfer of the Service, subject to applicable law.
              </p>
              <p className="mt-3">
                These Terms, together with the policies and feature-specific
                terms expressly referenced here, form the agreement between
                you and AutoSeedance concerning the Service. They do not
                create an employment, agency, partnership, or joint venture
                relationship.
              </p>
            </section>

            <section id="contact" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                23. Contact Us
              </h2>
              <p className="mt-3">
                If you have questions about these Terms, your account,
                payments, generated content, or a rights complaint, contact
                AutoSeedance:
              </p>
              <div className="mt-4 rounded-xl border border-border bg-card p-5">
                <p className="font-semibold text-foreground">AutoSeedance</p>
                <p className="mt-1">
                  Service operator: Independently operated from Pakistan.
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:paultonai26@gmail.com"
                    className="text-primary hover:underline"
                  >
                    paultonai26@gmail.com
                  </a>
                </p>
                <p>
                  Contact page:{" "}
                  <a href="/contact" className="text-primary hover:underline">
                    autoseedance.site/contact
                  </a>
                </p>
              </div>
            </section>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Related Legal Pages
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <a
                href="/privacy"
                className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <span className="font-semibold text-foreground">
                  Privacy Policy
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  How information and data are handled.
                </span>
              </a>
              <a
                href="/refund-policy"
                className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <span className="font-semibold text-foreground">
                  Refund Policy
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  Refunds, cancellations, and billing issues.
                </span>
              </a>
              <a
                href="/contact"
                className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <span className="font-semibold text-foreground">
                  Contact Us
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  Get help with the Service or your account.
                </span>
              </a>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
