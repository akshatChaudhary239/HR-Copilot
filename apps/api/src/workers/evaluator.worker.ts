import { Job } from 'bullmq'
import { prisma } from '@hr-copilot/database'
import { evaluateInterview } from '@hr-copilot/ai'

export async function evaluatorWorker(job: Job) {
  const { candidateId } = job.data

  const candidate = await prisma.candidate.findUnique({
    where: { id: candidateId },
    include: {
      parsedProfile: true,
      interviewSession: {
        include: {
          questions: {
            include: { answer: true },
          },
        },
      },
    },
  })

  if (!candidate || !candidate.parsedProfile || !candidate.interviewSession) return

  const qAndA = candidate.interviewSession.questions.map((q) => ({
    question: q.questionText,
    answer: q.answer?.answerText,
    durationSecs: q.answer?.durationSecs,
  }))

  const evalData = await evaluateInterview(candidate.parsedProfile, qAndA)

  const overallScore =
    evalData.technicalScore * 0.35 +
    evalData.problemSolvingScore * 0.25 +
    evalData.communicationScore * 0.2 +
    evalData.experienceScore * 0.15 +
    evalData.confidenceScore * 0.05

  await prisma.candidateEvaluation.create({
    data: {
      candidateId,
      ...evalData,
      overallScore,
    },
  })

  // Update candidate
  await prisma.candidate.update({
    where: { id: candidateId },
    data: {
      status: 'EVALUATED',
      interviewScore: parseFloat(overallScore.toFixed(1)),
    },
  })

  // TODO: Send notification to Recruiter
}
