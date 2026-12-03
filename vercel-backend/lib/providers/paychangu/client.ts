import { getConfig } from '@/lib/config';
import { PaymentError } from '@/lib/utils/errors';
import { logger } from '@/lib/utils/logger';
import type {
  PayChanguCheckoutRequest,
  PayChanguCheckoutResponse,
  PayChanguStatusResponse,
} from './types';

export class PayChanguClient {
  private baseUrl: string;
  private secretKey: string;

  constructor() {
    const config = getConfig();
    this.baseUrl = config.PAYCHANGU_API_URL;
    this.secretKey = config.PAYCHANGU_SECRET_KEY;
  }

  private async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.secretKey}`,
        ...(options.headers || {}),
      },
    });

    if (!response.ok) {
      const text = await response.text();
      logger.error('PayChangu API error', { status: response.status, path, body: text });
      throw new PaymentError(`Payment provider error: ${response.status}`);
    }

    return response.json() as Promise<T>;
  }

  async createCheckout(data: PayChanguCheckoutRequest): Promise<PayChanguCheckoutResponse> {
    return this.request<PayChanguCheckoutResponse>('/checkout', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getStatus(txRef: string): Promise<PayChanguStatusResponse> {
    return this.request<PayChanguStatusResponse>(`/tx/verify/${txRef}`, {
      method: 'GET',
    });
  }
}