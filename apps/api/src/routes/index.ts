import { Router } from 'express'
import { campaignRoutes } from './campaigns'
import { paymentRoutes } from './payments'
import { razorpayWebhookRoutes } from './webhooks/razorpay'
import { clerkWebhookRoutes } from './webhooks/clerk'

export const routes = Router()

routes.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

routes.use('/campaigns', campaignRoutes)
routes.use('/payments', paymentRoutes)
routes.use('/webhooks/razorpay', razorpayWebhookRoutes)
routes.use('/webhooks/clerk', clerkWebhookRoutes)
