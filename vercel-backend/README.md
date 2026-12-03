# Africa Hymns Backend

Serverless backend for payment processing (donations). Built on Vercel Functions.

## 🏗️ Architecture

```
api/
├── payments/create.ts     → Creates payment checkout session
├── status/[txRef].ts      → Checks payment status
└── webhooks/[provider].ts → Receives payment confirmations

lib/
├── providers/             → Payment provider implementations
│   ├── paychangu/         → PayChangu (Malawi)
│   └── _template/         → Copy this to add new providers
├── db/                    → Donation record storage
└── utils/                 → Shared helpers (errors, logger)
```

## 🚀 Setup

### 1. Install dependencies
```bash
cd vercel-backend
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and fill in your PayChangu credentials:
```bash
cp .env.example .env
```

### 3. Deploy to Vercel
```bash
npm install -g vercel
vercel login
vercel env add PAYCHANGU_SECRET_KEY production
vercel env add PAYCHANGU_PUBLIC_KEY production
vercel env add PAYCHANGU_WEBHOOK_SECRET production
vercel env add ALLOWED_ORIGIN production
vercel deploy --prod
```

### 4. Configure PayChangu webhook URL
In your PayChangu dashboard, set the webhook URL to:
```
https://your-app.vercel.app/api/webhooks/paychangu
```

## 🔌 API Endpoints

### Create Payment
```http
POST /api/payments/create
Content-Type: application/json

{
  "amount": 1000,
  "currency": "MWK",
  "donorType": "named",
  "donorName": "John Doe",
  "donorContact": "john@example.com",
  "returnUrl": "https://your-app.com/donation/success"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "txRef": "ah-don-abc123...",
    "checkoutUrl": "https://checkout.paychangu.com/...",
    "provider": "paychangu"
  }
}
```

### Check Status
```http
GET /api/status/:txRef
```

### Webhook (called by PayChangu)
```http
POST /api/webhooks/paychangu
X-PayChangu-Signature: <hmac-signature>
```

## ➕ Adding a New Payment Provider

1. Copy `lib/providers/paychangu/` to `lib/providers/<provider-name>/`
2. Implement the `PaymentProvider` interface from `lib/providers/types.ts`
3. Register it in `lib/providers/index.ts`
4. The webhook endpoint `/api/webhooks/<provider-name>` will automatically work

See `lib/providers/types.ts` for the interface contract.

## 🔒 Security

- **Secrets**: Never commit `.env`. All secrets in Vercel Environment Variables.
- **Webhooks**: HMAC signature verification on every webhook.
- **Validation**: Zod schemas validate all inputs.
- **Logging**: Sensitive data auto-redacted.
- **CORS**: Locked to your app's domain in production.

## 🧪 Testing

```bash
npm run dev          # Start local dev server
npm run typecheck    # Type-check without emitting
```

## 📦 Production Storage

The current implementation uses in-memory storage (for development). For production, replace `lib/db/donations.ts` with:
- **Vercel KV** (Redis) — simplest
- **Supabase** — if you want a full database
- **Prisma + PostgreSQL** — for relational queries

## 📄 License

Private — Africa Hymns project.