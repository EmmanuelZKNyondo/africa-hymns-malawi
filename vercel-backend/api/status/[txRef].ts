import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getDonation, updateDonationStatus } from '@/lib/db/donations';
import { getProvider } from '@/lib/providers';
import { NotFoundError, sendError } from '@/lib/utils/errors';
import { logger } from '@/lib/utils/logger';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: { code: 'METHOD_NOT_ALLOWED' } });
  }

  try {
    const { txRef } = req.query;
    if (typeof txRef !== 'string') {
      throw new NotFoundError('Transaction reference is required');
    }

    const donation = await getDonation(txRef);
    if (!donation) {
      throw new NotFoundError(`Donation not found: ${txRef}`);
    }

    // If still pending/processing, check with provider for latest status
    if (donation.status === 'pending' || donation.status === 'processing') {
      try {
        const provider = getProvider(donation.provider);
        const latest = await provider.getPaymentStatus(txRef);
        if (latest.status !== donation.status) {
          await updateDonationStatus(txRef, latest.status);
          donation.status = latest.status;
        }
      } catch (err) {
        logger.warn('Failed to fetch live status from provider', { txRef, err });
      }
    }

    return res.status(200).json({
      success: true,
      data: {
        txRef: donation.txRef,
        provider: donation.provider,
        amount: donation.amount,
        currency: donation.currency,
        status: donation.status,
        donorType: donation.donorType,
      },
    });
  } catch (error) {
    return sendError(res, error);
  }
}