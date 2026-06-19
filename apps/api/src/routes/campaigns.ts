import { Router } from 'express'
import { tenantMiddleware } from '../middleware/tenant'
import { requireClerkAuth } from '@hr-copilot/auth'

export const campaignRoutes = Router()

campaignRoutes.use(requireClerkAuth)
campaignRoutes.use(tenantMiddleware)

campaignRoutes.get('/', async (req, res, next) => {
  try {
    // List campaigns for org
    res.json({ data: [] })
  } catch (err) {
    next(err)
  }
})
