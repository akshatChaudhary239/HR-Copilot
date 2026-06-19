import Razorpay from 'razorpay'
import crypto from 'crypto'

const key_id = process.env.RAZORPAY_KEY_ID || ''
const key_secret = process.env.RAZORPAY_KEY_SECRET || ''

export const razorpay = new Razorpay({
  key_id,
  key_secret,
})

export function verifyWebhookSignature(body: string | Buffer, signature: string, secret: string): boolean {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(body)
    .digest('hex')

  return signature === expectedSignature
}
