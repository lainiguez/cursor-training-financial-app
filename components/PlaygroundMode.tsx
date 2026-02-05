"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { generateExpenses, getDateRangeOptions } from "@/lib/utils/dataGenerator"
import { Expense } from "@/lib/types/expense"
import { Play, Trash2, AlertTriangle } from "lucide-react"

interface PlaygroundModeProps {
  onGenerate: (expenses: Omit<Expense, "id" | "createdAt">[]) => void
  onClear: () => void
  existingCount: number
}

export function PlaygroundMode({ onGenerate, onClear, existingCount }: PlaygroundModeProps) {
  const [count, setCount] = useState<number>(50)
  const [dateRange, setDateRange] = useState<string>("Last 3 Months")
  const [showClearDialog, setShowClearDialog] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)

  const dateRangeOptions = getDateRangeOptions()
  const selectedRange = dateRangeOptions[dateRange as keyof typeof dateRangeOptions]

  const handleGenerate = () => {
    if (!selectedRange) return
    
    setIsGenerating(true)
    try {
      const expenses = generateExpenses({
        count,
        startDate: selectedRange.start,
        endDate: selectedRange.end,
      })
      onGenerate(expenses)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleClear = () => {
    onClear()
    setShowClearDialog(false)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Play className="h-5 w-5" />
            Playground Mode
          </CardTitle>
          <CardDescription>
            Generate realistic random expense data to test all application features
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="count">Number of Expenses</Label>
              <Select
                value={count.toString()}
                onValueChange={(value) => setCount(parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 expenses</SelectItem>
                  <SelectItem value="50">50 expenses</SelectItem>
                  <SelectItem value="100">100 expenses</SelectItem>
                  <SelectItem value="500">500 expenses</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date-range">Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(dateRangeOptions).map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {existingCount > 0 && (
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                You currently have {existingCount} expenses. New expenses will be added to your existing data.
              </p>
            </div>
          )}

          <div className="flex gap-2">
            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex-1"
            >
              {isGenerating ? "Generating..." : `Generate ${count} Expenses`}
            </Button>
            {existingCount > 0 && (
              <Button
                variant="destructive"
                onClick={() => setShowClearDialog(true)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>

          <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex gap-2">
              <AlertTriangle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900 dark:text-blue-100">
                <p className="font-semibold mb-1">What will be generated?</p>
                <ul className="list-disc list-inside space-y-1 text-blue-800 dark:text-blue-200">
                  <li>Realistic expense descriptions (e.g., &quot;Starbucks Coffee&quot;, &quot;Uber Ride&quot;)</li>
                  <li>Amounts within realistic ranges for each category</li>
                  <li>Proper distribution across all expense categories</li>
                  <li>Dates spread across the selected time range</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showClearDialog} onOpenChange={setShowClearDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Clear All Expenses?</DialogTitle>
            <DialogDescription>
              This will permanently delete all {existingCount} expenses. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowClearDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleClear}>
              Clear All Expenses
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
