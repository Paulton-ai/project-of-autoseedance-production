import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Sparkles, Image as ImageIcon, Video, Film, LayoutDashboard, LogOut, ChevronDown, Coins, Calculator } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import type { Tables } from "@/integrations/supabase/types";

type AuthServices = {
  supabase: typeof import("@/integrations/supabase/client").supabase;
  signOut: typeof import("@/lib/auth").signOut;
};

export function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<Tables<"credit_wallets"> | null>(null);
  const [services, setServices] = useState<AuthServices | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let channel: ReturnType<AuthServices["supabase"]["channel"]> | null = null;
    let currentUid: string | null = null;
    let authSubscription: { unsubscribe: () => void } | null = null;

    const setup = async () => {
      const [{ supabase }, { signOut }] = await Promise.all([
        import("@/integrations/supabase/client"),
        import("@/lib/auth"),
      ]);
      if (disposed) return;

      setServices({ supabase, signOut });

      const fetchWallet = async (uid: string) => {
        const { data } = await supabase.from("credit_wallets").select("*").eq("user_id", uid).maybeSingle();
        if (!disposed) setWallet(data as Tables<"credit_wallets"> | null);
      };

      const setupRealtime = (uid: string) => {
        if (channel) supabase.removeChannel(channel);
        channel = supabase
          .channel(`wallet-changes-navbar-${uid}`)
          .on("postgres_changes", { event: "*", schema: "public", table: "credit_wallets", filter: `user_id=eq.${uid}` }, () => {
            void fetchWallet(uid);
          })
          .subscribe();
      };

      const { data } = await supabase.auth.getUser();
      if (disposed) return;
      setUser(data.user);
      if (data.user) {
        currentUid = data.user.id;
        await fetchWallet(data.user.id);
        setupRealtime(data.user.id);
      }

      const { data: authData } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
        if (session?.user) {
          currentUid = session.user.id;
          void fetchWallet(session.user.id);
          setupRealtime(session.user.id);
        } else {
          currentUid = null;
          setWallet(null);
          if (channel) {
            supabase.removeChannel(channel);
            channel = null;
          }
        }
      });
      authSubscription = authData.subscription;

      const onFocus = () => {
        if (currentUid) void fetchWallet(currentUid);
      };
      window.addEventListener("focus", onFocus);
      (authSubscription as any).__cleanupFocus = () => window.removeEventListener("focus", onFocus);
    };

    void setup();

    return () => {
      disposed = true;
      authSubscription?.unsubscribe();
      (authSubscription as any)?.__cleanupFocus?.();
      if (channel && services?.supabase) services.supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 24 || currentScrollY < lastScrollY) {
        setHeaderVisible(true);
      } else if (currentScrollY > 80) {
        setHeaderVisible(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleLogout() {
    if (services) await services.signOut();
    setDropdownOpen(false);
    navigate({ to: "/", replace: true });
  }

  const displayName = user?.user_metadata?.display_name || user?.email?.split("@")[0] || "Account";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-transform duration-300 ease-in-out ${headerVisible ? "translate-y-0" : "-translate-y-full"}`}>
      <div className="mx-auto max-w-7xl px-4 mt-4">
        <div className="glass rounded-2xl px-5 py-3 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg shrink-0">
            <span className="size-8 rounded-lg btn-gradient grid place-items-center"><Sparkles className="size-4 text-white" /></span>
            <span className="gradient-text">Auto Seedance</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="/#tools" className="hover:text-foreground transition">Features</a>
            <Link to="/pricing" className="hover:text-foreground transition">Pricing</Link>
            <div className="relative group">
              <button className="hover:text-foreground transition flex items-center gap-1.5 py-2">Tools <ChevronDown className="size-3.5" /></button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible focus-within:opacity-100 focus-within:visible transition">
                <div className="w-64 rounded-xl border border-border bg-background/95 backdrop-blur shadow-lg overflow-hidden">
                  <Link to="/tools/image" className="flex items-center gap-2 px-4 py-3 hover:bg-muted transition"><ImageIcon className="size-4 text-muted-foreground" /> Image Generation</Link>
                  <Link to="/tools/video" className="flex items-center gap-2 px-4 py-3 hover:bg-muted transition"><Video className="size-4 text-muted-foreground" /> Video Generation</Link>
                  <Link to="/tools/reel-studio" className="flex items-center gap-2 px-4 py-3 hover:bg-muted transition"><Film className="size-4 text-muted-foreground" /> Reel Generator</Link>
                  <Link to="/tools/ai-cost-calculator" className="flex items-center gap-2 px-4 py-3 hover:bg-muted transition"><Calculator className="size-4 text-muted-foreground" /> AI Cost Calculator</Link>
                </div>
              </div>
            </div>
            <Link to="/blog" className="hover:text-foreground transition">Blog</Link>
            <Link to="/about" className="hover:text-foreground transition">About Us</Link>
          </nav>

          <div className="flex items-center gap-2">
            {user ? <>
              {wallet && <Link to="/dashboard/credits" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/50 hover:bg-muted transition text-sm"><Coins className="size-3.5 text-primary" /><span className="font-medium">{wallet.balance.toLocaleString()}</span></Link>}
              <div className="relative" ref={dropdownRef}>
                <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/50 hover:bg-muted transition text-sm">
                  <div className="size-7 rounded-full btn-gradient grid place-items-center text-white text-xs font-bold">{initials}</div>
                  <span className="hidden sm:block max-w-[100px] truncate">{displayName}</span>
                  <ChevronDown className="size-3.5 text-muted-foreground" />
                </button>
                {dropdownOpen && <div className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-border bg-background/95 backdrop-blur shadow-lg overflow-hidden z-50">
                  <Link to="/dashboard" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-muted transition"><LayoutDashboard className="size-4 text-muted-foreground" /> Dashboard</Link>
                  <Link to="/dashboard/profile" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-muted transition"><Coins className="size-4 text-muted-foreground" /> Profile</Link>
                  <Link to="/dashboard/credits" onClick={() => setDropdownOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-muted transition"><Coins className="size-4 text-muted-foreground" /> Credits</Link>
                  <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-muted transition text-left text-destructive"><LogOut className="size-4" /> Sign out</button>
                </div>}
              </div>
            </> : <>
              <Link to="/login"><Button variant="ghost" size="sm">Sign In</Button></Link>
              <Link to="/signup" className="hidden sm:block"><Button size="sm" className="btn-gradient text-white border-0">Start Free</Button></Link>
            </>}
          </div>
        </div>
        <div className="flex justify-end">
          <nav aria-label="Legal links" className="inline-flex min-h-7 flex-wrap items-center justify-end gap-x-3 gap-y-0.5 rounded-b-lg border-t border-[#ea580c] btn-gradient px-3 py-1 text-[10px] font-medium leading-none text-white sm:gap-x-4 sm:text-[11px]">
            <Link to="/privacy" className="transition-colors hover:text-orange-100 hover:underline underline-offset-2">Privacy Policy</Link>
            <Link to="/terms" className="transition-colors hover:text-orange-100 hover:underline underline-offset-2">Terms of Use</Link>
            <Link to="/refund-policy" className="transition-colors hover:text-orange-100 hover:underline underline-offset-2">Refund Policy</Link>
            <Link to="/contact" className="transition-colors hover:text-orange-100 hover:underline underline-offset-2">Contact Us</Link>
            <a href="/#faq" className="transition-colors hover:text-orange-100 hover:underline underline-offset-2">FAQS</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
