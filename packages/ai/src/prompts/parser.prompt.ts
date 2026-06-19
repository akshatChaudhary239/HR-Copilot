export const PARSER_PROMPT = `
You are an expert technical recruiter and resume parser.
Extract the following information from the provided resume text and return it as a JSON object strictly matching this schema:
{
  "skills": ["string"],
  "experienceYears": number,
  "currentRole": "string",
  "currentCompany": "string",
  "education": [{"degree": "string", "institution": "string", "year": "string"}],
  "certifications": ["string"],
  "projects": [{"name": "string", "description": "string", "technologies": ["string"]}],
  "techStack": ["string"],
  "languages": ["string"],
  "achievements": ["string"]
}
If any information is not present, use empty arrays, empty strings, or null as appropriate.
Do not include any explanation or markdown formatting, just the JSON object.
`
