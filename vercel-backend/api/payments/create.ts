import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';
import { getProvider } from '@/lib/providers';
import { saveDonation } from '@/lib/db/donations';
import { ValidationError, sendError } from '@/lib/utils/errors';
import { logger } from '@/lib/utils/logger';

const createPaymentSchema = z.object({
  provider: z.string().default('paychangu'),
  amount: z.number().positive().max(10000000),
  currency: z.string().default('MWK'),
  donorType: z.enum(['anonymous', 'named']),
  donorName: z.string().optional(),
  donorContact: z.string().optional(),
  returnUrl: z.string().url(),
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: { code: 'METHOD_NOT_ALLOWED' } });
  }

  try {
    const parsed = createPaymentSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError(parsed.error.errors.map(e => e.message).join(', '));
    }

    const data = parsed.data;

    if (data.donorType === 'named' && !data.donorName?.trim()) {
      throw new ValidationError('Donor name is required for named donations');
    }

    const txRef = `ah-don-${uuidv4()}`;
    const provider = getProvider(data.provider);

    const result = await provider.createPayment({
      ...data,
      txRef,
    });

    const now = new Date().toISOString();
    await saveDonation({
      id: txRef,
      txRef,
      provider: data.provider,
      amount: data.amount,
      currency: data.currency,
      status: 'pending',
      donorType: data.donorType,
      donorName: data.donorName,
      donorContact: data.donorContact,
      createdAt: now,
      updatedAt: now,
    });

    return res.status(200).json({
      success: true,
      data: {
        txRef: result.txRef,
        checkoutUrl: result.checkoutUrl,
        provider: result.provider,
      },
    });
  } catch (error) {
    logger.error('Create payment failed', { error });
    return sendError(res, error);
  }
}