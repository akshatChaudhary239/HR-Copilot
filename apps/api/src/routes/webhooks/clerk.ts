import { Router } from 'express'
import express from 'express'
import { Webhook } from 'svix'
import { env } from '../../config/env'
import { prisma } from '@hr-copilot/database'

export const clerkWebhookRoutes = Router()

clerkWebhookRoutes.post('/', express.raw({ type: 'application/json' }), async (req, res, next) => {
  try {
    const svix_id = req.headers['svix-id'] as string
    const svix_timestamp = req.headers['svix-timestamp'] as string
    const svix_signature = req.headers['svix-signature'] as string

    if (!svix_id || !svix_timestamp || !svix_signature) {
      return res.status(400).send('Missing svix headers')
    }

    const wh = new Webhook(env.CLERK_WEBHOOK_SECRET)
    let evt: any

    try {
      evt = wh.verify(req.body, {
        'svix-id': svix_id,
        'svix-timestamp': svix_timestamp,
        'svix-signature': svix_signature,
      })
    } catch (err) {
      return res.status(400).send('Invalid webhook signature')
    }

    const eventType = evt.type

    if (eventType === 'organization.created') {
      const { id, name } = evt.data
      await prisma.organization.create({
        data: {
          clerkOrgId: id,
          name: name,
          slug: (name || 'org').toLowerCase().replace(/\s+/g, '-') + '-' + Math.random().toString(36).substring(7)
        }
      })
    }

    if (eventType === 'user.created') {
      const { id, email_addresses, first_name, last_name } = evt.data
      const primaryEmail = email_addresses?.[0]?.email_address || ''
      
      await prisma.user.create({
        data: {
          clerkUserId: id,
          email: primaryEmail,
          firstName: first_name || '',
          lastName: last_name || ''
        }
      })
    }

    res.json({ received: true })
  } catch (err) {
    next(err)
  }
})
