import { Router } from 'express'
import express from 'express'
import { verifyWebhookSignature } from '@hr-copilot/payments'
import { env } from '../../config/env'
import { prisma } from '@hr-copilot/database'

export const razorpayWebhookRoutes = Router()

razorpayWebhookRoutes.post('/', express.raw({ type: 'application/json' }), async (req, res, next) => {
  try {
    const signature = req.headers['x-razorpay-signature'] as string
    
    if (!signature) {
      return res.status(400).send('Missing signature')
    }

    const isValid = verifyWebhookSignature(
      req.body,
      signature,
      env.RAZORPAY_WEBHOOK_SECRET
    )

    if (!isValid) {
      return res.status(400).send('Invalid signature')
    }

    const event = JSON.parse(req.body.toString())

    if (event.event === 'payment.captured') {
      const paymentData = event.payload.payment.entity
      const orderId = paymentData.order_id
      
      // Find the payment
      const payment = await prisma.payment.findUnique({
        where: { razorpayOrderId: orderId }
      })

      if (payment) {
        // Update payment status
        await prisma.payment.update({
          where: { id: payment.id },
          data: { status: 'PAID' }
        })

        if (payment.campaignId) {
          // Activate the associated campaign
          await prisma.hiringCampaign.update({
            where: { id: payment.campaignId },
            data: { status: 'ACTIVE' }
          })
        }
      }
    }

    res.json({ received: true })
  } catch (err) {
    next(err)
  }
})
