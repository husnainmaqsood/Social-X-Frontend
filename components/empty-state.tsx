import { Hash, Sparkles, ArrowDown } from "lucide-react"

export function EmptyState() {
  return (
    <div className="text-center py-16 space-y-6">
      <div className="flex justify-center">
        <div className="relative">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
            <Hash className="w-10 h-10 text-primary" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-accent" />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-foreground">Ready to Generate Hashtags?</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Paste your post content above and select the social media platforms you want to optimize for. We'll generate
          tailored hashtags for each platform.
        </p>
      </div>

      <div className="flex flex-col items-center space-y-4 pt-4">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium">
            1
          </div>
          <span>Paste your content</span>
        </div>
        <ArrowDown className="w-4 h-4 text-muted-foreground" />
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium">
            2
          </div>
          <span>Select platforms</span>
        </div>
        <ArrowDown className="w-4 h-4 text-muted-foreground" />
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium">
            3
          </div>
          <span>Generate hashtags</span>
        </div>
      </div>
    </div>
  )
}
