import type { PlatformKey } from "@/app/page"

interface StoredData {
  postText: string
  selectedPlatforms: PlatformKey[]
  language: string
  tone: string
  niche: string[]
  timestamp: number
}

const STORAGE_KEY = "hashtag-generator-data"
const STORAGE_EXPIRY = 24 * 60 * 60 * 1000 // 24 hours

export function saveToStorage(data: Omit<StoredData, "timestamp">): void {
  try {
    const storageData: StoredData = {
      ...data,
      timestamp: Date.now(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storageData))
  } catch (error) {
    console.warn("Failed to save to localStorage:", error)
  }
}

export function loadFromStorage(): Partial<StoredData> | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return null

    const data: StoredData = JSON.parse(stored)

    // Check if data is expired
    if (Date.now() - data.timestamp > STORAGE_EXPIRY) {
      localStorage.removeItem(STORAGE_KEY)
      return null
    }

    return data
  } catch (error) {
    console.warn("Failed to load from localStorage:", error)
    return null
  }
}

export function clearStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.warn("Failed to clear localStorage:", error)
  }
}
