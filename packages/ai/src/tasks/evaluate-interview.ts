import { OpenRouterProvider } from '../providers/openrouter.provider'
import { EVALUATOR_PROMPT } from '../prompts/evaluator.prompt'

export async function evaluateInterview(parsedProfile: any, questionsAndAnswers: any[]) {
  const provider = new OpenRouterProvider()
  const schema = {
    technicalScore: 0,
    communicationScore: 0,
    problemSolvingScore: 0,
    experienceScore: 0,
    confidenceScore: 0,
    strengths: ['string'],
    weaknesses: ['string'],
    riskFactors: ['string'],
    recommendation: 'string',
    evaluationSummary: 'string',
  }

  const context = `
Candidate Profile:
${JSON.stringify(parsedProfile, null, 2)}

Interview Q&A:
${JSON.stringify(questionsAndAnswers, null, 2)}
`

  return await provider.generateStructuredResponse<any>(EVALUATOR_PROMPT, schema, context)
}
