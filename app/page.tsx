"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { PostInput } from "@/components/post-input"
import { PlatformPicker } from "@/components/platform-picker"
import { ResultsGrid } from "@/components/results-grid"
import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/toaster"
import { useToast } from "@/hooks/use-toast"
import { Sparkles } from "lucide-react"
import { generateHashtags, regenerateFor } from "@/lib/api/generate"
import { saveToStorage, loadFromStorage } from "@/lib/utils/storage"

export type PlatformKey = "x" | "instagram" | "tiktok" | "pinterest" | "facebook" | "linkedin" | "youtube"

export interface GenerateRequest {
  text: string
  platforms: PlatformKey[]
  language?: string
  tone?: string
  niche?: string[]
}

export interface GenerateResponse {
  results: Record<
    PlatformKey,
    {
      hashtags: string[]
      notes?: string
    }
  >
}

export default function HomePage() {
  const [postText, setPostText] = useState("")
  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformKey[]>([])
  const [language, setLanguage] = useState("Auto")
  const [tone, setTone] = useState("Neutral")
  const [niche, setNiche] = useState<string[]>([])
  const [results, setResults] = useState<GenerateResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [lastRequest, setLastRequest] = useState<GenerateRequest | null>(null)
  const { toast } = useToast()

  // Load saved data on mount
  useEffect(() => {
    const saved = loadFromStorage()
    if (saved) {
      if (saved.postText) setPostText(saved.postText)
      if (saved.selectedPlatforms) setSelectedPlatforms(saved.selectedPlatforms)
      if (saved.language) setLanguage(saved.language)
      if (saved.tone) setTone(saved.tone)
      if (saved.niche) setNiche(saved.niche)
    }
  }, [])

  // Save data when it changes
  useEffect(() => {
    if (postText || selectedPlatforms.length > 0) {
      saveToStorage({
        postText,
        selectedPlatforms,
        language,
        tone,
        niche,
      })
    }
  }, [postText, selectedPlatforms, language, tone, niche])

  const hasContent = postText.trim().length > 0 && selectedPlatforms.length > 0

  const handleGenerate = async () => {
    if (!hasContent) return

    const request: GenerateRequest = {
      text: postText,
      platforms: selectedPlatforms,
      language: language !== "Auto" ? language : undefined,
      tone: tone !== "Neutral" ? tone : undefined,
      niche: niche.length > 0 ? niche : undefined,
    }

    setIsLoading(true)
    try {
      const response = await generateHashtags(request)
      setResults(response)
      setLastRequest(request)
      toast({
        title: "Hashtags Generated!",
        description: `Generated hashtags for ${selectedPlatforms.length} platform${
          selectedPlatforms.length !== 1 ? "s" : ""
        }.`,
      })
    } catch (error) {
      console.error("Error generating hashtags:", error)
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Failed to generate hashtags. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegenerate = async (platform: PlatformKey) => {
    if (!lastRequest) return

    try {
      const result = await regenerateFor(platform, lastRequest)
      setResults((prev) => {
        if (!prev) return prev
        return {
          ...prev,
          results: {
            ...prev.results,
            [platform]: result,
          },
        }
      })
      toast({
        title: "Hashtags Regenerated!",
        description: `New hashtags generated for ${platform}.`,
      })
    } catch (error) {
      console.error("Error regenerating hashtags:", error)
      toast({
        title: "Regeneration Failed",
        description: error instanceof Error ? error.message : "Failed to regenerate hashtags. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleCopy = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content)
      toast({
        title: "Copied!",
        description: "Hashtags copied to clipboard.",
      })
    } catch (error) {
      console.error("Failed to copy:", error)
      toast({
        title: "Copy Failed",
        description: "Failed to copy hashtags. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-3xl px-4 py-8">
        <Header />

        <div className="space-y-8">
          <PlatformPicker selectedPlatforms={selectedPlatforms} onPlatformsChange={setSelectedPlatforms} />

          <PostInput
            value={postText}
            onChange={setPostText}
            language={language}
            onLanguageChange={setLanguage}
            tone={tone}
            onToneChange={setTone}
            niche={niche}
            onNicheChange={setNiche}
          />

          <div className="flex justify-center">
            <Button
              onClick={handleGenerate}
              disabled={!hasContent || isLoading}
              size="lg"
              className="px-8 py-3 text-base font-semibold"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Hashtags
                </>
              )}
            </Button>
          </div>

          {!hasContent && !results && <EmptyState />}

          {results && <ResultsGrid results={results} onRegenerate={handleRegenerate} onCopy={handleCopy} />}
        </div>
      </div>

      <Toaster />
    </div>
  )
}
