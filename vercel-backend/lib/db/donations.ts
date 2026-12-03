import type { PaymentStatus, DonorType } from '@/lib/providers/types';
import { logger } from '@/lib/utils/logger';

export interface DonationRecord {
  id: string;
  txRef: string;
  provider: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  donorType: DonorType;
  donorName?: string;
  donorContact?: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// STORAGE IMPLEMENTATION
// ============================================================
// This is an IN-MEMORY store for development. For production,
// replace with one of these:
//
// Option A: Vercel KV (Redis)
//   import { kv } from '@vercel/kv';
//   await kv.set(`donation:${txRef}`, record);
//   return kv.get(`donation:${txRef}`);
//
// Option B: Supabase
//   import { createClient } from '@supabase/supabase-js';
//   const db = createClient(url, key);
//   await db.from('donations').insert(record);
//
// Option C: PostgreSQL/MySQL via Prisma
//   import { PrismaClient } from '@prisma/client';
//   const prisma = new PrismaClient();
// ============================================================

const memoryStore = new Map<string, DonationRecord>();

export async function saveDonation(record: DonationRecord): Promise<void> {
  memoryStore.set(record.txRef, record);
  logger.info('Donation saved', { txRef: record.txRef, status: record.status });
}

export async function getDonation(txRef: string): Promise<DonationRecord | null> {
  return memoryStore.get(txRef) || null;
}

export async function updateDonationStatus(
  txRef: string,
  status: PaymentStatus,
): Promise<DonationRecord | null> {
  const existing = memoryStore.get(txRef);
  if (!existing) return null;

  const updated: DonationRecord = {
    ...existing,
    status,
    updatedAt: new Date().toISOString(),
  };
  memoryStore.set(txRef, updated);
  logger.info('Donation status updated', { txRef, status });
  return updated;
}