import { Router } from 'express'
import { tenantMiddleware } from '../middleware/tenant'
import { requireClerkAuth } from '@hr-copilot/auth'
import { razorpay, PLANS } from '@hr-copilot/payments'
import { prisma } from '@hr-copilot/database'
import { AppError } from '../utils/errors'

export const paymentRoutes = Router()

paymentRoutes.post('/create-order', requireClerkAuth, tenantMiddleware, async (req, res, next) => {
  try {
    const { campaignId, planId } = req.body

    const plan = PLANS[planId as keyof typeof PLANS]
    if (!plan) throw new AppError('Invalid plan ID', 400)

    const razorpayOrder = await razorpay.orders.create({
      amount: plan.priceINR,
      currency: 'INR',
      receipt: `campaign_${campaignId}`,
      notes: {
        campaignId,
        organizationId: req.organization.id,
        planId,
      },
    })

    await prisma.payment.create({
      data: {
        organizationId: req.organization.id,
        campaignId,
        razorpayOrderId: razorpayOrder.id,
        amount: plan.priceINR,
        currency: 'INR',
        status: 'PENDING',
        planType: planId,
      },
    })

    res.json({ orderId: razorpayOrder.id, amount: plan.priceINR, currency: 'INR' })
  } catch (err) {
    next(err)
  }
})
