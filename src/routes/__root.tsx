import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
} from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Footer } from "@/components/site/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center grid-bg px-4">
      <div className="max-w-md text-center glass rounded-2xl p-10">
        <h1 className="text-7xl font-display font-bold gradient-text">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          That route doesn't exist in the Auto Seedance universe.
        </p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-md btn-gradient px-4 py-2 text-sm font-medium text-white">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset?: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center glass rounded-2xl p-10">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">Try again or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset?.(); }}
            className="rounded-md btn-gradient px-4 py-2 text-sm font-medium text-white"
          >Try again</button>
          <Link to="/" className="rounded-md border border-border px-4 py-2 text-sm hover:bg-muted/50">Go home</Link>
        </div>
      </div>
    </div>
  );
}

const SITE_URL = "https://www.autoseedance.site";
const GA_MEASUREMENT_ID = "G-KFFD4XT5W6";
const SITE_TITLE = "Auto Seedance — Free AI Image & Video Generator";
const SITE_DESC = "Create stunning AI images and videos for free. Professional AI generation platform powered by Seedream, Veo 3, Meta AI, and Grok. Start with 30 free credits.";
const APP_SHELL_PREFIXES = ["/dashboard", "/auth", "/payment"];
const APP_SHELL_EXACT = new Set(["/login", "/signup", "/forgot-password", "/reset-password"]);

function isAppShellRoute(pathname: string) {
  return APP_SHELL_EXACT.has(pathname) || APP_SHELL_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "MktAdEwJLh_fCrckaz6WQtpgSdQ1NIw2ZzBrPDD6cKo" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { name: "author", content: "Auto Seedance" },
      { name: "theme-color", content: "#FAF8F5" },
      { name: "color-scheme", content: "light" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-video-preview:-1, max-snippet:-1" },
      { name: "googlebot", content: "index, follow, max-snippet:-1" },
      { property: "og:site_name", content: "Auto Seedance" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Auto Seedance AI image and video generation platform" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESC },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:image:alt", content: "Auto Seedance AI image and video generation platform" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "preconnect", href: "https://vcercajwtbjbvjhzivjb.supabase.co" },
      { rel: "dns-prefetch", href: "https://fonts.googleapis.com" },
      { rel: "dns-prefetch", href: "https://fonts.gstatic.com" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Auto Seedance",
          url: `${SITE_URL}/`,
          logo: `${SITE_URL}/android-chrome-512x512.png`,
          description: "AI image, video, and short-form content creation platform for creators.",
        }),
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const ADSENSE_SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2817573116229045";

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const showFooter = !isAppShellRoute(location.pathname);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isAppShellRoute(location.pathname) || location.pathname === "/blog/search") return;
    const robotsMeta = document.querySelector('meta[name="robots"]')?.getAttribute("content") || "";
    if (/noindex/i.test(robotsMeta)) return;

    let cancelled = false;
    const loadThirdPartyScripts = () => {
      if (cancelled) return;
      const analyticsWindow = window as Window & {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
      };
      analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
      analyticsWindow.gtag = analyticsWindow.gtag || function (...args: unknown[]) {
        analyticsWindow.dataLayer?.push(args);
      };
      analyticsWindow.gtag("js", new Date());
      analyticsWindow.gtag("config", GA_MEASUREMENT_ID);

      if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
        const analyticsScript = document.createElement("script");
        analyticsScript.async = true;
        analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
        document.head.appendChild(analyticsScript);
      }
      if (!document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) {
        const adsScript = document.createElement("script");
        adsScript.async = true;
        adsScript.src = ADSENSE_SRC;
        adsScript.crossOrigin = "anonymous";
        document.head.appendChild(adsScript);
      }
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(loadThirdPartyScripts, { timeout: 4000 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }
    const timeoutId = window.setTimeout(loadThirdPartyScripts, 1800);
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [location.pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <html lang="en" style={{ colorScheme: "light" }}>
        <head>
          <HeadContent />
        </head>
        <body>
          <Outlet />
          {showFooter && <Footer />}
          <Toaster richColors position="top-right" />
        </body>
      </html>
    </QueryClientProvider>
  );
}
