import { z } from 'zod';

const envSchema = z.object({
  PAYCHANGU_SECRET_KEY: z.string().min(1),
  PAYCHANGU_PUBLIC_KEY: z.string().min(1),
  PAYCHANGU_WEBHOOK_SECRET: z.string().min(1),
  PAYCHANGU_API_URL: z.string().url().default('https://api.paychangu.com'),
  ALLOWED_ORIGIN: z.string().default('*'),
  ENVIRONMENT: z.enum(['development', 'production']).default('production'),
});

type Env = z.infer<typeof envSchema>;

let cachedEnv: Env | null = null;

export function getConfig(): Env {
  if (cachedEnv) return cachedEnv;

  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    console.error('[Config] Missing environment variables:', result.error.format());
    throw new Error('Server misconfigured. Check environment variables.');
  }

  cachedEnv = result.data;
  return cachedEnv;
}