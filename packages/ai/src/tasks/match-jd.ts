import { OpenRouterProvider } from '../providers/openrouter.provider'
import { MATCHER_PROMPT } from '../prompts/matcher.prompt'

export async function matchJd(parsedProfile: any, jobDescription: string, requiredSkills: string[], preferredSkills: string[]) {
  const provider = new OpenRouterProvider()
  const schema = {
    skillsScore: 0,
    experienceScore: 0,
    educationScore: 0,
    techStackScore: 0,
    matchedSkills: ['string'],
    missingSkills: ['string'],
    matchBreakdown: { strengths: ['string'], weaknesses: ['string'] },
  }

  const context = `
Job Description:
Required Skills: ${requiredSkills.join(', ')}
Preferred Skills: ${preferredSkills.join(', ')}

Candidate Profile:
${JSON.stringify(parsedProfile, null, 2)}
`

  return await provider.generateStructuredResponse<any>(MATCHER_PROMPT, schema, context)
}
