import { requireAuth } from '@clerk/express'

// Can add custom clerk utilities here
export const requireClerkAuth = requireAuth()
