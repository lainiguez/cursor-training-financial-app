import { Expense } from "@/lib/types/expense"

const STORAGE_KEY = "smart-finance-expenses"

export function getExpenses(): Expense[] {
  if (typeof window === "undefined") return []
  
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return []
    return JSON.parse(data) as Expense[]
  } catch (error) {
    console.error("Error reading expenses from localStorage:", error)
    return []
  }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === "undefined") return
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
  } catch (error) {
    console.error("Error saving expenses to localStorage:", error)
    throw error
  }
}

export function addExpense(expense: Omit<Expense, "id" | "createdAt">): Expense {
  const expenses = getExpenses()
  const newExpense: Expense = {
    ...expense,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  expenses.push(newExpense)
  saveExpenses(expenses)
  return newExpense
}

export function updateExpense(id: string, updates: Partial<Omit<Expense, "id" | "createdAt">>): Expense | null {
  const expenses = getExpenses()
  const index = expenses.findIndex((e) => e.id === id)
  if (index === -1) return null
  
  expenses[index] = { ...expenses[index], ...updates }
  saveExpenses(expenses)
  return expenses[index]
}

export function deleteExpense(id: string): boolean {
  const expenses = getExpenses()
  const filtered = expenses.filter((e) => e.id !== id)
  if (filtered.length === expenses.length) return false
  
  saveExpenses(filtered)
  return true
}

export function clearAllExpenses(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEY)
}
