import { app } from './app'
import { env } from './config/env'
import { prisma } from '@hr-copilot/database'
import { queues } from './queues'

async function bootstrap() {
  try {
    // Database check
    await prisma.$connect()
    console.log('✅ Connected to database')

    // Redis check
    await queues.init()
    console.log('✅ Connected to Redis & initialized queues')

    app.listen(env.PORT, () => {
      console.log(`✅ API Server running on port ${env.PORT} in ${env.NODE_ENV} mode`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

bootstrap()
