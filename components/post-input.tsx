"use client"

import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { X, Plus, FileText } from "lucide-react"

interface PostInputProps {
  value: string
  onChange: (value: string) => void
  language: string
  onLanguageChange: (language: string) => void
  tone: string
  onToneChange: (tone: string) => void
  niche: string[]
  onNicheChange: (niche: string[]) => void
}

const SAMPLE_POSTS = [
  "Just launched my new fitness app! 💪 Track your workouts, set goals, and stay motivated. Available on iOS and Android. #FitnessApp #HealthTech",
  "Excited to share my latest photography project capturing the beauty of urban landscapes at golden hour. Each shot tells a story of city life.",
  "New recipe alert! 🍝 This creamy mushroom pasta is perfect for cozy weeknight dinners. Simple ingredients, maximum flavor. Recipe in comments!",
  "Starting my entrepreneurial journey with a sustainable fashion brand. Every piece tells a story of ethical production and timeless design.",
  "Behind the scenes of my home studio setup! Creating content has never been more fun with this new lighting setup and backdrop.",
]

export function PostInput({
  value,
  onChange,
  language,
  onLanguageChange,
  tone,
  onToneChange,
  niche,
  onNicheChange,
}: PostInputProps) {
  const [newNiche, setNewNiche] = useState("")

  const wordCount = value.trim().split(/\s+/).filter(Boolean).length
  const charCount = value.length

  const addNiche = () => {
    if (newNiche.trim() && !niche.includes(newNiche.trim())) {
      onNicheChange([...niche, newNiche.trim()])
      setNewNiche("")
    }
  }

  const removeNiche = (nicheToRemove: string) => {
    onNicheChange(niche.filter((n) => n !== nicheToRemove))
  }

  const loadSamplePost = () => {
    const randomPost = SAMPLE_POSTS[Math.floor(Math.random() * SAMPLE_POSTS.length)]
    onChange(randomPost)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label htmlFor="post-input" className="text-sm font-medium text-foreground">
            Post Content
          </label>
          <Button variant="outline" size="sm" onClick={loadSamplePost} className="text-xs bg-transparent">
            <FileText className="w-3 h-3 mr-1" />
            Sample Post
          </Button>
        </div>

        <Textarea
          id="post-input"
          placeholder="Paste your post content here..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[150px] resize-none shadow-sm border-2 border-border/50 focus:border-primary/50 focus:shadow-md transition-all duration-200"
          rows={6}
          aria-describedby="post-stats"
        />

        <div id="post-stats" className="flex justify-between text-xs text-muted-foreground">
          <span>{wordCount} words</span>
          <span>{charCount} characters</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Language Selector */}
        <div className="space-y-2">
          <label htmlFor="language-select" className="text-sm font-medium text-foreground">
            Language
          </label>
          <Select value={language} onValueChange={onLanguageChange}>
            <SelectTrigger id="language-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Auto">Auto Detect</SelectItem>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Spanish">Spanish</SelectItem>
              <SelectItem value="French">French</SelectItem>
              <SelectItem value="German">German</SelectItem>
              <SelectItem value="Italian">Italian</SelectItem>
              <SelectItem value="Portuguese">Portuguese</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tone Selector */}
        <div className="space-y-2">
          <label htmlFor="tone-select" className="text-sm font-medium text-foreground">
            Tone
          </label>
          <Select value={tone} onValueChange={onToneChange}>
            <SelectTrigger id="tone-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Neutral">Neutral</SelectItem>
              <SelectItem value="Casual">Casual</SelectItem>
              <SelectItem value="Professional">Professional</SelectItem>
              <SelectItem value="Promotional">Promotional</SelectItem>
              <SelectItem value="Inspirational">Inspirational</SelectItem>
              <SelectItem value="Humorous">Humorous</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Niche/Topics Input */}
        <div className="space-y-2">
          <label htmlFor="niche-input" className="text-sm font-medium text-foreground">
            Niche/Topics
          </label>
          <div className="flex gap-2">
            <Input
              id="niche-input"
              placeholder="Add topic..."
              value={newNiche}
              onChange={(e) => setNewNiche(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  addNiche()
                }
              }}
              className="flex-1"
              aria-describedby="niche-help"
            />
            <Button type="button" size="sm" onClick={addNiche} disabled={!newNiche.trim()} aria-label="Add topic">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div id="niche-help" className="sr-only">
            Press Enter or click the plus button to add a topic
          </div>
        </div>
      </div>

      {/* Niche Tags Display */}
      {niche.length > 0 && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Selected Topics</label>
          <div className="flex flex-wrap gap-2" role="list" aria-label="Selected topics">
            {niche.map((topic) => (
              <Badge key={topic} variant="secondary" className="flex items-center gap-1" role="listitem">
                {topic}
                <button
                  onClick={() => removeNiche(topic)}
                  className="ml-1 hover:bg-destructive/20 rounded-full p-0.5"
                  aria-label={`Remove ${topic} topic`}
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
