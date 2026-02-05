"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Wallet, List, BarChart3, MessageSquare, Play } from "lucide-react"
import { cn } from "@/lib/utils/cn"

const navItems = [
  { href: "/", label: "Dashboard", icon: Wallet },
  { href: "/expenses", label: "Expenses", icon: List },
  { href: "/charts", label: "Charts", icon: BarChart3 },
  { href: "/advisor", label: "AI Advisor", icon: MessageSquare },
  { href: "/playground", label: "Playground", icon: Play },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="h-6 w-6" />
            <span className="font-bold text-lg">Finance Dashboard</span>
          </div>
          <div className="flex gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className={cn(
                      "flex items-center gap-2",
                      isActive && "bg-primary text-primary-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Button>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
