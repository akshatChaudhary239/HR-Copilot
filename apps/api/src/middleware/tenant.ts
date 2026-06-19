import { Request, Response, NextFunction } from 'express'
import { prisma, Organization } from '@hr-copilot/database'
import { AppError } from '../utils/errors'

declare global {
  namespace Express {
    interface Request {
      organization: Organization
    }
  }
}

export async function tenantMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const auth = (req as any).auth // From Clerk
    if (!auth || !auth.orgId) {
      throw new AppError('Organization not found in token', 401)
    }

    const organization = await prisma.organization.findUnique({
      where: { clerkOrgId: auth.orgId },
    })

    if (!organization) {
      throw new AppError('Organization not registered', 403)
    }

    req.organization = organization
    next()
  } catch (error) {
    next(error)
  }
}
