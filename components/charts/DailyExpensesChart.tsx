"use client"

import { useMemo } from "react"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js"
import { Line } from "react-chartjs-2"
import { Expense } from "@/lib/types/expense"
import { getDailyExpensesData } from "@/lib/utils/charts"
import { format } from "date-fns"
import { ChartCard } from "@/components/ChartCard"

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface DailyExpensesChartProps {
  expenses: Expense[]
  startDate?: string
  endDate?: string
}

export function DailyExpensesChart({
  expenses,
  startDate,
  endDate,
}: DailyExpensesChartProps) {
  const data = useMemo(() => {
    const chartData = getDailyExpensesData(expenses, startDate, endDate)

    return {
      labels: chartData.map((d) => format(new Date(d.date), "MMM d")),
      datasets: [
        {
          label: "Daily Expenses",
          data: chartData.map((d) => d.amount),
          borderColor: "hsl(var(--primary))",
          backgroundColor: "hsl(var(--primary) / 0.1)",
          fill: true,
          tension: 0.4,
        },
      ],
    }
  }, [expenses, startDate, endDate])

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `$${context.parsed.y.toFixed(2)}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: any) => `$${value}`,
        },
      },
    },
  }

  return (
    <ChartCard
      title="Daily Expenses"
      description="Track your daily spending over time"
    >
      <div className="h-[300px]">
        <Line data={data} options={options} />
      </div>
    </ChartCard>
  )
}
