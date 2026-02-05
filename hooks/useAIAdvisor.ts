"use client"

import { useState, useCallback } from "react"
import { useChat } from "ai/react"
import { useExpenses } from "@/hooks/useExpenses"

export function useAIAdvisor() {
  const { expenses } = useExpenses()
  const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat({
    api: "/api/advisor",
    body: {
      expenses,
    },
  })

  return {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    error,
  }
}
