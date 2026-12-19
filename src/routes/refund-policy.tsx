import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";

const SITE_URL = "https://www.autoseedance.site";

export const Route = createFileRoute("/refund-policy")({
  component: RefundPolicyPage,
  head: () => ({
    meta: [
      { title: "Refund Policy | AutoSeedance" },
      {
        name: "description",
        content:
          "Understand AutoSeedance refund eligibility, PayPal payments, credit adjustments, failed AI generations, and how to request billing support.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Refund Policy | AutoSeedance" },
      {
        property: "og:description",
        content:
          "Clear information about refunds, payment issues, credit adjustments, and cancellation for AutoSeedance purchases.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/refund-policy` },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Refund Policy | AutoSeedance" },
      {
        name: "twitter:description",
        content: "Refund eligibility and billing support for AutoSeedance purchases.",
      },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/refund-policy` }],
  }),
});

function RefundPolicyPage() {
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
              Refund Policy
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Last updated: December 20, 2026
            </p>
            <p className="mt-6 leading-7 text-muted-foreground">
              This Refund Policy explains when you may request a refund or
              credit adjustment for a purchase made through AutoSeedance. It
              applies to paid plans and other paid digital services offered on
              autoseedance.site. Please review it before making a payment.
            </p>
            <p className="mt-3 leading-7 text-muted-foreground">
              This policy should be read with our{" "}
              <Link to="/terms" className="text-primary hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
              . Nothing in this policy limits a consumer right that cannot
              legally be excluded under applicable law.
            </p>
          </header>

          <div className="mt-8 rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Quick summary
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
              <li>Payments are currently processed through PayPal.</li>
              <li>Our current checkout creates a one-time payment and does not automatically renew or charge you again.</li>
              <li>Successful generations and credits already consumed are generally not refundable.</li>
              <li>Duplicate charges, payment errors, and failed generations that consume credits can be reviewed.</li>
              <li>Approved payment refunds are returned through the original payment method where possible.</li>
            </ul>
          </div>

          <div className="mt-10 space-y-10 text-sm leading-7 text-muted-foreground">
            <section>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                1. Payments and purchases
              </h2>
              <p className="mt-3">
                AutoSeedance currently uses PayPal to process paid plan
                purchases. The checkout flow creates a PayPal order in U.S.
                dollars. Before approving payment, review the amount and
                purchase details displayed by AutoSeedance and PayPal. Your
                payment is subject to PayPal's applicable terms and payment
                processing rules.
              </p>
              <p className="mt-3">
                At present, completing checkout authorizes a one-time payment.
                It does not set up an automatic recurring PayPal charge. If
                AutoSeedance introduces recurring billing in the future, the
                renewal amount, billing frequency, and cancellation method
                will be disclosed before you authorize it.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                2. When a refund may be available
              </h2>
              <p className="mt-3">
                We review refund requests individually. A refund or other
                correction may be appropriate in situations such as:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-foreground">Duplicate payment:</strong>{" "}
                  you were charged more than once for the same purchase.
                </li>
                <li>
                  <strong className="text-foreground">Payment completed but purchase not credited:</strong>{" "}
                  PayPal confirms a successful payment, but the related plan
                  or credits were not added to your account and we cannot
                  correct the account promptly.
                </li>
                <li>
                  <strong className="text-foreground">Failed generation:</strong>{" "}
                  a generation fails or is interrupted, credits were deducted,
                  and the missing credits were not automatically restored.
                  We will first review whether the credits can be restored.
                </li>
                <li>
                  <strong className="text-foreground">Material service issue:</strong>{" "}
                  a substantial service failure prevents you from receiving
                  the paid service, and we cannot reasonably resolve the
                  problem or provide the affected service.
                </li>
                <li>
                  <strong className="text-foreground">Incorrect charge:</strong>{" "}
                  the amount captured differs from the amount you authorized
                  and the error is confirmed.
                </li>
              </ul>
              <p className="mt-3">
                These examples describe situations we may review. They do not
                guarantee an automatic refund in every case. We will consider
                the transaction record, service status, credit usage, and any
                rights provided by applicable law.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                3. Purchases that are generally not refundable
              </h2>
              <p className="mt-3">
                Except where applicable law requires otherwise or we confirm
                an exception, refunds are generally not provided for:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Credits already consumed by successful AI image, video, or reel generations.</li>
                <li>Completed generations where the result does not match personal taste or creative expectations, provided the tool worked as described.</li>
                <li>Unused credits or plan benefits simply because you changed your mind or no longer need them after they have been added to your account.</li>
                <li>Free, trial, bonus, or promotional credits, which have no cash value.</li>
                <li>Loss of access or account restrictions resulting from your breach of the Terms of Service or misuse of the platform.</li>
              </ul>
              <p className="mt-3">
                AI outputs can vary and are not guaranteed to meet every
                creative preference. If a generation technically fails or
                credits appear to have been deducted incorrectly, contact us
                so we can investigate rather than treating it as a normal
                completed generation.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                4. Credit adjustments
              </h2>
              <p className="mt-3">
                When a generation fails and credits were deducted, our first
                remedy may be to restore the affected credits to your
                AutoSeedance account. A credit adjustment is not a cash
                refund. If credits cannot reasonably be restored, or the
                underlying paid service was not provided, we may consider a
                refund for the affected amount.
              </p>
              <p className="mt-3">
                Credit balances are usage units, not cash balances or
                transferable funds. Free and promotional credits cannot be
                exchanged for money. The credit costs and plan allowances
                applicable to your purchase are described on the{" "}
                <Link to="/pricing" className="text-primary hover:underline">
                  Pricing page
                </Link>{" "}
                and in the purchase flow.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                5. Cancellations and renewals
              </h2>
              <p className="mt-3">
                AutoSeedance's current PayPal checkout is a one-time payment
                flow and does not automatically renew. You do not need to
                cancel an automatic renewal to prevent another charge under
                this current flow. A refund request for a completed purchase
                is reviewed under the eligibility rules in this policy.
              </p>
              <p className="mt-3">
                If recurring payments or automatic renewals are introduced
                later, the applicable plan page and checkout will explain how
                to cancel future renewals. Cancelling a future renewal would
                not, by itself, create a right to a refund for an earlier
                payment.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                6. How to request a refund or report a billing problem
              </h2>
              <p className="mt-3">
                Contact us using the{" "}
                <Link to="/contact" className="text-primary hover:underline">
                  AutoSeedance Contact page
                </Link>{" "}
                or email{" "}
                <a
                  href="mailto:paultonai26@gmail.com"
                  className="text-primary hover:underline"
                >
                  paultonai26@gmail.com
                </a>
                . To help us locate the payment, include:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>The email address associated with your AutoSeedance account.</li>
                <li>Your PayPal transaction ID or order ID, if available.</li>
                <li>The payment date and amount.</li>
                <li>The plan or purchase involved.</li>
                <li>A short explanation of the issue and any relevant generation or credit details.</li>
              </ul>
              <p className="mt-3">
                Please do not email your password, full payment card number,
                security code, or PayPal login credentials. We may ask for
                reasonable information needed to verify the transaction and
                investigate the request.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                7. Review and refund processing
              </h2>
              <p className="mt-3">
                We will review the information you provide and may check
                payment records, account activity, generation status, and
                credit transactions. If a refund is approved, we will submit
                it through PayPal to the original payment method where
                supported. PayPal and your financial institution control how
                quickly the refunded amount appears in your account.
              </p>
              <p className="mt-3">
                If a payment is still pending, reversed, or disputed through
                PayPal, we may need to wait for the payment status to be
                confirmed before deciding the request. You may also contact
                PayPal about a payment processed through your PayPal account.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                8. Changes to this policy
              </h2>
              <p className="mt-3">
                We may update this policy when our payment process, plans,
                services, or legal obligations change. The current version
                will be published on this page with a revised update date.
                Changes will not remove rights that already apply to a
                completed purchase or rights that cannot legally be waived.
              </p>
            </section>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Related pages
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <Link
                to="/terms"
                className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <span className="font-semibold text-foreground">Terms of Service</span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  Service rules, payments, credits, and account conditions.
                </span>
              </Link>
              <Link
                to="/pricing"
                className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <span className="font-semibold text-foreground">Pricing</span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  Current plans, prices, and credit allowances.
                </span>
              </Link>
              <Link
                to="/privacy"
                className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <span className="font-semibold text-foreground">Privacy Policy</span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  How account and transaction-related information is handled.
                </span>
              </Link>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
