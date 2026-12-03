const SENSITIVE_KEYS = ['secret', 'key', 'token', 'password', 'authorization'];

function redact(obj: unknown): unknown {
  if (typeof obj !== 'object' || obj === null) return obj;
  const redacted: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    if (SENSITIVE_KEYS.some(s => key.toLowerCase().includes(s))) {
      redacted[key] = '[REDACTED]';
    } else if (typeof value === 'object' && value !== null) {
      redacted[key] = redact(value);
    } else {
      redacted[key] = value;
    }
  }
  return redacted;
}

export const logger = {
  info: (message: string, data?: unknown) => {
    console.log(JSON.stringify({ level: 'info', message, data: redact(data), ts: new Date().toISOString() }));
  },
  warn: (message: string, data?: unknown) => {
    console.warn(JSON.stringify({ level: 'warn', message, data: redact(data), ts: new Date().toISOString() }));
  },
  error: (message: string, data?: unknown) => {
    console.error(JSON.stringify({ level: 'error', message, data: redact(data), ts: new Date().toISOString() }));
  },
};