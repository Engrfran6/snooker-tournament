import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CircleDot, User } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <CircleDot className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg hidden sm:inline-block">SnookerPro</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link href="/lookup">
            <Button variant="ghost" size="sm" className="gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">My Match</span>
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
