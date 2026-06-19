import { BaseProvider } from './base.provider'

export class OpenRouterProvider extends BaseProvider {
  private apiKey: string
  private baseUrl: string

  constructor() {
    super('openrouter', process.env.AI_MODEL || 'qwen/qwen-2.5-72b-instruct:free')
    this.apiKey = process.env.OPENROUTER_API_KEY || ''
    this.baseUrl = process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1'
  }

  async generateResponse(prompt: string, context?: string): Promise<string> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
        'HTTP-Referer': process.env.WEB_URL || 'http://localhost:3000',
        'X-Title': 'HR Copilot',
      },
      body: JSON.stringify({
        model: this.modelName,
        messages: [
          ...(context ? [{ role: 'system', content: context }] : []),
          { role: 'user', content: prompt },
        ],
      }),
    })

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.choices[0]?.message?.content || ''
  }

  async generateStructuredResponse<T>(prompt: string, schema: any, context?: string): Promise<T> {
    // Basic implementation for structured response (could use JSON mode if supported)
    const systemPrompt = `You are a strict JSON generator. Ensure the output strictly follows this JSON schema: ${JSON.stringify(schema)}. Return ONLY valid JSON, without markdown formatting or code blocks.\n\n${context || ''}`
    const result = await this.generateResponse(prompt, systemPrompt)
    try {
      // Remove any potential markdown code blocks around the JSON
      const cleanJson = result.replace(/```json/g, '').replace(/```/g, '').trim()
      return JSON.parse(cleanJson) as T
    } catch (error) {
      throw new Error(`Failed to parse structured response: ${error}`)
    }
  }
}
