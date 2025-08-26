"use client"

import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "./theme-provider"
import { useEffect, useState } from "react"

export function Header() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark")
    } else if (theme === "dark") {
      setTheme("system")
    } else {
      setTheme("light")
    }
  }

  const getEffectiveTheme = () => {
    if (theme === "system") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    }
    return theme
  }

  return (
    <header className="flex items-center justify-between mb-12">
      <div className="text-center flex-1">
        <h1 className="text-4xl font-bold text-foreground mb-2">Social X</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Generate optimized hashtags for all your social media platforms. Paste your content, select platforms, and get
          tailored hashtag suggestions.
        </p>
      </div>

      {mounted && (
        <Button
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          className="ml-4 bg-transparent"
          aria-label="Toggle theme"
        >
          {getEffectiveTheme() === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      )}
    </header>
  )
}
