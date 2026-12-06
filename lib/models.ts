/**
 * Directory of real AI models. Facts are deliberately coarse (no prices, dates or context sizes),
 * because those change. `status` says whether BrutalRoast actually calls the model today.
 */

export type VendorId =
  | "google"
  | "anthropic"
  | "openai"
  | "xai"
  | "meta"
  | "mistral"
  | "deepseek"
  | "alibaba"
  | "moonshot"
  | "microsoft";

export type Vendor = { id: VendorId; name: string; blurb: string };

export const VENDORS: Vendor[] = [
  { id: "google", name: "Google", blurb: "Maker of the Gemini family. Gemini 3.5 Flash-Lite writes the roasts you get today." },
  { id: "anthropic", name: "Anthropic", blurb: "Maker of the Claude family of assistants and the Claude API." },
  { id: "openai", name: "OpenAI", blurb: "Maker of the GPT line and the o-series reasoning models." },
  { id: "xai", name: "xAI", blurb: "Maker of the Grok models." },
  { id: "meta", name: "Meta", blurb: "Publisher of the Llama models with downloadable weights." },
  { id: "mistral", name: "Mistral AI", blurb: "A European lab building commercial and open models." },
  { id: "deepseek", name: "DeepSeek", blurb: "A Chinese lab known for open-weight general and reasoning models." },
  { id: "alibaba", name: "Alibaba Qwen", blurb: "The Qwen team at Alibaba, publishing open-weight models." },
  { id: "moonshot", name: "Moonshot AI", blurb: "A Chinese lab behind the Kimi models." },
  { id: "microsoft", name: "Microsoft", blurb: "Publisher of the small Phi models." },
];

export type Kind = "Flagship" | "Balanced" | "Fast" | "Reasoning" | "Small";
export type Access = "API" | "Open weights";
export type Vision = "yes" | "no" | "check";

export type Model = {
  /** URL slug (dashes). Not an API ID. */
  slug: string;
  /**
   * Model ID as the provider API expects it (dots, e.g. `claude-sonnet-5.5`).
   * For a live model this is the exact ID lib/providers/index.ts sends to the provider.
   * lib/providers/index.ts still decides which slugs are allowed.
   */
  apiId: string;
  name: string;
  vendor: VendorId;
  kind: Kind;
  access: Access;
  /** Whether the model accepts images, which is what a screenshot roast needs. */
  vision: Vision;
  /** Whether BrutalRoast calls this model today. */
  status: "live" | "not-connected";
  summary: string;
  strengths: [string, string, string];
  tradeoff: string;
};

export const MODELS: Model[] = [
  {
    slug: "gemini-3-5-flash-lite",
    apiId: "gemini-3.5-flash-lite",
    name: "Gemini 3.5 Flash-Lite",
    vendor: "google",
    kind: "Small",
    access: "API",
    vision: "yes",
    status: "live",
    summary: "A Google Gemini model that BrutalRoast calls through the Gemini API. It writes every roast today.",
    strengths: ["Called through the Gemini API", "Gets your page screenshot as an image", "Returns the roast as JSON"],
    tradeoff: "We have not measured it against other models yet, so we make no claim about how its roasts compare.",
  },
  {
    slug: "gemini-2-5-flash",
    apiId: "gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    vendor: "google",
    kind: "Fast",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "Google's fast, multimodal model in the Gemini 2.5 family.",
    strengths: ["Accepts images next to text, so it can judge a real screenshot", "Low latency for a one-shot critique", "Can return structured JSON on request"],
    tradeoff: "A faster model can miss subtle positioning problems that a larger one would catch.",
  },
  {
    slug: "gemini-2-5-pro",
    apiId: "gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    vendor: "google",
    kind: "Flagship",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "The larger reasoning model in Google's Gemini 2.5 family, built for harder problems than Flash.",
    strengths: ["Accepts images and long inputs", "Reasons before it answers", "Same API family as the model we use now"],
    tradeoff: "Slower and costlier per request than Flash, which matters for a free roast.",
  },
  {
    slug: "gemini-2-5-flash-lite",
    apiId: "gemini-2.5-flash-lite",
    name: "Gemini 2.5 Flash-Lite",
    vendor: "google",
    kind: "Small",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "The smallest and cheapest model in the Gemini 2.5 family, tuned for high volume.",
    strengths: ["Built for speed and low cost", "Accepts images", "Fits bulk or background jobs"],
    tradeoff: "Less depth than Flash, so critiques would likely be shallower.",
  },
  {
    slug: "claude-opus-5-5",
    apiId: "claude-opus-5.5",
    name: "Claude Opus 5.5",
    vendor: "anthropic",
    kind: "Flagship",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "The Opus tier of Anthropic's Claude 5 family, the line Anthropic positions for its hardest tasks.",
    strengths: ["Claude models accept images alongside text", "Strong at careful, long-form writing", "Follows detailed output instructions"],
    tradeoff: "Opus-tier models are the most expensive to call, which is hard to justify on a free roast.",
  },
  {
    slug: "claude-sonnet-5-5",
    apiId: "claude-sonnet-5.5",
    name: "Claude Sonnet 5.5",
    vendor: "anthropic",
    kind: "Balanced",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "The Sonnet tier of the Claude 5 family, the middle option between capability and cost.",
    strengths: ["Accepts images alongside text", "Balanced speed and quality", "Good at rewriting copy in a given voice"],
    tradeoff: "Not the cheapest option when volume is high.",
  },
  {
    slug: "claude-haiku-5-5",
    apiId: "claude-haiku-5.5",
    name: "Claude Haiku 5.5",
    vendor: "anthropic",
    kind: "Fast",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "The Haiku tier of the Claude 5 family, the small and fast end of the line.",
    strengths: ["Built for speed and low cost", "Accepts images alongside text", "Suits quick first-pass checks"],
    tradeoff: "A small model gives less nuanced feedback on positioning.",
  },
  {
    slug: "claude-fable-5-2",
    apiId: "claude-fable-5.2",
    name: "Claude Fable 5.2",
    vendor: "anthropic",
    kind: "Flagship",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "A model in Anthropic's Claude 5 family. We list it because it is a current Claude model; read Anthropic's docs for how it differs from Opus, Sonnet and Haiku.",
    strengths: ["Part of the current Claude 5 generation", "Claude models accept images alongside text", "Same API as the other Claude models"],
    tradeoff: "We have not tested it on landing pages, so we make no claim about roast quality.",
  },
  {
    slug: "gpt-5",
    apiId: "gpt-5",
    name: "GPT-5",
    vendor: "openai",
    kind: "Flagship",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "OpenAI's flagship GPT model, with built-in reasoning and image input.",
    strengths: ["Accepts images and text", "Can reason through a page before judging it", "Wide tooling and API support"],
    tradeoff: "Reasoning adds latency and cost to a task that is mostly a single read.",
  },
  {
    slug: "gpt-4-1",
    apiId: "gpt-4.1",
    name: "GPT-4.1",
    vendor: "openai",
    kind: "Balanced",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "An OpenAI model aimed at following instructions and handling long inputs without a separate reasoning step.",
    strengths: ["Strong instruction following", "Accepts images and text", "No reasoning delay"],
    tradeoff: "Does not reason step by step the way the o-series does.",
  },
  {
    slug: "gpt-4o",
    apiId: "gpt-4o",
    name: "GPT-4o",
    vendor: "openai",
    kind: "Balanced",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "OpenAI's multimodal model that takes text, images and audio in one request.",
    strengths: ["Accepts images and text", "Quick responses", "Mature, widely documented API"],
    tradeoff: "Older than the GPT-5 and GPT-4.1 generation.",
  },
  {
    slug: "o3",
    apiId: "o3",
    name: "o3",
    vendor: "openai",
    kind: "Reasoning",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "An OpenAI reasoning model that works through a problem before answering.",
    strengths: ["Deliberate multi-step reasoning", "Accepts images", "Good for hard analytical questions"],
    tradeoff: "Slower than non-reasoning models, which is a poor fit for an instant roast.",
  },
  {
    slug: "o4-mini",
    apiId: "o4-mini",
    name: "o4-mini",
    vendor: "openai",
    kind: "Reasoning",
    access: "API",
    vision: "yes",
    status: "not-connected",
    summary: "A smaller, cheaper OpenAI reasoning model.",
    strengths: ["Reasoning at lower cost than o3", "Accepts images", "Faster than the larger reasoning models"],
    tradeoff: "Smaller than o3, so it handles the hardest cases less well.",
  },
  {
    slug: "grok-4",
    apiId: "grok-4",
    name: "Grok 4",
    vendor: "xai",
    kind: "Flagship",
    access: "API",
    vision: "check",
    status: "not-connected",
    summary: "xAI's flagship Grok model.",
    strengths: ["Reasoning-oriented flagship from xAI", "Available through xAI's API", "Another independent opinion to compare against"],
    tradeoff: "Check xAI's docs for image input before using it on screenshots.",
  },
  {
    slug: "llama-4-maverick",
    apiId: "llama-4-maverick",
    name: "Llama 4 Maverick",
    vendor: "meta",
    kind: "Balanced",
    access: "Open weights",
    vision: "yes",
    status: "not-connected",
    summary: "A natively multimodal Llama 4 model whose weights Meta publishes under its community license.",
    strengths: ["Weights can be downloaded and self-hosted", "Accepts images and text", "Offered by many hosting providers"],
    tradeoff: "Self-hosting a model this size takes real infrastructure.",
  },
  {
    slug: "mistral-medium-3",
    apiId: "mistral-medium-3",
    name: "Mistral Medium 3",
    vendor: "mistral",
    kind: "Balanced",
    access: "API",
    vision: "check",
    status: "not-connected",
    summary: "A mid-sized commercial model from Mistral AI, positioned between its small and large models.",
    strengths: ["Mid-range cost and capability", "Strong at writing and rewriting", "European provider option"],
    tradeoff: "Check Mistral's docs for image input before using it on screenshots.",
  },
  {
    slug: "deepseek-v3",
    apiId: "deepseek-v3",
    name: "DeepSeek-V3",
    vendor: "deepseek",
    kind: "Balanced",
    access: "Open weights",
    vision: "no",
    status: "not-connected",
    summary: "An open-weight mixture-of-experts language model from DeepSeek.",
    strengths: ["Open weights", "Strong general writing", "Low cost to call through its API"],
    tradeoff: "Text only. It would read your copy but could not see your layout.",
  },
  {
    slug: "deepseek-r1",
    apiId: "deepseek-r1",
    name: "DeepSeek-R1",
    vendor: "deepseek",
    kind: "Reasoning",
    access: "Open weights",
    vision: "no",
    status: "not-connected",
    summary: "DeepSeek's open-weight reasoning model that shows an extended chain of thought.",
    strengths: ["Open weights", "Step-by-step reasoning", "Useful for analysis-heavy prompts"],
    tradeoff: "Text only, and the extra reasoning makes it slower.",
  },
  {
    slug: "qwen3-235b",
    apiId: "qwen3-235b",
    name: "Qwen3-235B",
    vendor: "alibaba",
    kind: "Flagship",
    access: "Open weights",
    vision: "no",
    status: "not-connected",
    summary: "The largest open-weight model in Alibaba's Qwen3 family, a mixture-of-experts design.",
    strengths: ["Open weights", "Can switch between thinking and fast modes", "Strong multilingual coverage"],
    tradeoff: "Text only, so it cannot judge visual design.",
  },
  {
    slug: "kimi-k2",
    apiId: "kimi-k2",
    name: "Kimi K2",
    vendor: "moonshot",
    kind: "Flagship",
    access: "Open weights",
    vision: "no",
    status: "not-connected",
    summary: "An open-weight mixture-of-experts model from Moonshot AI, built with agentic and coding tasks in mind.",
    strengths: ["Open weights", "Tuned for tool use and coding", "Competitive on general writing"],
    tradeoff: "Text only, so layout and imagery are invisible to it.",
  },
  {
    slug: "phi-4",
    apiId: "phi-4",
    name: "Phi-4",
    vendor: "microsoft",
    kind: "Small",
    access: "Open weights",
    vision: "no",
    status: "not-connected",
    summary: "A small open-weight language model from Microsoft, designed to be cheap to run.",
    strengths: ["Small enough for modest hardware", "Open weights", "Fast and inexpensive"],
    tradeoff: "Text only, and a small model gives shallow critiques.",
  },
];

export const KINDS: Kind[] = ["Flagship", "Balanced", "Fast", "Reasoning", "Small"];

export const vendorById = (id: VendorId) => VENDORS.find((v) => v.id === id)!;
export const modelBySlug = (slug: string) => MODELS.find((m) => m.slug === slug);
export const modelsByVendor = (id: VendorId) => MODELS.filter((m) => m.vendor === id);
export const liveModel = () => MODELS.find((m) => m.status === "live")!;

export function roastFit(m: Model): string {
  if (m.status === "live") {
    return "This is the model that reads your page today. It receives a screenshot and the page copy, then returns a structured roast that we validate before showing it.";
  }
  if (m.vision === "yes") {
    return "It accepts images, so it could judge a real screenshot the way the live model does. It is not connected yet, so no roast uses it.";
  }
  if (m.vision === "no") {
    return "It reads text only. A roast from it would see your copy but not your layout, spacing or imagery, so those findings would be guesses. It is not connected yet.";
  }
  return "Check the vendor's documentation to confirm image input before relying on it for screenshots. It is not connected yet, so no roast uses it.";
}
