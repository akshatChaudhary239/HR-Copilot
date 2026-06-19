import { OpenRouterProvider } from '../providers/openrouter.provider'
import { PARSER_PROMPT } from '../prompts/parser.prompt'

export async function parseResume(resumeText: string) {
  const provider = new OpenRouterProvider()
  const schema = {
    skills: ['string'],
    experienceYears: 0,
    currentRole: 'string',
    currentCompany: 'string',
    education: [{ degree: 'string', institution: 'string', year: 'string' }],
    certifications: ['string'],
    projects: [{ name: 'string', description: 'string', technologies: ['string'] }],
    techStack: ['string'],
    languages: ['string'],
    achievements: ['string'],
  }

  return await provider.generateStructuredResponse<any>(PARSER_PROMPT, schema, `Resume Text:\n${resumeText}`)
}
