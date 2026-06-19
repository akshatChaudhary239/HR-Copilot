import { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { AppError } from '../utils/errors'

export function validate<T extends z.ZodSchema>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      throw new AppError(
        'Validation failed',
        400,
        result.error.flatten().fieldErrors
      )
    }
    req.body = result.data
    next()
  }
}
