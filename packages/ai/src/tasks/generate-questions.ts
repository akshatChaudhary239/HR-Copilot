import { OpenRouterProvider } from '../providers/openrouter.provider'
import { GENERATOR_PROMPT } from '../prompts/generator.prompt'

export async function generateQuestions(parsedProfile: any, jobDescription: string) {
  const provider = new OpenRouterProvider()
  const schema = [
    {
      category: 'string',
      questionText: 'string',
      context: 'string',
    },
  ]

  const context = `
Job Description:
${jobDescription}

Candidate Profile:
${JSON.stringify(parsedProfile, null, 2)}
`

  return await provider.generateStructuredResponse<any[]>(GENERATOR_PROMPT, schema, context)
}
