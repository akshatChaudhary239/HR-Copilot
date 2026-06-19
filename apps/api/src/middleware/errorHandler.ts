import { Request, Response, NextFunction } from 'express'
import { AppError } from '../utils/errors'

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error(err)

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        message: err.message,
        code: err.name,
        details: err.details,
      },
    })
  }

  // Handle Zod validation errors globally if we throw them as normal errors
  if (err.name === 'ZodError') {
    return res.status(400).json({
      error: {
        message: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: err.errors,
      },
    })
  }

  // Generic 500
  res.status(500).json({
    error: {
      message: 'Internal server error',
      code: 'INTERNAL_ERROR',
    },
  })
}
