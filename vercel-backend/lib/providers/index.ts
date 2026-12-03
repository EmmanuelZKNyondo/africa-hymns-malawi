import type { PaymentProvider } from './types';
import { PayChanguProvider } from './paychangu';

const providers: Record<string, PaymentProvider> = {
  paychangu: new PayChanguProvider(),
  // Future providers:
  // 'tnm-mpamba': new TnmMpambaProvider(),
  // 'airtel-money': new AirtelMoneyProvider(),
};

export function getProvider(name: string): PaymentProvider {
  const provider = providers[name.toLowerCase()];
  if (!provider) {
    throw new Error(`Unknown payment provider: ${name}`);
  }
  return provider;
}

export function listProviders(): string[] {
  return Object.keys(providers);
}

export type { PaymentProvider } from './types';