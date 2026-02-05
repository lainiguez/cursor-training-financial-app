import { NextRequest } from "next/server"
import { createAdvisor, formatExpensesForContext, createSystemPrompt } from "@/lib/ai/advisor"
import { StreamingTextResponse, Message } from "ai"
import { HumanMessage, SystemMessage, AIMessage } from "@langchain/core/messages"
import { BytesOutputParser } from "@langchain/core/output_parsers"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  try {
    const { messages, expenses = [] } = await req.json()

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

    // Use provided expenses context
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
    const systemPrompt = `${createSystemPrompt()}

Current Expense Data:
${expenseContext}`

    // Convert all messages to LangChain format, maintaining conversation history
    const langchainMessages = [
      new SystemMessage(systemPrompt),
      ...messages.map((msg: Message) => {
        if (msg.role === "user") {
          return new HumanMessage(msg.content)
        } else if (msg.role === "assistant") {
          return new AIMessage(msg.content)
        }
        return new HumanMessage(msg.content) // fallback
      }),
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

    // Convert LangChain stream to format compatible with Vercel AI SDK
    const encoder = new TextEncoder()
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            // Extract content from different possible chunk formats
            let content = ""

            if (typeof chunk === "string") {
              content = chunk
            } else if (chunk?.content) {
              // AIMessageChunk from LangChain
              if (typeof chunk.content === "string") {
                content = chunk.content
              } else if (Array.isArray(chunk.content)) {
                // Handle content arrays
                content = chunk.content
                  .map((item: any) => (typeof item === "string" ? item : item.text || ""))
                  .join("")
              }
            }

            if (content) {
              // Encode as data stream format expected by ai/react
              const data = `0:${JSON.stringify(content)}\n`
              controller.enqueue(encoder.encode(data))
            }
          }
          controller.close()
        } catch (error) {
          console.error("Streaming error:", error)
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