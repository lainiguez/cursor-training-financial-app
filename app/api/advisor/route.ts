import { NextRequest } from "next/server"
import { createAdvisor, formatExpensesForContext, createSystemPrompt } from "@/lib/ai/advisor"
import { getExpenses } from "@/lib/utils/storage"
import { StreamingTextResponse } from "ai"
import { HumanMessage, SystemMessage } from "@langchain/core/messages"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    // Validate messages
    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: "Invalid messages format" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      )
    }

    // Get user's expenses for context
    const expenses = getExpenses()
    const expenseContext = formatExpensesForContext(expenses)

    // Create the advisor - this will throw if API key is missing
    let advisor
    try {
      advisor = createAdvisor()
    } catch (advisorError: any) {
      console.error("Failed to create advisor:", advisorError)
      return new Response(
        JSON.stringify({
          error: advisorError.message || "Failed to initialize AI advisor. Please check your API key configuration.",
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      )
    }

    // Create system message with context
    const systemMessage = `${createSystemPrompt()}

Current Expense Data:
${expenseContext}`

    // Get the last user message
    const lastMessage = messages[messages.length - 1]
    if (!lastMessage || lastMessage.role !== "user") {
      return new Response(
        JSON.stringify({ error: "No user message found" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      )
    }

    // Create LangChain messages
    const langchainMessages = [
      new SystemMessage(systemMessage),
      new HumanMessage(lastMessage.content),
    ]

    // Stream the response
    let stream
    try {
      stream = await advisor.stream(langchainMessages)
    } catch (streamError: any) {
      console.error("Failed to start streaming:", streamError)
      return new Response(
        JSON.stringify({
          error: streamError.message || "Failed to start AI response stream",
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      )
    }

    // Convert to ReadableStream compatible with Vercel AI SDK
    const encoder = new TextEncoder()
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            // Handle different chunk formats from LangChain
            let content = ""
            if (typeof chunk === "string") {
              content = chunk
            } else if (chunk?.content !== undefined) {
              // Handle AIMessageChunk or similar
              content = typeof chunk.content === "string" ? chunk.content : String(chunk.content)
            } else if (chunk?.text) {
              content = chunk.text
            } else {
              // Skip if we can't extract content
              continue
            }
            
            if (content) {
              controller.enqueue(encoder.encode(content))
            }
          }
          controller.close()
        } catch (error) {
          console.error("Streaming error:", error)
          const errorMessage = error instanceof Error ? error.message : "Streaming failed"
          // Try to send error as text before closing
          try {
            controller.enqueue(encoder.encode(`\n\nError: ${errorMessage}`))
          } catch (e) {
            // Ignore if we can't send
          }
          controller.error(error)
        }
      },
    })

    return new StreamingTextResponse(readableStream)
  } catch (error: any) {
    console.error("AI Advisor error:", error)
    return new Response(
      JSON.stringify({
        error: error.message || "Failed to get AI response",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    )
  }
}
