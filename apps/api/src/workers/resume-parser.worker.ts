import { Job } from 'bullmq'
import { prisma } from '@hr-copilot/database'
import { parseResume } from '@hr-copilot/ai'
import { queues } from '../queues'
import { getPresignedUrl } from '@hr-copilot/storage'
const PDFParse = require('pdf-parse')

export async function parseResumeWorker(job: Job) {
  const { candidateId } = job.data

  const candidate = await prisma.candidate.findUnique({
    where: { id: candidateId },
    include: { resume: true, campaign: true },
  })

  if (!candidate || !candidate.resume) return

  // 1. Fetch resume from R2 using presigned URL
  const url = await getPresignedUrl(candidate.resume.r2Key)
  const response = await fetch(url)
  const buffer = await response.arrayBuffer()

  // 2. Parse text from PDF/Word
  const pdfData = await PDFParse(Buffer.from(buffer))
  const rawText = pdfData.text

  // 3. AI Parsing
  const parsedData = await parseResume(rawText)

  // 4. Save to database
  await prisma.parsedProfile.create({
    data: {
      candidateId,
      rawText,
      ...parsedData,
      education: parsedData.education || [],
      projects: parsedData.projects || [],
    },
  })

  // 5. Update Candidate Status
  await prisma.candidate.update({
    where: { id: candidateId },
    data: { status: 'SCREENING' },
  })

  // 6. Enqueue next task
  await queues.jdMatcher.add('match-jd', { candidateId })
}
