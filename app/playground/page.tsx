"use client"

import { useExpenses } from "@/hooks/useExpenses"
import { PlaygroundMode } from "@/components/PlaygroundMode"
import { Expense } from "@/lib/types/expense"

export default function PlaygroundPage() {
  const { expenses, addExpense, clearAllExpenses } = useExpenses()

  const handleGenerate = (newExpenses: Omit<Expense, "id" | "createdAt">[]) => {
    newExpenses.forEach((expense) => {
      addExpense(expense)
    })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Playground Mode</h1>
          <p className="text-muted-foreground">
            Generate realistic random expense data to test all application features
          </p>
        </div>
        <PlaygroundMode
          onGenerate={handleGenerate}
          onClear={clearAllExpenses}
          existingCount={expenses.length}
        />
      </div>
    </div>
  )
}
