export interface PayChanguCheckoutRequest {
  tx_ref: string;
  amount: number;
  currency: string;
  redirect_url: string;
  customer?: {
    name?: string;
    email?: string;
  };
  meta?: Record<string, string>;
}

export interface PayChanguCheckoutResponse {
  status: string;
  message?: string;
  data?: {
    checkout_url: string;
    tx_ref: string;
  };
}

export interface PayChanguWebhookPayload {
  event: string;
  data: {
    tx_ref: string;
    amount: number;
    currency: string;
    status: string;
    customer?: {
      name?: string;
      email?: string;
    };
  };
}

export interface PayChanguStatusResponse {
  status: string;
  data?: {
    tx_ref: string;
    amount: number;
    currency: string;
    status: string;
  };
}