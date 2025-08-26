import type { PlatformKey, GenerateRequest, GenerateResponse } from "@/app/page"

// Platform-specific hashtag generation rules
const PLATFORM_RULES = {
  x: {
    maxHashtags: 4,
    style: "concise",
    notes: "Keep it short and relevant. X users prefer 2-4 focused hashtags.",
  },
  instagram: {
    maxHashtags: 30,
    style: "comprehensive",
    notes: "Mix popular and niche hashtags. Up to 30 hashtags work well on Instagram.",
  },
  tiktok: {
    maxHashtags: 8,
    style: "trendy",
    notes: "Use trending and short hashtags. Focus on discoverability and current trends.",
  },
  pinterest: {
    maxHashtags: 15,
    style: "descriptive",
    notes: "Use descriptive and searchable terms. Think about what users would search for.",
  },
  facebook: {
    maxHashtags: 5,
    style: "moderate",
    notes: "Keep it simple with 3-5 relevant hashtags. Facebook users prefer less cluttered posts.",
  },
  linkedin: {
    maxHashtags: 3,
    style: "professional",
    notes: "Use professional, industry-specific hashtags. 1-3 hashtags work best.",
  },
  youtube: {
    maxHashtags: 10,
    style: "searchable",
    notes: "Focus on searchable terms for YouTube Shorts. Think about video discovery.",
  },
} as const

// Base hashtag pools for different categories
const HASHTAG_POOLS = {
  general: [
    "viral",
    "trending",
    "popular",
    "amazing",
    "awesome",
    "cool",
    "new",
    "latest",
    "best",
    "top",
    "daily",
    "life",
    "love",
    "fun",
    "happy",
    "inspiration",
    "motivation",
    "success",
    "goals",
    "dreams",
  ],
  business: [
    "business",
    "entrepreneur",
    "startup",
    "marketing",
    "branding",
    "growth",
    "innovation",
    "leadership",
    "strategy",
    "networking",
    "productivity",
    "success",
    "mindset",
    "hustle",
    "goals",
    "achievement",
    "professional",
    "career",
    "development",
    "opportunity",
  ],
  lifestyle: [
    "lifestyle",
    "wellness",
    "selfcare",
    "mindfulness",
    "health",
    "fitness",
    "nutrition",
    "balance",
    "happiness",
    "positivity",
    "gratitude",
    "journey",
    "growth",
    "inspiration",
    "motivation",
    "goals",
    "dreams",
    "adventure",
    "explore",
    "discover",
  ],
  creative: [
    "creative",
    "art",
    "design",
    "photography",
    "artist",
    "creativity",
    "inspiration",
    "aesthetic",
    "beautiful",
    "artistic",
    "visual",
    "style",
    "color",
    "composition",
    "creative process",
    "artwork",
    "masterpiece",
    "gallery",
    "exhibition",
    "portfolio",
  ],
  tech: [
    "tech",
    "technology",
    "innovation",
    "digital",
    "app",
    "software",
    "coding",
    "programming",
    "development",
    "ai",
    "artificial intelligence",
    "machine learning",
    "data",
    "analytics",
    "cloud",
    "mobile",
    "web",
    "startup",
    "techlife",
    "future",
  ],
  food: [
    "food",
    "foodie",
    "recipe",
    "cooking",
    "chef",
    "delicious",
    "yummy",
    "tasty",
    "homemade",
    "kitchen",
    "meal",
    "dinner",
    "lunch",
    "breakfast",
    "healthy",
    "nutrition",
    "organic",
    "fresh",
    "ingredients",
    "culinary",
  ],
  fitness: [
    "fitness",
    "workout",
    "gym",
    "health",
    "exercise",
    "training",
    "strength",
    "cardio",
    "muscle",
    "bodybuilding",
    "weightlifting",
    "running",
    "yoga",
    "pilates",
    "crossfit",
    "nutrition",
    "protein",
    "gains",
    "transformation",
    "motivation",
  ],
  travel: [
    "travel",
    "adventure",
    "explore",
    "wanderlust",
    "vacation",
    "trip",
    "journey",
    "destination",
    "culture",
    "experience",
    "memories",
    "photography",
    "landscape",
    "nature",
    "city",
    "beach",
    "mountains",
    "backpacking",
    "solo travel",
    "bucket list",
  ],
}

// Platform-specific hashtag variations
const PLATFORM_SPECIFIC_HASHTAGS = {
  x: ["twitter", "tweet", "x", "trending", "viral", "breaking", "news", "update", "thread"],
  instagram: [
    "instagram",
    "insta",
    "ig",
    "photo",
    "pic",
    "selfie",
    "ootd",
    "mood",
    "vibes",
    "aesthetic",
    "feed",
    "story",
    "reel",
    "explore",
    "discover",
  ],
  tiktok: [
    "tiktok",
    "fyp",
    "foryou",
    "viral",
    "trending",
    "dance",
    "challenge",
    "duet",
    "trend",
    "funny",
    "comedy",
    "entertainment",
  ],
  pinterest: [
    "pinterest",
    "pin",
    "board",
    "inspiration",
    "ideas",
    "diy",
    "tutorial",
    "howto",
    "tips",
    "guide",
    "style",
    "design",
    "home",
    "decor",
  ],
  facebook: ["facebook", "fb", "community", "family", "friends", "share", "update", "news", "local"],
  linkedin: [
    "linkedin",
    "professional",
    "career",
    "networking",
    "business",
    "industry",
    "leadership",
    "corporate",
    "workplace",
    "skills",
  ],
  youtube: [
    "youtube",
    "video",
    "subscribe",
    "like",
    "share",
    "comment",
    "tutorial",
    "howto",
    "review",
    "vlog",
    "shorts",
    "content",
  ],
}

function extractKeywords(text: string): string[] {
  // Simple keyword extraction - remove common words and extract meaningful terms
  const commonWords = new Set([
    "the",
    "a",
    "an",
    "and",
    "or",
    "but",
    "in",
    "on",
    "at",
    "to",
    "for",
    "of",
    "with",
    "by",
    "is",
    "are",
    "was",
    "were",
    "be",
    "been",
    "have",
    "has",
    "had",
    "do",
    "does",
    "did",
    "will",
    "would",
    "could",
    "should",
    "may",
    "might",
    "can",
    "this",
    "that",
    "these",
    "those",
    "i",
    "you",
    "he",
    "she",
    "it",
    "we",
    "they",
    "my",
    "your",
    "his",
    "her",
    "its",
    "our",
    "their",
  ])

  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !commonWords.has(word))
    .slice(0, 10) // Limit to top 10 keywords
}

function categorizeContent(text: string, niche: string[] = []): string[] {
  const content = text.toLowerCase()
  const categories: string[] = []

  // Check for explicit niches first
  if (niche.length > 0) {
    categories.push(...niche.map((n) => n.toLowerCase()))
  }

  // Auto-detect categories based on content
  if (
    content.includes("business") ||
    content.includes("startup") ||
    content.includes("entrepreneur") ||
    content.includes("marketing")
  ) {
    categories.push("business")
  }

  if (
    content.includes("food") ||
    content.includes("recipe") ||
    content.includes("cooking") ||
    content.includes("restaurant")
  ) {
    categories.push("food")
  }

  if (
    content.includes("fitness") ||
    content.includes("workout") ||
    content.includes("gym") ||
    content.includes("exercise")
  ) {
    categories.push("fitness")
  }

  if (
    content.includes("travel") ||
    content.includes("vacation") ||
    content.includes("trip") ||
    content.includes("adventure")
  ) {
    categories.push("travel")
  }

  if (content.includes("tech") || content.includes("app") || content.includes("software")) {
    categories.push("tech")
  }

  if (content.includes("art") || content.includes("design") || content.includes("creative")) {
    categories.push("creative")
  }

  // Default to lifestyle if no specific category detected
  if (categories.length === 0) {
    categories.push("lifestyle")
  }

  return [...new Set(categories)]
}

function generateHashtagsForPlatform(
  platform: PlatformKey,
  text: string,
  categories: string[],
  tone: string,
): string[] {
  const rules = PLATFORM_RULES[platform]
  const platformHashtags = PLATFORM_SPECIFIC_HASHTAGS[platform] || []
  const keywords = extractKeywords(text)

  let hashtags: string[] = []

  // Add platform-specific hashtags
  hashtags.push(...platformHashtags.slice(0, 2))

  // Add category-based hashtags
  categories.forEach((category) => {
    const categoryHashtags = HASHTAG_POOLS[category as keyof typeof HASHTAG_POOLS] || HASHTAG_POOLS.general
    hashtags.push(...categoryHashtags.slice(0, Math.ceil(rules.maxHashtags / categories.length)))
  })

  // Add keyword-based hashtags
  hashtags.push(...keywords.slice(0, 3))

  // Add tone-specific hashtags
  if (tone === "Professional") {
    hashtags.push("professional", "business", "corporate")
  } else if (tone === "Casual") {
    hashtags.push("casual", "chill", "relaxed")
  } else if (tone === "Promotional") {
    hashtags.push("sale", "offer", "deal", "new")
  } else if (tone === "Inspirational") {
    hashtags.push("inspiration", "motivation", "success")
  } else if (tone === "Humorous") {
    hashtags.push("funny", "humor", "lol", "comedy")
  }

  // Remove duplicates and format
  hashtags = [...new Set(hashtags)].map((tag) => formatHashtag(tag)).filter((tag) => tag.length > 1)

  // Adjust count based on platform rules
  return hashtags.slice(0, rules.maxHashtags)
}

function formatHashtag(tag: string): string {
  return "#" + tag.replace(/[^\w]/g, "").toLowerCase()
}

function formatHashtags(hashtags: string[]): string {
  return hashtags.join(" ")
}

function deduplicateHashtags(hashtags: string[]): string[] {
  return [...new Set(hashtags.map((tag) => tag.toLowerCase()))].map((tag) => (tag.startsWith("#") ? tag : `#${tag}`))
}

// Simulate network delay
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Simulate occasional errors for testing
function shouldSimulateError(): boolean {
  return Math.random() < 0.05 // 5% chance of error
}

export async function generateHashtags(request: GenerateRequest): Promise<GenerateResponse> {
  // Simulate network delay
  await delay(Math.random() * 400 + 600) // 600-1000ms delay

  // Simulate occasional errors
  if (shouldSimulateError()) {
    throw new Error("Failed to generate hashtags. Please try again.")
  }

  const { text, platforms, tone = "Neutral", niche = [] } = request
  const categories = categorizeContent(text, niche)
  const results: Partial<Record<PlatformKey, { hashtags: string[]; notes?: string }>> = {}

  for (const platform of platforms) {
    const hashtags = generateHashtagsForPlatform(platform, text, categories, tone)
    const rules = PLATFORM_RULES[platform]

    results[platform] = {
      hashtags: deduplicateHashtags(hashtags),
      notes: rules.notes,
    }
  }

  return { results: results as Record<PlatformKey, { hashtags: string[]; notes?: string }> }
}

export async function regenerateFor(
  platform: PlatformKey,
  lastRequest: GenerateRequest,
): Promise<{ hashtags: string[]; notes?: string }> {
  // Simulate network delay
  await delay(Math.random() * 200 + 300) // 300-500ms delay

  // Simulate occasional errors
  if (shouldSimulateError()) {
    throw new Error(`Failed to regenerate hashtags for ${platform}. Please try again.`)
  }

  const categories = categorizeContent(lastRequest.text, lastRequest.niche)
  const hashtags = generateHashtagsForPlatform(platform, lastRequest.text, categories, lastRequest.tone || "Neutral")
  const rules = PLATFORM_RULES[platform]

  return {
    hashtags: deduplicateHashtags(hashtags),
    notes: rules.notes,
  }
}

// Utility functions
export { formatHashtags, deduplicateHashtags }
