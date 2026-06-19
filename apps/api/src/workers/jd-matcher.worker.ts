import { Job } from 'bullmq'
import { prisma } from '@hr-copilot/database'
import { matchJd } from '@hr-copilot/ai'
import { queues } from '../queues'

export async function matchJdWorker(job: Job) {
  const { candidateId } = job.data

  const candidate = await prisma.candidate.findUnique({
    where: { id: candidateId },
    include: { parsedProfile: true, campaign: true },
  })

  if (!candidate || !candidate.parsedProfile || !candidate.campaign) return

  const matchData = await matchJd(
    candidate.parsedProfile,
    candidate.campaign.jobDescription,
    candidate.campaign.requiredSkills,
    candidate.campaign.preferredSkills
  )

  const overallScore =
    matchData.skillsScore * 0.4 +
    matchData.experienceScore * 0.3 +
    matchData.techStackScore * 0.2 +
    matchData.educationScore * 0.1

  await prisma.jdMatch.create({
    data: {
      candidateId,
      overallScore,
      skillsScore: matchData.skillsScore,
      experienceScore: matchData.experienceScore,
      educationScore: matchData.educationScore,
      techStackScore: matchData.techStackScore,
      matchedSkills: matchData.matchedSkills,
      missingSkills: matchData.missingSkills,
      matchBreakdown: matchData.matchBreakdown,
    },
  })

  // Update candidate score
  await prisma.candidate.update({
    where: { id: candidateId },
    data: { matchScore: parseFloat(overallScore.toFixed(1)) },
  })

  // Optionally trigger question gen if they meet a threshold, or let HR review first
  // Assuming HR Copilot automatically prepares the interview:
  await queues.questionGen.add('generate-questions', { candidateId })
}
