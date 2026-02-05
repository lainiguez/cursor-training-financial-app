"use client"

import { useState, useEffect, useCallback } from "react"
import { Expense, ExpenseFilters } from "@/lib/types/expense"
import {
  getExpenses,
  saveExpenses,
  addExpense as addExpenseToStorage,
  updateExpense as updateExpenseInStorage,
  deleteExpense as deleteExpenseFromStorage,
  clearAllExpenses as clearAllExpensesFromStorage,
} from "@/lib/utils/storage"

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setExpenses(getExpenses())
    setIsLoading(false)
  }, [])

  const addExpense = useCallback((expense: Omit<Expense, "id" | "createdAt">) => {
    const newExpense = addExpenseToStorage(expense)
    setExpenses((prev) => [...prev, newExpense])
    return newExpense
  }, [])

  const updateExpense = useCallback((id: string, updates: Partial<Omit<Expense, "id" | "createdAt">>) => {
    const updated = updateExpenseInStorage(id, updates)
    if (updated) {
      setExpenses((prev) => prev.map((e) => (e.id === id ? updated : e)))
    }
    return updated
  }, [])

  const deleteExpense = useCallback((id: string) => {
    const deleted = deleteExpenseFromStorage(id)
    if (deleted) {
      setExpenses((prev) => prev.filter((e) => e.id !== id))
    }
    return deleted
  }, [])

  const clearAllExpenses = useCallback(() => {
    clearAllExpensesFromStorage()
    setExpenses([])
  }, [])

  const filterExpenses = useCallback((filters: ExpenseFilters): Expense[] => {
    return expenses.filter((expense) => {
      if (filters.category && expense.category !== filters.category) {
        return false
      }
      if (filters.startDate && expense.date < filters.startDate) {
        return false
      }
      if (filters.endDate && expense.date > filters.endDate) {
        return false
      }
      return true
    })
  }, [expenses])

  return {
    expenses,
    isLoading,
    addExpense,
    updateExpense,
    deleteExpense,
    clearAllExpenses,
    filterExpenses,
  }
}
