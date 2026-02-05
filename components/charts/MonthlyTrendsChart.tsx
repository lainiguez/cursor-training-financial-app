"use client"

import { useMemo } from "react"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js"
import { Bar } from "react-chartjs-2"
import { Expense } from "@/lib/types/expense"
import { getMonthlyTrendsData } from "@/lib/utils/charts"
import { ChartCard } from "@/components/ChartCard"

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface MonthlyTrendsChartProps {
  expenses: Expense[]
  startDate?: string
  endDate?: string
}

export function MonthlyTrendsChart({
  expenses,
  startDate,
  endDate,
}: MonthlyTrendsChartProps) {
  const data = useMemo(() => {
    const chartData = getMonthlyTrendsData(expenses, startDate, endDate)

    return {
      labels: chartData.map((d) => d.month),
      datasets: [
        {
          label: "Monthly Spending",
          data: chartData.map((d) => d.amount),
          backgroundColor: "hsl(var(--primary))",
          borderRadius: 4,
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
      title="Monthly Trends"
      description="Compare your spending across different months"
    >
      <div className="h-[300px]">
        <Bar data={data} options={options} />
      </div>
    </ChartCard>
  )
}
