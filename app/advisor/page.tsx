"use client"

import { AIChat } from "@/components/AIChat"

export default function AdvisorPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">AI Financial Advisor</h1>
          <p className="text-muted-foreground">
            Get personalized financial advice based on your spending patterns
          </p>
        </div>
        <AIChat />
      </div>
    </div>
  )
}
