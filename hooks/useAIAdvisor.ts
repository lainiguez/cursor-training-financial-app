"use client"

import { useState, useCallback } from "react"
import { useChat } from "ai/react"

export function useAIAdvisor() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat({
    api: "/api/advisor",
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
