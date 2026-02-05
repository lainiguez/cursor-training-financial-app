import { Expense } from "@/lib/types/expense"
import { format, startOfDay, parseISO, eachDayOfInterval, startOfMonth, endOfMonth, eachMonthOfInterval } from "date-fns"

export interface ChartDataPoint {
  date: string
  amount: number
}

export interface CategoryDataPoint {
  category: string
  amount: number
}

export interface MonthlyDataPoint {
  month: string
  amount: number
}

export function getDailyExpensesData(
  expenses: Expense[],
  startDate?: string,
  endDate?: string
): ChartDataPoint[] {
  const filtered = expenses.filter((expense) => {
    if (startDate && expense.date < startDate) return false
    if (endDate && expense.date > endDate) return false
    return true
  })

  const dateMap = new Map<string, number>()

  filtered.forEach((expense) => {
    const date = expense.date
    dateMap.set(date, (dateMap.get(date) || 0) + expense.amount)
  })

  const dates = Array.from(dateMap.keys()).sort()
  if (dates.length === 0) return []

  const start = startDate ? parseISO(startDate) : parseISO(dates[0])
  const end = endDate ? parseISO(endDate) : parseISO(dates[dates.length - 1])

  const allDates = eachDayOfInterval({ start, end })

  return allDates.map((date) => {
    const dateStr = format(date, "yyyy-MM-dd")
    return {
      date: dateStr,
      amount: dateMap.get(dateStr) || 0,
    }
  })
}

export function getCategoryBreakdownData(
  expenses: Expense[],
  startDate?: string,
  endDate?: string
): CategoryDataPoint[] {
  const filtered = expenses.filter((expense) => {
    if (startDate && expense.date < startDate) return false
    if (endDate && expense.date > endDate) return false
    return true
  })

  const categoryMap = new Map<string, number>()

  filtered.forEach((expense) => {
    categoryMap.set(
      expense.category,
      (categoryMap.get(expense.category) || 0) + expense.amount
    )
  })

  return Array.from(categoryMap.entries())
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
}

export function getMonthlyTrendsData(
  expenses: Expense[],
  startDate?: string,
  endDate?: string
): MonthlyDataPoint[] {
  const filtered = expenses.filter((expense) => {
    if (startDate && expense.date < startDate) return false
    if (endDate && expense.date > endDate) return false
    return true
  })

  if (filtered.length === 0) return []

  const monthMap = new Map<string, number>()

  filtered.forEach((expense) => {
    const date = parseISO(expense.date)
    const monthKey = format(date, "yyyy-MM")
    monthMap.set(monthKey, (monthMap.get(monthKey) || 0) + expense.amount)
  })

  const months = Array.from(monthMap.keys()).sort()
  if (months.length === 0) return []

  const start = parseISO(months[0] + "-01")
  const end = parseISO(months[months.length - 1] + "-01")

  const allMonths = eachMonthOfInterval({ start, end })

  return allMonths.map((month) => {
    const monthKey = format(month, "yyyy-MM")
    return {
      month: format(month, "MMM yyyy"),
      amount: monthMap.get(monthKey) || 0,
    }
  })
}
