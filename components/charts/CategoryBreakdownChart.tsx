"use client"

import { useMemo } from "react"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js"
import { Doughnut } from "react-chartjs-2"
import { Expense } from "@/lib/types/expense"
import { getCategoryBreakdownData } from "@/lib/utils/charts"
import { getCategoryColor } from "@/lib/utils/categories"
import { ChartCard } from "@/components/ChartCard"

ChartJS.register(ArcElement, Tooltip, Legend)

interface CategoryBreakdownChartProps {
  expenses: Expense[]
  startDate?: string
  endDate?: string
}

export function CategoryBreakdownChart({
  expenses,
  startDate,
  endDate,
}: CategoryBreakdownChartProps) {
  const data = useMemo(() => {
    const chartData = getCategoryBreakdownData(expenses, startDate, endDate)

    return {
      labels: chartData.map((d) => d.category),
      datasets: [
        {
          data: chartData.map((d) => d.amount),
          backgroundColor: chartData.map((d) => getCategoryColor(d.category)),
          borderColor: "hsl(var(--background))",
          borderWidth: 2,
        },
      ],
    }
  }, [expenses, startDate, endDate])

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right" as const,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const label = context.label || ""
            const value = context.parsed || 0
            const total = context.dataset.data.reduce(
              (a: number, b: number) => a + b,
              0
            )
            const percentage = ((value / total) * 100).toFixed(1)
            return `${label}: $${value.toFixed(2)} (${percentage}%)`
          },
        },
      },
    },
  }

  return (
    <ChartCard
      title="Category Breakdown"
      description="See how your spending is distributed across categories"
    >
      <div className="h-[300px]">
        <Doughnut data={data} options={options} />
      </div>
    </ChartCard>
  )
}
