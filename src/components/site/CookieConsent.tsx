import { useEffect, useState } from "react";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";

type ConsentChoice = {
  necessary: true;
  advertising: boolean;
  savedAt: string;
};

const CONSENT_KEY = "autoseedance_cookie_consent_v1";
const ADSENSE_SRC =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2817573116229045";

function readSavedChoice(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentChoice>;
    if (parsed.necessary !== true || typeof parsed.advertising !== "boolean") return null;
    return {
      necessary: true,
      advertising: parsed.advertising,
      savedAt: typeof parsed.savedAt === "string" ? parsed.savedAt : "",
    };
  } catch {
    return null;
  }
}

function applyChoice(choice: ConsentChoice) {
  if (!choice.advertising) return;
  if (document.querySelector('script[data-autoseedance-adsense="true"]')) return;

  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.dataset.autoseedanceAdsense = "true";
  script.src = ADSENSE_SRC;
  document.head.appendChild(script);
}

export function CookieConsent() {
  const [choice, setChoice] = useState<ConsentChoice>({
    necessary: true,
    advertising: false,
    savedAt: "",
  });
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [advertisingEnabled, setAdvertisingEnabled] = useState(false);

  useEffect(() => {
    const saved = readSavedChoice();
    if (saved) {
      setChoice(saved);
      setAdvertisingEnabled(saved.advertising);
      applyChoice(saved);
    } else {
      setVisible(true);
    }
  }, []);

  function saveChoice(advertising: boolean) {
    const next: ConsentChoice = {
      necessary: true,
      advertising,
      savedAt: new Date().toISOString(),
    };
    const wasAdvertisingEnabled = choice.advertising;
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    } catch {
      // The banner remains usable when browser storage is unavailable.
    }
    setChoice(next);
    setAdvertisingEnabled(advertising);
    setVisible(false);
    setSettingsOpen(false);
    if (advertising) applyChoice(next);
    if (wasAdvertisingEnabled && !advertising) window.location.reload();
  }

  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => {
          setAdvertisingEnabled(choice.advertising);
          setSettingsOpen(true);
          setVisible(true);
        }}
        className="fixed bottom-4 left-4 z-[90] inline-flex items-center gap-2 rounded-full border border-border bg-background/95 px-4 py-2.5 text-xs font-semibold text-foreground shadow-lg backdrop-blur transition hover:border-primary hover:text-primary"
        aria-label="Open cookie settings"
      >
        <Cookie className="size-4" />
        Cookie settings
      </button>
    );
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[100] p-3 sm:p-5"
      role="dialog"
      aria-modal="false"
      aria-label="Cookie and privacy preferences"
    >
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-background shadow-[0_18px_60px_rgba(0,0,0,0.22)]">
        <div className="flex flex-col gap-4 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <Cookie className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-foreground">
                  Your privacy matters
                </h2>
                <button
                  type="button"
                  onClick={() => saveChoice(false)}
                  className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  aria-label="Reject optional cookies and close"
                >
                  <X className="size-4" />
                </button>
              </div>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                AutoSeedance uses essential browser storage to keep the website and account features working. With your permission, we may also load Google advertising technologies. You can accept, reject, or customize optional advertising cookies at any time.
              </p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                Read our <a href="/privacy" className="font-medium text-primary underline underline-offset-4">Privacy Policy</a> to learn more.
              </p>
            </div>
          </div>

          {settingsOpen && (
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">Essential storage</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">Required for core site functions, security, and account sessions. Always active.</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  <ShieldCheck className="size-3.5" /> Always on
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">Advertising</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">Allows Google AdSense technologies to load if advertising is enabled on the website.</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={advertisingEnabled}
                  onClick={() => setAdvertisingEnabled((current) => !current)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${advertisingEnabled ? "bg-primary" : "bg-muted-foreground/40"}`}
                >
                  <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-all ${advertisingEnabled ? "left-[22px]" : "left-0.5"}`} />
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={() => saveChoice(false)}
              className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted"
            >
              Reject optional
            </button>
            <button
              type="button"
              onClick={() => {
                if (settingsOpen) saveChoice(advertisingEnabled);
                else setSettingsOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted"
            >
              <Settings2 className="size-4" />
              {settingsOpen ? "Save preferences" : "Customize"}
            </button>
            <button
              type="button"
              onClick={() => saveChoice(true)}
              className="rounded-xl btn-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              Accept all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
