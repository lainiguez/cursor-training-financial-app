export interface Expense {
  id: string
  amount: number
  description: string
  category: string
  date: string // ISO date string (YYYY-MM-DD)
  createdAt: string // ISO timestamp
}

export interface ExpenseFormData {
  amount: number
  description: string
  category: string
  date: string
}

export interface ExpenseFilters {
  category?: string
  startDate?: string
  endDate?: string
}
