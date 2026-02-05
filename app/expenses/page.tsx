"use client"

import { useExpenses } from "@/hooks/useExpenses"
import { ExpenseList } from "@/components/ExpenseList"

export default function ExpensesPage() {
  const { expenses, addExpense, updateExpense, deleteExpense } = useExpenses()

  return (
    <div className="container mx-auto px-4 py-8">
      <ExpenseList
        expenses={expenses}
        onAdd={addExpense}
        onUpdate={updateExpense}
        onDelete={deleteExpense}
      />
    </div>
  )
}
