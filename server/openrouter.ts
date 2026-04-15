import { ENV } from "./_core/env";

export interface OpenRouterMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface OpenRouterRequest {
  model: string;
  messages: OpenRouterMessage[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
}

export interface OpenRouterResponse {
  id: string;
  choices: Array<{
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
  };
}

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

/**
 * Modelos disponibles en OpenRouter (verificados y funcionales):
 * - openai/gpt-3.5-turbo (Rápido y confiable)
 * - meta-llama/llama-2-70b-chat (Modelo potente de código abierto)
 * - mistralai/mistral-7b (Modelo rápido y eficiente)
 */
export const AVAILABLE_MODELS = {
  gpt35: "openai/gpt-3.5-turbo",
  llama2: "meta-llama/llama-2-70b-chat",
  mistral: "mistralai/mistral-7b",
} as const;

export const DEFAULT_MODEL = AVAILABLE_MODELS.gpt35;

export async function callOpenRouter(request: OpenRouterRequest): Promise<string> {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error("OPENROUTER_API_KEY is not configured");
  }

  try {
    const response = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "HTTP-Referer": "https://ai-os.manus.space",
        "X-Title": "AI.OS",
      },
      body: JSON.stringify({
        ...request,
        temperature: request.temperature || 0.7,
        max_tokens: request.max_tokens || 2048,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`OpenRouter API error: ${JSON.stringify(error)}`);
    }

    const data = (await response.json()) as OpenRouterResponse;
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error("No response content from OpenRouter");
    }

    return content;
  } catch (error) {
    console.error("[OpenRouter] Error calling API:", error);
    throw error;
  }
}

export async function testOpenRouterConnection(): Promise<boolean> {
  try {
    const response = await callOpenRouter({
      model: DEFAULT_MODEL,
      messages: [
        {
          role: "user",
          content: "Say 'OK' if you can read this.",
        },
      ],
      max_tokens: 10,
    });

    return response.toLowerCase().includes("ok");
  } catch (error) {
    console.error("[OpenRouter] Connection test failed:", error);
    return false;
  }
}
