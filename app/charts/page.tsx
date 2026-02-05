"use client"

import { useState } from "react"
import { useExpenses } from "@/hooks/useExpenses"
import { DailyExpensesChart } from "@/components/charts/DailyExpensesChart"
import { CategoryBreakdownChart } from "@/components/charts/CategoryBreakdownChart"
import { MonthlyTrendsChart } from "@/components/charts/MonthlyTrendsChart"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export default function ChartsPage() {
  const { expenses } = useExpenses()
  const [startDate, setStartDate] = useState<string>("")
  const [endDate, setEndDate] = useState<string>("")

  const clearFilters = () => {
    setStartDate("")
    setEndDate("")
  }

  const hasFilters = startDate || endDate

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Charts & Analytics</h1>
        <p className="text-muted-foreground">Visualize your spending patterns</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-date">Start Date</Label>
              <Input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-date">End Date</Label>
              <div className="flex gap-2">
                <Input
                  id="end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
                {hasFilters && (
                  <Button variant="outline" onClick={clearFilters}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {expenses.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              No expenses yet. Add expenses or use the Playground mode to generate sample data.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DailyExpensesChart
            expenses={expenses}
            startDate={startDate || undefined}
            endDate={endDate || undefined}
          />
          <CategoryBreakdownChart
            expenses={expenses}
            startDate={startDate || undefined}
            endDate={endDate || undefined}
          />
          <div className="lg:col-span-2">
            <MonthlyTrendsChart
              expenses={expenses}
              startDate={startDate || undefined}
              endDate={endDate || undefined}
            />
          </div>
        </div>
      )}
    </div>
  )
}
