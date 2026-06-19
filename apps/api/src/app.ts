import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env'
import { errorHandler } from './middleware/errorHandler'
import { routes } from './routes'

export const app = express()

// Security & Standard Middleware
app.use(helmet())
app.use(cors({ origin: env.WEB_URL }))

// Webhook routes must be before express.json()
// app.use('/api/payments/webhook', express.raw({ type: 'application/json' }), paymentWebhookController)

// Body parser
app.use(express.json())

// API Routes
app.use('/api', routes)

// Global Error Handler
app.use(errorHandler)
