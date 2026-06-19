import { Job } from 'bullmq'
import { prisma } from '@hr-copilot/database'
import { deleteFile } from '@hr-copilot/storage'

export async function retentionWorker(job: Job) {
  // Finds campaigns where retentionDeadline < now
  const expiredCampaigns = await prisma.hiringCampaign.findMany({
    where: {
      status: { not: 'ARCHIVED' },
      retentionDeadline: { lte: new Date() },
    },
  })

  for (const campaign of expiredCampaigns) {
    await processCampaignRetention(campaign.id)
  }
}

async function processCampaignRetention(campaignId: string) {
  await prisma.$transaction(async (tx) => {
    const candidates = await tx.candidate.findMany({
      where: { campaignId },
      include: { resume: true },
    })

    for (const candidate of candidates) {
      // Anonymize PII
      await tx.candidate.update({
        where: { id: candidate.id },
        data: {
          email: `anon-${candidate.id}@deleted.hrcopilot.ai`,
          firstName: 'REDACTED',
          lastName: 'REDACTED',
          phone: null,
          linkedinUrl: null,
          githubUrl: null,
          portfolioUrl: null,
          isPiiDeleted: true,
        },
      })

      // Delete resume from R2
      if (candidate.resume) {
        await deleteFile(candidate.resume.r2Key)
        await tx.resume.delete({ where: { candidateId: candidate.id } })
      }
    }

    // Mark campaign as fully archived
    await tx.hiringCampaign.update({
      where: { id: campaignId },
      data: { status: 'ARCHIVED' },
    })
  })
}
