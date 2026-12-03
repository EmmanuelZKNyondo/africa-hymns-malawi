export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
export type DonorType = 'anonymous' | 'named';

export interface CreatePaymentParams {
  amount: number;
  currency: string;
  donorType: DonorType;
  donorName?: string;
  donorContact?: string;
  txRef: string;
  returnUrl: string;
}

export interface CreatePaymentResult {
  provider: string;
  txRef: string;
  checkoutUrl: string;
  expiresAt?: string;
}

export interface WebhookPayload {
  provider: string;
  txRef: string;
  status: PaymentStatus;
  amount: number;
  currency: string;
  rawPayload: unknown;
}

export interface PaymentStatusResult {
  provider: string;
  txRef: string;
  status: PaymentStatus;
  amount: number;
  currency: string;
}

export interface PaymentProvider {
  readonly name: string;
  createPayment(params: CreatePaymentParams): Promise<CreatePaymentResult>;
  verifyWebhook(headers: Record<string, string>, body: unknown): Promise<WebhookPayload>;
  getPaymentStatus(txRef: string): Promise<PaymentStatusResult>;
}