import { Job } from 'bullmq'
import { prisma } from '@hr-copilot/database'
import { generateQuestions } from '@hr-copilot/ai'

export async function questionGenWorker(job: Job) {
  const { candidateId } = job.data

  const candidate = await prisma.candidate.findUnique({
    where: { id: candidateId },
    include: { parsedProfile: true, campaign: true },
  })

  if (!candidate || !candidate.parsedProfile || !candidate.campaign) return

  const questions = await generateQuestions(
    candidate.parsedProfile,
    candidate.campaign.jobDescription
  )

  // 1. Create interview session
  const session = await prisma.interviewSession.create({
    data: {
      candidateId,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      totalQuestions: questions.length,
    },
  })

  // 2. Create questions
  await prisma.interviewQuestion.createMany({
    data: questions.map((q: any, index: number) => ({
      sessionId: session.id,
      category: q.category,
      questionText: q.questionText,
      context: q.context,
      orderIndex: index,
    })),
  })

  // 3. Update candidate status
  await prisma.candidate.update({
    where: { id: candidateId },
    data: { status: 'INTERVIEW_PENDING' },
  })

  // TODO: Send Email to Candidate with Interview Link
}
