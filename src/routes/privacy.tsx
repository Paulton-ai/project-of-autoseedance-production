import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy | AutoSeedance" },
      { name: "description", content: "Learn how AutoSeedance collects, uses, and protects account information, AI prompts, uploaded files, and payment-related information." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Privacy Policy | AutoSeedance" },
      { property: "og:description", content: "How AutoSeedance handles account, AI generation, payment, cookie, and advertising information." },
      { property: "og:url", content: "https://www.autoseedance.site/privacy" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Privacy Policy | AutoSeedance" },
      { name: "twitter:description", content: "How AutoSeedance handles information and protects user privacy." },
    ],
    links: [{ rel: "canonical", href: "https://www.autoseedance.site/privacy" }],
  }),
});

const paragraphClass = "mt-3 text-sm leading-7 text-muted-foreground";
const headingClass = "mt-9 font-display text-xl font-semibold text-foreground";
const linkClass = "text-primary underline-offset-4 hover:underline";

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pb-24 pt-36 sm:pt-40">
        <article className="mx-auto max-w-3xl px-4">
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground">Privacy Policy</h1>
          <p className="mt-2 text-xs text-muted-foreground">Last updated: December 20, 2026</p>

          <p className="mt-6 text-sm leading-7 text-muted-foreground">
            AutoSeedance ("AutoSeedance," "we," "us," or "our") respects your privacy. This Privacy Policy explains how we collect, use, process, and protect information when you visit{" "}
            <a className={linkClass} href="https://www.autoseedance.site">autoseedance.site</a>, create an account, use our AI image, video, and reel creation tools, contact us, or otherwise interact with our website and services.
          </p>
          <p className={paragraphClass}>
            We aim to explain our privacy practices in clear and straightforward language, including how account information, prompts, uploaded files, browser technologies, payment services, and third-party AI providers may be involved in providing our features.
          </p>
          <p className={paragraphClass}>
            By using AutoSeedance, you acknowledge that you have read this Privacy Policy. Where applicable law requires consent for a particular activity, we will rely on the appropriate consent or other lawful basis.
          </p>

          <h2 className={headingClass}>1. Who We Are and Who This Policy Covers</h2>
          <p className={paragraphClass}>AutoSeedance is an online creative platform that provides AI-powered tools for creating images, videos, and social media reels.</p>
          <p className={paragraphClass}>This Privacy Policy applies to information processed through:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li>Our website at <a className={linkClass} href="https://www.autoseedance.site">https://www.autoseedance.site</a>.</li>
            <li>User registration and account-related features.</li>
            <li>AI image, video, and reel creation tools.</li>
            <li>Prompts, instructions, and files submitted through our tools.</li>
            <li>Payment and credit-related transactions.</li>
            <li>Support requests and other communications with us.</li>
          </ul>
          <p className={paragraphClass}>This policy does not govern independent third-party websites or services that you may visit through links on AutoSeedance. Those services have their own privacy policies and practices.</p>

          <h2 className={headingClass}>2. Information We Collect</h2>
          <p className={paragraphClass}>The information we process depends on how you use AutoSeedance.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">Information You Provide</h3>
          <p className={paragraphClass}>When you interact with our website, you may provide:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li><strong>Account information:</strong> Your email address and account-related information when you register or sign in.</li>
            <li><strong>Prompts and instructions:</strong> Text prompts, creative instructions, and settings submitted to our AI tools.</li>
            <li><strong>Uploaded content:</strong> Images, videos, audio, and other supported files that you submit for processing.</li>
            <li><strong>Support communications:</strong> Your email address and the information included in messages you send to us.</li>
            <li><strong>Transaction information:</strong> Information associated with purchases, credits, or paid services.</li>
          </ul>
          <p className={paragraphClass}>Please avoid including passwords, payment card details, government identification numbers, or other highly sensitive information in prompts or uploaded content unless a feature specifically requires it.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">Information Collected Automatically</h3>
          <p className={paragraphClass}>Certain technical information may be processed by our website infrastructure and service providers when you visit AutoSeedance. This may include:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li>IP address and approximate location derived from it.</li>
            <li>Browser type and version.</li>
            <li>Device type and operating system.</li>
            <li>Pages and features accessed.</li>
            <li>Date and time of requests.</li>
            <li>Referring pages or websites.</li>
            <li>Technical errors and diagnostic information.</li>
          </ul>
          <p className={paragraphClass}>This information may be used to maintain website functionality, troubleshoot issues, and protect the platform.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">Account and Session Information</h3>
          <p className={paragraphClass}>AutoSeedance uses Supabase authentication services for account-related functionality. Information required to authenticate users and maintain account sessions may be processed through these services.</p>
          <p className={paragraphClass}>Our website also uses browser storage for authentication sessions and related functionality. Clearing browser storage or disabling required browser features may affect your ability to remain signed in or use certain features.</p>

          <h2 className={headingClass}>3. How We Use Information</h2>
          <p className={paragraphClass}>We may use information for purposes such as:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li>Creating and maintaining user accounts.</li>
            <li>Providing access to AI image, video, and reel creation tools.</li>
            <li>Processing prompts and files submitted for generation.</li>
            <li>Returning generated results and related generation information.</li>
            <li>Managing applicable credits and transactions.</li>
            <li>Processing and supporting purchases.</li>
            <li>Responding to support requests and feedback.</li>
            <li>Maintaining website functionality and reliability.</li>
            <li>Diagnosing technical errors.</li>
            <li>Protecting against fraud, abuse, and unauthorized access.</li>
            <li>Enforcing our Terms of Service.</li>
            <li>Meeting applicable legal obligations.</li>
          </ul>

          <h2 className={headingClass}>4. AI Prompts, Uploaded Files, and Generated Content</h2>
          <p className={paragraphClass}>AutoSeedance provides tools that allow users to submit creative instructions and media for AI-assisted processing.</p>
          <p className={paragraphClass}>When you use these tools:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li>Your prompts and selected generation settings are processed to fulfill your request.</li>
            <li>Uploaded images, videos, audio, and other supported files may be transmitted to the relevant AI processing service.</li>
            <li>Our AI processing provider, <strong>fal.ai</strong>, may process prompts, files, and other information necessary to perform the requested generation.</li>
            <li>Generated results may be returned to your browser or made available through the relevant tool interface.</li>
          </ul>
          <p className={paragraphClass}>Files submitted through our AI tools are handled for processing as part of the requested operation. AutoSeedance is not presented as a permanent file-storage or backup service.</p>
          <p className={paragraphClass}>Some technical records, account information, transaction records, or security logs may be retained separately where reasonably necessary to operate the service, resolve issues, prevent abuse, or meet legal obligations.</p>
          <p className={paragraphClass}>Processing and retention arrangements may depend on the feature and the third-party provider involved. We do not promise a universal deletion time for every uploaded file, generated result, or provider-side record.</p>
          <p className={paragraphClass}>You are responsible for ensuring that you have the rights and permissions needed to upload and process the content you submit.</p>
          <p className={paragraphClass}>For more information about fal.ai's practices, review its <a className={linkClass} href="https://fal.ai/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>.</p>

          <h2 className={headingClass}>5. Third-Party Service Providers</h2>
          <p className={paragraphClass}>AutoSeedance relies on third-party services to support parts of its operation.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">Supabase</h3>
          <p className={paragraphClass}>We use Supabase authentication services for account-related functionality, including authentication and session management. Information required to provide these functions may be processed through Supabase infrastructure.</p>
          <p className={paragraphClass}>Review the <a className={linkClass} href="https://supabase.com/privacy" target="_blank" rel="noreferrer">Supabase Privacy Policy</a>.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">fal.ai</h3>
          <p className={paragraphClass}>We use fal.ai for AI processing associated with our creative tools. When you submit a prompt, image, video, audio file, or other supported input for generation, the information necessary to fulfill that request may be transmitted to and processed by fal.ai. The processing of information by fal.ai is subject to its applicable terms and privacy practices.</p>
          <p className={paragraphClass}>Review the <a className={linkClass} href="https://fal.ai/privacy" target="_blank" rel="noreferrer">fal.ai Privacy Policy</a>.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">PayPal</h3>
          <p className={paragraphClass}>AutoSeedance uses PayPal as a payment provider for applicable purchases and transactions. When you make a payment, PayPal may collect and process payment information, transaction details, and other information necessary to complete the transaction, prevent fraud, and provide its payment services.</p>
          <p className={paragraphClass}>Payment information collected directly by PayPal is subject to PayPal's own privacy practices and terms. AutoSeedance may receive transaction-related information necessary to confirm or support a purchase, such as payment status and transaction references.</p>
          <p className={paragraphClass}>Review the <a className={linkClass} href="https://www.paypal.com/us/legalhub/privacy-full" target="_blank" rel="noreferrer">PayPal Privacy Statement</a>.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">Other Operational Providers</h3>
          <p className={paragraphClass}>Other service providers may support website hosting, security, technical operations, and customer support. We aim to limit the information involved to what is reasonably necessary for the relevant service or operation.</p>

          <h2 className={headingClass}>6. Cookies and Similar Technologies</h2>
          <p className={paragraphClass}>Websites and online services may use cookies, browser storage, pixels, web beacons, and similar technologies.</p>
          <p className={paragraphClass}>AutoSeedance uses browser storage for account and session functionality. Depending on the services enabled and how you interact with the website, other technologies may also be used by our website infrastructure or third-party providers.</p>
          <p className={paragraphClass}>These technologies may serve purposes such as:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li>Maintaining account sessions.</li><li>Supporting security and essential website functions.</li><li>Remembering certain browser or user preferences.</li><li>Supporting technical operations.</li><li>Measuring website performance where applicable.</li><li>Supporting advertising technologies if advertising is introduced.</li>
          </ul>
          <p className={paragraphClass}>You can manage or delete cookies and browser storage through your browser settings. Blocking essential storage may prevent some account or website features from working properly.</p>
          <p className={paragraphClass}><strong>Cookie consent choices:</strong> AutoSeedance does not currently provide a site-wide cookie consent banner or preference-management interface. You can manage or delete cookies and browser storage through your browser settings, but browser controls do not replace consent where applicable law requires it. Before enabling advertising or other non-essential technologies that require prior consent, we will implement an appropriate consent mechanism and respect users' choices.</p>
          <p className={paragraphClass}><strong>Advertising cookies:</strong> If advertising is enabled in the future, Google and other authorized advertising partners may place or read cookies and similar identifiers on your browser to deliver, personalize, limit, and measure ads, detect invalid traffic, and prevent fraud. Some advertising cookies may remain on your device for a period set by the provider. These are third-party technologies and are governed by the relevant provider's policies. Non-essential advertising cookies will only be activated where the required consent or other legal permission has been obtained. You will be able to change or withdraw consent through the cookie preference tool when it is implemented.</p>
          <p className={paragraphClass}>At present, AutoSeedance does not have a site-wide cookie consent banner or preference centre. The AdSense application is under review and Google ads are not currently being served. We will configure an appropriate consent management platform before enabling advertising where required. This policy statement is not a claim that a consent banner or opt-out control is already active.</p>
          <p className={paragraphClass}>Before serving personalized Google ads to users in the European Economic Area, the United Kingdom, or Switzerland, AutoSeedance will use a Google-certified consent management platform (CMP) integrated with the IAB Transparency and Consent Framework, as required by Google's publisher requirements.</p>

          <h2 className={headingClass}>7. Advertising, Google AdSense, and Advertising Cookies</h2>
          <p className={paragraphClass}>AutoSeedance has submitted its website to Google AdSense and the application is currently under review. Google AdSense advertisements are not currently being served on AutoSeedance. If the application is approved and advertising is enabled, Google and its advertising partners may use cookies, web beacons, IP addresses, browser information, or similar technologies to deliver and measure advertisements, prevent fraud, and support advertising-related operations.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">Google Advertising Cookies</h3>
          <p className={paragraphClass}>If Google advertising services are enabled on AutoSeedance, third-party vendors, including Google, may use cookies to serve advertisements based on a user's previous visits to this website or other websites. Google's use of advertising cookies may enable Google and its partners to display advertisements based on visits to AutoSeedance and other websites.</p>
          <p className={paragraphClass}>For more information, visit <a className={linkClass} href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">How Google uses information from sites or apps that use its services</a>.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">Managing Personalized Advertising</h3>
          <p className={paragraphClass}>Users may manage or opt out of personalized advertising through:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li><a className={linkClass} href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Google Ads Settings</a>.</li>
            <li><a className={linkClass} href="https://www.aboutads.info/choices" target="_blank" rel="noreferrer">AboutAds.info Choices</a>.</li>
            <li><a className={linkClass} href="https://www.youronlinechoices.eu/" target="_blank" rel="noreferrer">Your Online Choices</a> for applicable European users.</li>
          </ul>
          <p className={paragraphClass}>Changing advertising preferences does not necessarily stop all advertising. Users may continue to see non-personalized or contextual advertisements.</p>
          <p className={paragraphClass}>If AutoSeedance introduces additional advertising networks or vendors, their identities, relevant privacy information, and available opt-out choices will be disclosed as applicable.</p>
          <p className={paragraphClass}>For further information, review Google's <a className={linkClass} href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer">Advertising Privacy Policy</a>.</p>

          <h2 className={headingClass}>8. Analytics and Search Performance</h2>
          <p className={paragraphClass}>AutoSeedance uses Google Search Console to monitor website search visibility and technical search performance.</p>
          <p className={paragraphClass}>Search Console provides website owners with reports that may include:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li>Search queries associated with website visibility.</li><li>Search impressions and clicks.</li><li>Pages appearing in Google Search.</li><li>Search performance by country and device.</li><li>Indexing and technical search information.</li>
          </ul>
          <p className={paragraphClass}>These reports help us understand how our website appears in Google Search and identify potential indexing or visibility issues.</p>
          <p className={paragraphClass}>Google Search Console is not the same as Google Analytics. This policy does not claim that Google Analytics is installed or used on AutoSeedance.</p>
          <p className={paragraphClass}>For more information, review <a className={linkClass} href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google's Privacy Policy</a>.</p>

          <h2 className={headingClass}>9. How We Share Information</h2>
          <p className={paragraphClass}>We do not sell personal information for money as a standalone product. Depending on applicable privacy laws, certain advertising or technology practices may be treated differently under specific legal definitions.</p>
          <p className={paragraphClass}>We may disclose or make information available to third parties in circumstances such as:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li><strong>Service providers:</strong> To operate authentication, hosting, security, and technical infrastructure.</li>
            <li><strong>AI processing providers:</strong> When information is needed to fulfill an AI generation request.</li>
            <li><strong>Payment providers:</strong> When processing a purchase or other applicable transaction.</li>
            <li><strong>Advertising providers:</strong> If advertising services are introduced and information processing is necessary to provide or measure advertisements.</li>
            <li><strong>Legal and regulatory authorities:</strong> Where disclosure is required by applicable law or valid legal process.</li>
            <li><strong>Business transfers:</strong> Where information is reasonably necessary in connection with a merger, acquisition, restructuring, or transfer of business assets.</li>
          </ul>
          <p className={paragraphClass}>We aim to limit disclosures to information reasonably necessary for the relevant purpose.</p>

          <h2 className={headingClass}>10. Payment Information and Transactions</h2>
          <p className={paragraphClass}>AutoSeedance uses PayPal for applicable payment transactions. When you complete a purchase, PayPal processes payment information under its own privacy policy and terms.</p>
          <p className={paragraphClass}>AutoSeedance may receive transaction-related information needed to confirm a payment, manage applicable credits, provide purchase support, or resolve a transaction issue.</p>
          <p className={paragraphClass}>We do not claim to store complete payment card details collected directly by PayPal.</p>
          <p className={paragraphClass}>For more information, review the <a className={linkClass} href="https://www.paypal.com/us/legalhub/privacy-full" target="_blank" rel="noreferrer">PayPal Privacy Statement</a>.</p>

          <h2 className={headingClass}>11. Data Retention and Deletion</h2>
          <p className={paragraphClass}>We retain information only for as long as reasonably necessary for the purposes described in this Privacy Policy, subject to applicable legal obligations.</p>
          <p className={paragraphClass}>Different categories of information may have different retention needs:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li><strong>Account information:</strong> May be retained while an account is active and for a reasonable period afterward where needed for security, support, or legal obligations.</li>
            <li><strong>Prompts and uploaded files:</strong> May be processed temporarily to fulfill a requested generation. We do not promise a fixed deletion period for every processing provider.</li>
            <li><strong>Technical and security records:</strong> May be retained where needed to diagnose problems and protect the service.</li>
            <li><strong>Transaction-related information:</strong> May be retained where necessary for billing support, accounting, dispute resolution, or legal compliance.</li>
            <li><strong>Support communications:</strong> May be retained as needed to respond to requests and maintain relevant support records.</li>
          </ul>
          <p className={paragraphClass}>If you want to request access to or deletion of information associated with your account, contact us using the details in the Contact Us section.</p>
          <p className={paragraphClass}>Some information may need to be retained where required by law or reasonably necessary for security, fraud prevention, dispute resolution, or other permitted purposes.</p>

          <h2 className={headingClass}>12. Data Security</h2>
          <p className={paragraphClass}>We use reasonable technical and organizational measures designed to protect information processed through AutoSeedance. These measures are intended to reduce the risk of unauthorized access, disclosure, alteration, loss, or misuse.</p>
          <p className={paragraphClass}>However, no website, internet transmission, or electronic storage method can be guaranteed to be completely secure.</p>
          <p className={paragraphClass}>You should use a strong, unique password for your account and avoid submitting sensitive information through prompts or uploaded files.</p>

          <h2 className={headingClass}>13. Your Privacy Rights and Choices</h2>
          <p className={paragraphClass}>Depending on your location and applicable privacy laws, you may have rights relating to your personal information.</p>
          <p className={paragraphClass}>These rights may include:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-muted-foreground">
            <li>Requesting access to personal information.</li><li>Requesting correction of inaccurate information.</li><li>Requesting deletion of eligible information.</li><li>Requesting a copy or export of certain information.</li><li>Objecting to or restricting certain processing.</li><li>Withdrawing consent where processing relies on consent.</li><li>Exercising applicable rights relating to personalized advertising.</li>
          </ul>
          <p className={paragraphClass}>To make a privacy request, contact us through our <a className={linkClass} href="/contact">Contact page</a>.</p>
          <p className={paragraphClass}>We may need to verify your identity before responding. Certain information may be retained where a legal obligation or permitted exception applies.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">European Economic Area, United Kingdom, and Similar GDPR Rights</h3>
          <p className={paragraphClass}>If the General Data Protection Regulation (GDPR), UK GDPR, or similar data-protection law applies to you, you may have the right to access your personal data, correct inaccurate data, request erasure, restrict or object to certain processing, receive eligible data in a portable format, and withdraw consent where consent is the legal basis. You may also have the right to complain to your local data-protection supervisory authority.</p>
          <p className={paragraphClass}>Where applicable, our legal basis for processing may include performing a contract or taking steps at your request, pursuing legitimate interests such as securing and improving the service, complying with legal obligations, or obtaining your consent for activities that require it. You may object to processing based on legitimate interests where the law provides that right. Withdrawing consent does not affect processing carried out before withdrawal.</p>
          <h3 className="mt-5 text-base font-semibold text-foreground">California Residents: CCPA/CPRA</h3>
          <p className={paragraphClass}>If you are a California resident covered by the California Consumer Privacy Act, as amended by the California Privacy Rights Act (CCPA/CPRA), you may have rights to know and access the categories and specific pieces of personal information collected about you, request deletion or correction, obtain information about disclosures, and opt out of the sale or sharing of personal information for cross-context behavioural advertising. You may also have the right to limit certain uses or disclosures of sensitive personal information, where applicable, and not to receive discriminatory treatment for exercising your privacy rights.</p>
          <p className={paragraphClass}>The categories of information described in this policy may include identifiers and account details, internet or electronic network activity and device information, user-submitted content, and transaction-related information. We use these categories for the purposes explained above and disclose relevant information to service providers and other recipients described in this policy. We do not sell personal information for money. If future advertising or other practices constitute "sharing" or a "sale" under applicable California law, we will provide the legally required notice and an effective opt-out method before or when those practices begin. At present, AutoSeedance does not claim to have an active "Do Not Sell or Share My Personal Information" control.</p>
          <p className={paragraphClass}>You may submit a request through our <a className={linkClass} href="/contact">Contact page</a>. We may ask for information reasonably necessary to verify your identity and authority. An authorized agent may submit a request where permitted by law and where required proof of authorization is provided. We will respond within the timeframes required by applicable law.</p>

          <h2 className={headingClass}>14. International Data Processing</h2>
          <p className={paragraphClass}>AutoSeedance uses third-party services that may process information in locations outside the country where a user lives. As a result, information submitted through the website may be processed in countries with data-protection rules that differ from those in your location.</p>
          <p className={paragraphClass}>Where applicable law requires safeguards for international transfers, the relevant safeguards should be applied by the responsible parties.</p>

          <h2 className={headingClass}>15. Children's Privacy</h2>
          <p className={paragraphClass}>AutoSeedance is not intended to encourage children to submit personal information or sensitive content.</p>
          <p className={paragraphClass}>We do not knowingly collect personal information from children where doing so would violate applicable law.</p>
          <p className={paragraphClass}>If you believe a child has provided personal information through our website in circumstances that are not permitted, please contact us so that we can review the request and take appropriate action.</p>

          <h2 className={headingClass}>16. Third-Party Websites and External Links</h2>
          <p className={paragraphClass}>AutoSeedance may contain links to external websites, services, or resources. These links are provided for convenience or to help users access relevant information.</p>
          <p className={paragraphClass}>We do not control the privacy practices, security, or content of independent third-party websites. When you follow an external link, the privacy policy and terms of that third party apply. We encourage you to review those documents before submitting personal information or using an external service.</p>

          <h2 className={headingClass}>17. Changes to This Privacy Policy</h2>
          <p className={paragraphClass}>We may update this Privacy Policy when our website features, service providers, data practices, advertising arrangements, or legal obligations change.</p>
          <p className={paragraphClass}>When we make changes, we will publish the revised policy on this page and update the "Last updated" date.</p>
          <p className={paragraphClass}>We encourage users to review this page periodically to remain informed about how AutoSeedance handles information.</p>

          <h2 className={headingClass}>18. Contact Us</h2>
          <p className={paragraphClass}>If you have questions about this Privacy Policy, want to make a privacy-related request, or need help understanding how information is handled, contact us:</p>
          <div className="mt-3 space-y-2 text-sm leading-7 text-muted-foreground">
            <p><strong>Website:</strong> <a className={linkClass} href="https://www.autoseedance.site">https://www.autoseedance.site</a></p>
            <p><strong>Contact page:</strong> <a className={linkClass} href="https://www.autoseedance.site/contact">https://www.autoseedance.site/contact</a></p>
            <p><strong>Email:</strong> <a className={linkClass} href="mailto:paultonai26@gmail.com">paultonai26@gmail.com</a></p>
          </div>
          <p className={paragraphClass}>Please include enough information for us to understand your request, but do not send passwords, payment card details, or other sensitive credentials by email.</p>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="font-display text-2xl font-semibold text-foreground">Related Legal Pages</h2>
            <p className="mt-2 text-sm text-muted-foreground">For additional information about using AutoSeedance, please review these pages.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <a href="/terms" className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
                <h3 className="font-semibold text-foreground group-hover:text-primary">Terms of Service</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Website usage, accounts, and service conditions.</p>
                <span className="mt-4 inline-block text-sm font-medium text-primary">Read terms <span aria-hidden="true">→</span></span>
              </a>
              <a href="/refund-policy" className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
                <h3 className="font-semibold text-foreground group-hover:text-primary">Refund Policy</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Payments, credits, and refund conditions.</p>
                <span className="mt-4 inline-block text-sm font-medium text-primary">Read policy <span aria-hidden="true">→</span></span>
              </a>
              <a href="/contact" className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
                <h3 className="font-semibold text-foreground group-hover:text-primary">Contact Us</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Questions and privacy-related requests.</p>
                <span className="mt-4 inline-block text-sm font-medium text-primary">Contact us <span aria-hidden="true">→</span></span>
              </a>
            </div>
          </div>
          <p className="mt-8 border-t border-border pt-6 text-xs leading-6 text-muted-foreground">
            This Privacy Policy is intended to describe AutoSeedance's current practices and planned advertising disclosures. Third-party services remain subject to their own applicable privacy policies and terms.
          </p>
        </article>
      </section>
    </div>
  );
}
