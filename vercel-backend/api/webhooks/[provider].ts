import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getProvider } from '@/lib/providers';
import { getDonation, updateDonationStatus } from '@/lib/db/donations';
import { ValidationError, NotFoundError, sendError } from '@/lib/utils/errors';
import { logger } from '@/lib/utils/logger';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: { code: 'METHOD_NOT_ALLOWED' } });
  }

  try {
    const { provider: providerName } = req.query;
    if (typeof providerName !== 'string') {
      throw new ValidationError('Provider name is required');
    }

    const provider = getProvider(providerName);

    // Normalize headers to lowercase
    const headers: Record<string, string> = {};
    for (const [key, value] of Object.entries(req.headers)) {
      if (typeof value === 'string') headers[key.toLowerCase()] = value;
    }

    const webhook = await provider.verifyWebhook(headers, req.body);
    logger.info('Webhook verified', { provider: webhook.provider, txRef: webhook.txRef });

    const donation = await getDonation(webhook.txRef);
    if (!donation) {
      logger.warn('Webhook for unknown donation', { txRef: webhook.txRef });
      // Return 200 to acknowledge receipt (prevent retries) but log the anomaly
      return res.status(200).json({ success: true, received: true });
    }

    await updateDonationStatus(webhook.txRef, webhook.status);

    return res.status(200).json({ success: true, received: true });
  } catch (error) {
    logger.error('Webhook processing failed', { error });
    if (error instanceof ValidationError) {
      return res.status(400).json({ success: false, error: { code: error.code } });
    }
    return sendError(res, error);
  }
}