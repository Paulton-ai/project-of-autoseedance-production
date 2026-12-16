import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ToolNavbar } from "@/components/tools/ToolNavbar";
import { AuthGateDialog } from "@/components/tools/AuthGateDialog";
import { InsufficientCreditsDialog } from "@/components/tools/InsufficientCreditsDialog";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { Image as ImageIcon, Loader as Loader2, Download, Heart, Trash2, Sparkles, X, Plus, Upload, ZoomIn, Copy, ArrowLeft, CircleCheck as CheckCircle, CircleAlert as AlertCircle } from "lucide-react";
import { ImageGeneratorSeoContent, imageGeneratorFaqs } from "@/components/tools/ImageGeneratorSeoContent";
import { fetchAllPosts } from "@/lib/sanity";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/tools/image")({
  loader: async () => {
    try {
      return { latestPosts: (await fetchAllPosts()).slice(0, 3) };
    } catch {
      return { latestPosts: [] };
    }
  },
  component: ImageToolPage,
  head: () => ({
    meta: [
      { title: "GPT Image 2.5 AI Image Generator – Auto Seedance" },
      { name: "description", content: "Create images from text or reference photos with GPT Image 2.5 Flare, Sunburst and Seedream 4.5. Compare credit costs, sizes and styles, then generate." },
      { name: "robots", content: "index, follow, max-image-preview:large, max-video-preview:-1" },
      { property: "og:title", content: "GPT Image 2.5 AI Image Generator – Auto Seedance" },
      { property: "og:description", content: "Create images from text or reference photos with GPT Image 2.5 Flare, Sunburst and Seedream 4.5. Compare credit costs, sizes and styles, then generate." },
      { property: "og:url", content: "https://www.autoseedance.site/tools/image" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.autoseedance.site/og-image.png" },
      { property: "og:image:alt", content: "Auto Seedance AI image generator" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "GPT Image 2.5 AI Image Generator – Auto Seedance" },
      { name: "twitter:description", content: "Create images from text or reference photos with GPT Image 2.5 Flare, Sunburst and Seedream 4.5." },
      { name: "twitter:image", content: "https://www.autoseedance.site/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.autoseedance.site/tools/image" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Auto Seedance AI Image Generator",
          url: "https://www.autoseedance.site/tools/image",
          applicationCategory: "MultimediaApplication",
          operatingSystem: "Any (web browser)",
          description: "Generate images from text or reference images with GPT Image 2.5 Flare, GPT Image 2.5 Sunburst and Seedream 4.5.",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: imageGeneratorFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.autoseedance.site/" },
            { "@type": "ListItem", position: 2, name: "Image Generator", item: "https://www.autoseedance.site/tools/image" },
          ],
        }),
      },
    ],
  }),
});

const IMAGE_SIZES = [
  { value: "auto_2K", label: "Auto 2K" },
  { value: "auto_4K", label: "Auto 4K" },
  { value: "square_hd", label: "Square HD" },
  { value: "landscape_4_3", label: "Landscape (4:3)" },
  { value: "portrait_4_3", label: "Portrait (4:3)" },
];

const STYLES = [
  { value: "realistic", label: "Realistic Photo" },
  { value: "illustration", label: "Digital Illustration" },
  { value: "vector", label: "Vector Art" },
  { value: "3d", label: "3D Render" },
  { value: "anime", label: "Anime/Manga" },
  { value: "oil", label: "Oil Painting" },
  { value: "watercolor", label: "Watercolor" },
];

const CREDITS_PER_IMAGE = 5;

/* GPT_IMAGE_25_BUILD_INTEGRATION */
const IMAGE_MODEL_OPTIONS = [
  {
    id: "seedream-4.5",
    label: "Seedream 4.5",
    description: "Existing Auto Seedance image model",
    credits: 5,
    supportsReferenceImages: true,
    sizes: ["auto_2K", "auto_4K", "square_hd", "landscape_4_3", "portrait_4_3"],
    quality: ["auto"],
  },
  {
    id: "gpt-image-2.5-flare",
    label: "GPT Image 2.5 Flare",
    description: "Fast, high-quality generation",
    credits: 6,
    supportsReferenceImages: false,
    sizes: ["auto", "square", "square_hd", "portrait_4_3", "portrait_16_9", "landscape_4_3", "landscape_16_9"],
    quality: ["auto", "low", "medium", "high"],
  },
  {
    id: "gpt-image-2.5-sunburst",
    label: "GPT Image 2.5 Sunburst",
    description: "Higher detail and precision",
    credits: 10,
    supportsReferenceImages: false,
    sizes: ["auto", "square", "square_hd", "portrait_4_3", "portrait_16_9", "landscape_4_3", "landscape_16_9"],
    quality: ["auto", "low", "medium", "high"],
  },
] as const;

const GPT_IMAGE_25_IDS = new Set(["gpt-image-2.5-flare", "gpt-image-2.5-sunburst"]);
const GPT_IMAGE_25_SIZES = [
  { value: "auto", label: "Auto" },
  { value: "square_hd", label: "Square HD" },
  { value: "square", label: "Square" },
  { value: "portrait_4_3", label: "Portrait 4:3" },
  { value: "portrait_16_9", label: "Portrait 16:9" },
  { value: "landscape_4_3", label: "Landscape 4:3" },
  { value: "landscape_16_9", label: "Landscape 16:9" },
];
const GPT_IMAGE_25_QUALITY = [
  { value: "auto", label: "Auto" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];
const MAX_PROMPT_LENGTH = 4000;
type Generation = Tables<"generations">;

type QueueStatus = "queued" | "generating" | "done" | "failed";

interface QueueItem {
  id: string;
  prompt: string;
  style: string;
  size: string;
  status: QueueStatus;
  progress: number;
  startTime: number;
  resultUrls: string[];
  error?: string;
  intervalId?: ReturnType<typeof setInterval>;
}

function QueueItemCard({
  item,
  onDismiss,
  onZoom,
}: {
  item: QueueItem;
  onDismiss: (id: string) => void;
  onZoom: (url: string) => void;
}) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (item.status !== "generating") return;
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - item.startTime) / 1000)), 1000);
    return () => clearInterval(t);
  }, [item.status, item.startTime]);

  const statusText =
    item.status === "queued" ? "Queued" :
    item.status === "generating" ? (elapsed < 30 ? `Generating… (${elapsed}s)` : elapsed < 60 ? `Almost ready… (${elapsed}s)` : `Still working… (${elapsed}s)`) :
    item.status === "done" ? "Done!" :
    "Failed";

  const statusColor =
    item.status === "done" ? "text-green-500" :
    item.status === "failed" ? "text-red-500" :
    "text-muted-foreground";

  return (
    <Card className="glass border-0 p-4">
      <div className="flex items-start justify-between gap-3 mb-3">
        <p className="text-sm line-clamp-2 flex-1">{item.prompt}</p>
        <button
          onClick={() => onDismiss(item.id)}
          className="shrink-0 text-muted-foreground hover:text-foreground transition"
        >
          <X className="size-4" />
        </button>
      </div>

      {(item.status === "queued" || item.status === "generating") && (
        <Progress value={item.status === "queued" ? undefined : item.progress} className="h-1.5 mb-2" />
      )}

      <div className={`flex items-center gap-1.5 text-xs ${statusColor}`}>
        {item.status === "queued" && <Loader2 className="size-3 animate-spin" />}
        {item.status === "generating" && <Loader2 className="size-3 animate-spin" />}
        {item.status === "done" && <CheckCircle className="size-3" />}
        {item.status === "failed" && <AlertCircle className="size-3" />}
        <span>{statusText}</span>
        {item.status !== "done" && item.status !== "failed" && (
          <Badge variant="outline" className="ml-auto text-[10px]">{item.style}</Badge>
        )}
      </div>

      {item.status === "done" && item.resultUrls.length > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          {item.resultUrls.map((url, i) => (
            <div key={i} className="relative group rounded-lg overflow-hidden bg-muted aspect-square">
              <img src={url} alt="Generated" className="w-full h-full object-cover cursor-zoom-in" onClick={() => onZoom(url)} />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-1.5">
                <Button size="sm" variant="secondary" className="size-7 p-0" onClick={() => onZoom(url)}>
                  <ZoomIn className="size-3.5" />
                </Button>
                <Button size="sm" variant="secondary" className="size-7 p-0" asChild>
                  <a href={url} download target="_blank" rel="noopener noreferrer"><Download className="size-3.5" /></a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {item.status === "failed" && item.error && (
        <p className="text-xs text-red-500 mt-2">{item.error}</p>
      )}
    </Card>
  );
}

function ImageToolPage() {
  const { latestPosts } = Route.useLoaderData();
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState("text");
  const [prompt, setPrompt] = useState("");
  const [selectedSize, setSelectedSize] = useState("auto_2K");
  const [selectedStyle, setSelectedStyle] = useState("realistic");
  const [selectedModel, setSelectedModel] = useState("seedream-4.5");
  const [selectedQuality, setSelectedQuality] = useState("auto");
  const [referenceImages, setReferenceImages] = useState<string[]>([]);
  const [urlInput, setUrlInput] = useState("");
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const intervalsRef = useRef<Map<string, ReturnType<typeof setInterval>>>(new Map());

  const [authGateOpen, setAuthGateOpen] = useState(false);
  const [creditsDialog, setCreditsDialog] = useState<{ open: boolean; balance: number }>({ open: false, balance: 0 });

  useEffect(() => {
    const loadUser = (uid: string) => {
      setUserId(uid);
      supabase.from("user_roles").select("role").eq("user_id", uid).eq("role", "admin").maybeSingle()
        .then(({ data }) => setIsAdmin(!!data));
    };
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) loadUser(user.id);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session?.user) loadUser(session.user.id);
      else { setUserId(null); setIsAdmin(false); }
    });
    return () => subscription.unsubscribe();
  }, []);

  async function fetchGenerations(uid: string) {
    const { data } = await supabase.from("generations").select("*").eq("user_id", uid).eq("tool_type", "image").order("created_at", { ascending: false }).limit(30);
    setGenerations((data as Generation[]) ?? []);
  }

  useEffect(() => {
    if (!userId) return;
    fetchGenerations(userId);
    return () => { intervalsRef.current.forEach((id) => clearInterval(id)); };
  }, [userId]);

  const updateQueueItem = useCallback((id: string, patch: Partial<QueueItem>) => {
    setQueue((prev) => prev.map((item) => item.id === id ? { ...item, ...patch } : item));
  }, []);

  const dismissQueueItem = useCallback((id: string) => {
    const interval = intervalsRef.current.get(id);
    if (interval) { clearInterval(interval); intervalsRef.current.delete(id); }
    setQueue((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      if (referenceImages.length >= 10) { toast.error("Maximum 10 reference images"); return; }
      if (file.size > 10 * 1024 * 1024) { toast.error("File too large (max 10MB)"); return; }
      const reader = new FileReader();
      reader.onload = (ev) => { const b = ev.target?.result as string; if (b) setReferenceImages((prev) => [...prev, b]); };
      reader.readAsDataURL(file);
    });
  }, [referenceImages.length]);

  const addUrl = useCallback(() => {
    if (!urlInput.trim()) return;
    if (referenceImages.length >= 10) { toast.error("Maximum 10 reference images"); return; }
    setReferenceImages((prev) => [...prev, urlInput.trim()]);
    setUrlInput("");
  }, [urlInput, referenceImages.length]);

  const removeImage = useCallback((index: number) => {
    setReferenceImages((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim()) { toast.error("Please enter a prompt"); return; }
    if (!userId) { setAuthGateOpen(true); return; }

    const selectedModelDef = IMAGE_MODEL_OPTIONS.find((model) => model.id === selectedModel) || IMAGE_MODEL_OPTIONS[0];
    const creditsRequired = selectedModelDef.credits;
    if (activeTab === "reference" && !selectedModelDef.supportsReferenceImages) {
      toast.error("GPT Image 2.5 is Text to Image only here. Select Seedream 4.5 for reference images.");
      return;
    }

    if (!isAdmin) {
      const { data: wallet } = await supabase.from("credit_wallets").select("balance").eq("user_id", userId).maybeSingle();
      if (wallet && wallet.balance < creditsRequired) {
        setCreditsDialog({ open: true, balance: wallet.balance });
        return;
      }
    }

    const itemId = crypto.randomUUID();
    const capturedPrompt = prompt.trim();
    const capturedStyle = selectedStyle;
    const capturedSize = selectedSize;
    const capturedTab = activeTab;
    const capturedModel = selectedModel;
    const capturedQuality = selectedQuality;
    const capturedRefImages = capturedTab === "reference" ? [...referenceImages] : [];

    const newItem: QueueItem = {
      id: itemId,
      prompt: capturedPrompt,
      style: capturedStyle,
      size: capturedSize,
      status: "queued",
      progress: 0,
      startTime: Date.now(),
      resultUrls: [],
    };
    setQueue((prev) => [newItem, ...prev]);
    let generationId: string | null = null;

    // Run async in background — don't await
    (async () => {
      try {
        updateQueueItem(itemId, { status: "generating", startTime: Date.now() });

        const { data, error } = await supabase.functions.invoke("generate-image", {
          body: {
            prompt: capturedPrompt,
            image_size: capturedSize || (capturedModel === "seedream-4.5" ? "auto_2K" : "auto"),
            style: capturedStyle || "realistic",
            quality: capturedQuality,
            model: capturedModel,
            num_images: 1,
            reference_images: capturedRefImages,
          },
        });
        if (error) throw new Error(error.message);
        if (data?.error) throw new Error(data.error);

        const { status_url, response_url, generation_id } = data;
        generationId = generation_id || null;
        let pollCount = 0;

        const intervalId = setInterval(async () => {
          pollCount++;
          updateQueueItem(itemId, { progress: Math.min(pollCount * 3, 90) });

          if (pollCount > 60) {
            clearInterval(intervalId);
            intervalsRef.current.delete(itemId);
            updateQueueItem(itemId, { status: "failed", error: "Generation timed out" });
            if (generationId && !isAdmin) {
              await supabase.functions.invoke("refund-generation", { body: { generation_id: generationId } }).catch(() => {});
            }
            return;
          }
          try {
            const { data: pollData, error: pollError } = await supabase.functions.invoke("poll-generation", {
              body: { status_url, response_url, generation_id: generationId },
            });
            if (pollError) return;

            if (pollData?.status === "completed" && pollData.image_urls?.length > 0) {
              clearInterval(intervalId);
              intervalsRef.current.delete(itemId);
              updateQueueItem(itemId, { status: "done", progress: 100, resultUrls: pollData.image_urls });

              const primaryUrl = pollData.image_urls[0];
              if (generationId && userId) {
                await supabase.from("generations").update({
                  status: "done",
                  result_url: primaryUrl,
                  thumbnail_url: primaryUrl,
                  error: null,
                  updated_at: new Date().toISOString(),
                }).eq("id", generationId).eq("user_id", userId);
              }
              if (userId) fetchGenerations(userId);
            }

            if (pollData?.status === "failed") {
              clearInterval(intervalId);
              intervalsRef.current.delete(itemId);
              updateQueueItem(itemId, { status: "failed", error: pollData?.error || "Generation failed" });
              if (generationId && !isAdmin) {
                await supabase.functions.invoke("refund-generation", { body: { generation_id: generationId } }).catch(() => {});
              }
              if (generationId) {
                await supabase.from("generations").update({ status: "failed", error: pollData?.error || "Generation failed", updated_at: new Date().toISOString() }).eq("id", generationId).eq("user_id", userId);
              }
            }
          } catch {
            // poll error — retry next tick
          }
        }, 4000);

        intervalsRef.current.set(itemId, intervalId);
      } catch (e: unknown) {
        if (generationId && !isAdmin) {
          await supabase.functions.invoke("refund-generation", { body: { generation_id: generationId } }).catch(() => {});
        }
        if (generationId) {
          await supabase.from("generations").update({ status: "failed", error: e instanceof Error ? e.message : "Generation failed", updated_at: new Date().toISOString() }).eq("id", generationId).eq("user_id", userId);
        }
        updateQueueItem(itemId, { status: "failed", error: e instanceof Error ? e.message : "Generation failed" });
      }
    })();
  };

  async function toggleFavorite(id: string, current: boolean) {
    await supabase.from("generations").update({ is_favorite: !current }).eq("id", id);
    if (userId) fetchGenerations(userId);
  }

  async function deleteGeneration(id: string) {
    await supabase.from("generations").delete().eq("id", id);
    if (userId) fetchGenerations(userId);
  }

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Image Generator", url: "/tools/image" },
  ];

  const activeQueueItems = queue.filter((i) => i.status !== "done" || i.resultUrls.length > 0);
  const selectedModelDef = IMAGE_MODEL_OPTIONS.find((model) => model.id === selectedModel) || IMAGE_MODEL_OPTIONS[0];
  const creditsRequired = selectedModelDef.credits;
  const isGptImage25 = GPT_IMAGE_25_IDS.has(selectedModel);
  const displayedImageSizes = isGptImage25 ? GPT_IMAGE_25_SIZES : IMAGE_SIZES;

  return (
    <div id="top" className="min-h-screen bg-background pt-14">
      <AuthGateDialog
        open={authGateOpen}
        onOpenChange={setAuthGateOpen}
        toolName="the AI Image Generator"
        onAuthenticated={() => { setTimeout(() => { void handleGenerate(); }, 400); }}
      />
      <InsufficientCreditsDialog
        open={creditsDialog.open}
        onOpenChange={(open) => setCreditsDialog((s) => ({ ...s, open }))}
        required={creditsRequired}
        balance={creditsDialog.balance}
      />
      <ToolNavbar title="Image Generation" />
      <div className="p-6 md:p-10 max-w-6xl mx-auto">
        <Breadcrumb items={breadcrumbs} className="mb-4" />
        <div className="flex items-center gap-3 mb-6">
          <Link to="/" className="text-muted-foreground hover:text-foreground transition"><ArrowLeft className="size-5" /></Link>
          <div className="size-10 rounded-xl btn-gradient grid place-items-center"><ImageIcon className="size-5 text-white" /></div>
          <div>
            <h1 className="font-display text-3xl font-bold">AI Image Generator with GPT Image 2.5 and Seedream 4.5</h1>
            <p className="text-muted-foreground text-sm">Create stunning AI images from text prompts</p>
          </div>
          <Badge variant="outline" className="ml-auto">{creditsRequired} credits</Badge>
        </div>

        <Card className="glass border-0 p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="text">Text to Image</TabsTrigger>
              <TabsTrigger value="reference">Reference to Image</TabsTrigger>
            </TabsList>

            <TabsContent value="text" className="space-y-4">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <Label>Model</Label>
                  <Badge variant="outline">{creditsRequired} credits</Badge>
                </div>
                <Select
                  value={selectedModel}
                  onValueChange={(value) => {
                    setSelectedModel(value);
                    const nextIsGpt = GPT_IMAGE_25_IDS.has(value);
                    setSelectedQuality("auto");
                    setSelectedSize(nextIsGpt ? "auto" : "auto_2K");
                  }}
                >
                  <SelectTrigger className="bg-muted/50 border-border w-full">
                    <div className="flex min-w-0 w-full items-center gap-3 pr-2">
                      <span className="shrink-0 font-medium">{selectedModelDef.label}</span>
                      <span className="min-w-0 flex-1 truncate text-left text-xs text-muted-foreground">{selectedModelDef.description}</span>
                      <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">{creditsRequired} credits</span>
                    </div>
                  </SelectTrigger>
                  <SelectContent className="min-w-[320px]">
                    {IMAGE_MODEL_OPTIONS.map((model) => (
                      <SelectItem key={model.id} value={model.id}>
                        <div className="flex w-full min-w-0 items-center gap-3 pr-2">
                          <span className="shrink-0 font-medium">{model.label}</span>
                          <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{model.description}</span>
                          <span className="shrink-0 text-[11px] text-muted-foreground">{model.credits} credits</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <div className="flex justify-between items-center">
                  <Label>Prompt</Label>
                  <span className="text-xs text-muted-foreground">{prompt.length}/{MAX_PROMPT_LENGTH}</span>
                </div>
                <Textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Describe your image... e.g., 'A serene mountain lake at sunset, golden hour lighting'" rows={4} className="mt-1 bg-muted/50 border-border resize-none" maxLength={MAX_PROMPT_LENGTH} />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label>Image Size</Label>
                  <Select value={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger className="mt-1 bg-muted/50 border-border"><SelectValue /></SelectTrigger>
                    <SelectContent>{displayedImageSizes.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Style</Label>
                  <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                    <SelectTrigger className="mt-1 bg-muted/50 border-border"><SelectValue /></SelectTrigger>
                    <SelectContent>{STYLES.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Quality</Label>
                  {isGptImage25 ? (
                    <Select value={selectedQuality} onValueChange={setSelectedQuality}>
                      <SelectTrigger className="mt-1 bg-muted/50 border-border"><SelectValue /></SelectTrigger>
                      <SelectContent>{GPT_IMAGE_25_QUALITY.map((q) => <SelectItem key={q.value} value={q.value}>{q.label}</SelectItem>)}</SelectContent>
                    </Select>
                  ) : (
                    <div className="mt-1 h-10 flex items-center rounded-md border border-border bg-muted/30 px-3 text-sm text-muted-foreground">Default model quality</div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reference" className="space-y-4">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <Label>Model</Label>
                  <Badge variant="outline">{creditsRequired} credits</Badge>
                </div>
                <Select
                  value={selectedModel}
                  onValueChange={(value) => {
                    setSelectedModel(value);
                    const nextIsGpt = GPT_IMAGE_25_IDS.has(value);
                    setSelectedQuality("auto");
                    setSelectedSize(nextIsGpt ? "auto" : "auto_2K");
                  }}
                >
                  <SelectTrigger className="bg-muted/50 border-border w-full">
                    <div className="flex min-w-0 w-full items-center gap-3 pr-2">
                      <span className="shrink-0 font-medium">{selectedModelDef.label}</span>
                      <span className="min-w-0 flex-1 truncate text-left text-xs text-muted-foreground">{selectedModelDef.description}</span>
                      <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">{creditsRequired} credits</span>
                    </div>
                  </SelectTrigger>
                  <SelectContent className="min-w-[320px]">
                    {IMAGE_MODEL_OPTIONS.map((model) => (
                      <SelectItem key={model.id} value={model.id}>
                        <div className="flex w-full min-w-0 items-center gap-3 pr-2">
                          <span className="shrink-0 font-medium">{model.label}</span>
                          <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{model.description}</span>
                          <span className="shrink-0 text-[11px] text-muted-foreground">{model.credits} credits</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {activeTab === "reference" && isGptImage25 && (
                  <p className="mt-2 text-xs text-amber-500">GPT Image 2.5 is available in Text to Image. Select Seedream 4.5 to use reference images.</p>
                )}
              </div>
              <div>
                <div className="flex justify-between items-center">
                  <Label>Prompt</Label>
                  <span className="text-xs text-muted-foreground">{prompt.length}/{MAX_PROMPT_LENGTH}</span>
                </div>
                <Textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Describe your image. The reference will guide AI style and composition." rows={4} className="mt-1 bg-muted/50 border-border resize-none" maxLength={MAX_PROMPT_LENGTH} />
              </div>
              <div>
                <Label>Reference Images (up to 10)</Label>
                <p className="text-xs text-muted-foreground mb-2">These images guide the AI style and composition</p>
                <div className="p-4 border-2 border-dashed border-border rounded-lg bg-muted/30">
                  <div className="flex flex-wrap gap-3 mb-4">
                    {referenceImages.map((img, idx) => (
                      <div key={idx} className="relative group">
                        <img src={img} alt="Reference" className="w-20 h-20 object-cover rounded-lg border border-border" />
                        <button onClick={() => removeImage(idx)} className="absolute -top-2 -right-2 size-5 bg-destructive text-white rounded-full opacity-0 group-hover:opacity-100 transition flex items-center justify-center"><X className="size-3" /></button>
                      </div>
                    ))}
                  </div>
                  {referenceImages.length < 10 && (
                    <div className="flex flex-wrap gap-3">
                      <label className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg cursor-pointer transition">
                        <Upload className="size-4" /><span className="text-sm">Upload File</span>
                        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
                      </label>
                      <div className="flex items-center gap-2">
                        <Input type="url" value={urlInput} onChange={(e) => setUrlInput(e.target.value)} placeholder="Paste image URL..." className="bg-muted/50 border-border w-48" />
                        <Button type="button" variant="outline" size="sm" onClick={addUrl} disabled={!urlInput.trim()}><Plus className="size-4" /></Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label>Image Size</Label>
                  <Select value={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger className="mt-1 bg-muted/50 border-border"><SelectValue /></SelectTrigger>
                    <SelectContent>{displayedImageSizes.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Style</Label>
                  <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                    <SelectTrigger className="mt-1 bg-muted/50 border-border"><SelectValue /></SelectTrigger>
                    <SelectContent>{STYLES.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Quality</Label>
                  {isGptImage25 ? (
                    <Select value={selectedQuality} onValueChange={setSelectedQuality}>
                      <SelectTrigger className="mt-1 bg-muted/50 border-border"><SelectValue /></SelectTrigger>
                      <SelectContent>{GPT_IMAGE_25_QUALITY.map((q) => <SelectItem key={q.value} value={q.value}>{q.label}</SelectItem>)}</SelectContent>
                    </Select>
                  ) : (
                    <div className="mt-1 h-10 flex items-center rounded-md border border-border bg-muted/30 px-3 text-sm text-muted-foreground">Default model quality</div>
                  )}
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <Button onClick={handleGenerate} disabled={!prompt.trim() || (activeTab === "reference" && isGptImage25)} className="mt-6 btn-gradient text-white border-0">
            <Sparkles className="size-4 mr-2" /> Generate ({creditsRequired} credits)
          </Button>
        </Card>

        {/* Generation queue */}
        {activeQueueItems.length > 0 && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg font-semibold">Generation Queue</h2>
              <span className="text-xs text-muted-foreground">
                {queue.filter((i) => i.status === "generating" || i.status === "queued").length} active
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeQueueItems.map((item) => (
                <QueueItemCard key={item.id} item={item} onDismiss={dismissQueueItem} onZoom={setLightboxImage} />
              ))}
            </div>
          </div>
        )}

        {/* Your Generations grid */}
        <div className="mt-10">
          <h2 className="font-display text-xl font-semibold">Your Generations</h2>
          {generations.length === 0 ? (
            <Card className="glass border-0 p-12 text-center mt-4">
              <ImageIcon className="size-12 mx-auto text-muted-foreground opacity-50" />
              <p className="mt-4 text-muted-foreground">No images yet. Create your first one above!</p>
            </Card>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
              {generations.map((gen) => (
                <Card key={gen.id} className="glass border-0 overflow-hidden group">
                  <div className="relative bg-muted aspect-square">
                    {gen.result_url ? (
                      <img src={gen.result_url} alt={gen.prompt} className="w-full h-full object-cover cursor-zoom-in" loading="lazy" onClick={() => setLightboxImage(gen.result_url)} />
                    ) : gen.status === "processing" ? (
                      <div className="flex flex-col items-center justify-center h-full gap-2">
                        <Loader2 className="size-6 animate-spin text-primary" />
                        <span className="text-xs text-muted-foreground">Generating...</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full">
                        <ImageIcon className="size-8 text-muted-foreground opacity-50" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-1.5">
                      <Button size="sm" variant="secondary" className="size-7 p-0" onClick={() => { const s = (gen.settings ?? {}) as { style?: string; image_size?: string }; setPrompt(gen.prompt); if (s.style) setSelectedStyle(s.style); if (s.image_size) setSelectedSize(s.image_size); toast.success("Prompt loaded"); }}>
                        <Copy className="size-3.5" />
                      </Button>
                      {gen.result_url && (
                        <Button size="sm" variant="secondary" className="size-7 p-0" onClick={() => setLightboxImage(gen.result_url)}>
                          <ZoomIn className="size-3.5" />
                        </Button>
                      )}
                      {gen.result_url && (
                        <Button size="sm" variant="secondary" className="size-7 p-0" asChild>
                          <a href={gen.result_url} download target="_blank" rel="noopener noreferrer"><Download className="size-3.5" /></a>
                        </Button>
                      )}
                      <Button size="sm" variant="secondary" className="size-7 p-0" onClick={() => toggleFavorite(gen.id, gen.is_favorite)}>
                        <Heart className={`size-3.5 ${gen.is_favorite ? "fill-red-500 text-red-500" : ""}`} />
                      </Button>
                      <Button size="sm" variant="destructive" className="size-7 p-0" onClick={() => deleteGeneration(gen.id)}>
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                    {gen.is_favorite && <div className="absolute top-1.5 right-1.5"><Heart className="size-4 fill-red-500 text-red-500 drop-shadow" /></div>}
                  </div>
                  <div className="p-2">
                    <p className="text-xs line-clamp-1">{gen.prompt}</p>
                    <div className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Badge variant="outline" className="text-[9px] px-1 py-0">{((gen.settings ?? {}) as { style?: string }).style || "realistic"}</Badge>
                      <span className="ml-auto">{new Date(gen.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <ImageGeneratorSeoContent latestPosts={latestPosts} />

        {lightboxImage && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightboxImage(null)}>
            <button className="absolute top-4 right-4 text-white/80 hover:text-white" onClick={() => setLightboxImage(null)}><X className="size-8" /></button>
            <img src={lightboxImage} alt="Full size" className="max-w-full max-h-full object-contain" />
            <a href={lightboxImage} download target="_blank" rel="noopener noreferrer" className="absolute bottom-4 right-4" onClick={(e) => e.stopPropagation()}>
              <Button className="btn-gradient text-white border-0"><Download className="size-4 mr-2" /> Download</Button>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
