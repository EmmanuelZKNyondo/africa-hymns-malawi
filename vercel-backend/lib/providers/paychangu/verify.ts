import { createHmac, timingSafeEqual } from 'crypto';
import { getConfig } from '@/lib/config';
import { ValidationError } from '@/lib/utils/errors';

export function verifyPayChanguWebhook(
  signature: string | undefined,
  payload: unknown,
): void {
  if (!signature) {
    throw new ValidationError('Missing webhook signature');
  }

  const webhookSecret = getConfig().PAYCHANGU_WEBHOOK_SECRET;
  const payloadString = typeof payload === 'string' ? payload : JSON.stringify(payload);

  const expectedSignature = createHmac('sha256', webhookSecret)
    .update(payloadString)
    .digest('hex');

  const sigBuffer = Buffer.from(signature, 'hex');
  const expectedBuffer = Buffer.from(expectedSignature, 'hex');

  if (sigBuffer.length !== expectedBuffer.length || !timingSafeEqual(sigBuffer, expectedBuffer)) {
    throw new ValidationError('Invalid webhook signature');
  }
}