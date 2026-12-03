import type {
  PaymentProvider,
  CreatePaymentParams,
  CreatePaymentResult,
  WebhookPayload,
  PaymentStatus,
  PaymentStatusResult,
} from '../types';
import { PayChanguClient } from './client';
import { verifyPayChanguWebhook } from './verify';
import type { PayChanguWebhookPayload } from './types';
import { ValidationError } from '@/lib/utils/errors';
import { logger } from '@/lib/utils/logger';

function mapStatus(status: string): PaymentStatus {
  switch (status.toLowerCase()) {
    case 'success':
    case 'completed':
      return 'completed';
    case 'pending':
    case 'processing':
      return 'processing';
    case 'failed':
      return 'failed';
    case 'cancelled':
    case 'abandoned':
      return 'cancelled';
    default:
      return 'pending';
  }
}

export class PayChanguProvider implements PaymentProvider {
  readonly name = 'paychangu';
  private client = new PayChanguClient();

  async createPayment(params: CreatePaymentParams): Promise<CreatePaymentResult> {
    const response = await this.client.createCheckout({
      tx_ref: params.txRef,
      amount: params.amount,
      currency: params.currency,
      redirect_url: params.returnUrl,
      customer: params.donorName ? { name: params.donorName } : undefined,
      meta: {
        donor_type: params.donorType,
        ...(params.donorContact ? { donor_contact: params.donorContact } : {}),
      },
    });

    if (!response.data?.checkout_url) {
      throw new Error('PayChangu did not return a checkout URL');
    }

    logger.info('PayChangu checkout created', { txRef: params.txRef });

    return {
      provider: this.name,
      txRef: params.txRef,
      checkoutUrl: response.data.checkout_url,
    };
  }

  async verifyWebhook(
    headers: Record<string, string>,
    body: unknown,
  ): Promise<WebhookPayload> {
    const signature = headers['x-paychangu-signature'] || headers['signature'];
    verifyPayChanguWebhook(signature, body);

    const payload = body as PayChanguWebhookPayload;

    if (!payload?.data?.tx_ref) {
      throw new ValidationError('Invalid webhook payload structure');
    }

    return {
      provider: this.name,
      txRef: payload.data.tx_ref,
      status: mapStatus(payload.data.status),
      amount: payload.data.amount,
      currency: payload.data.currency,
      rawPayload: payload,
    };
  }

  async getPaymentStatus(txRef: string): Promise<PaymentStatusResult> {
    const response = await this.client.getStatus(txRef);

    if (!response.data) {
      throw new Error('PayChangu did not return status data');
    }

    return {
      provider: this.name,
      txRef: response.data.tx_ref,
      status: mapStatus(response.data.status),
      amount: response.data.amount,
      currency: response.data.currency,
    };
  }
}