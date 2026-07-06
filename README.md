# zalo-zns-sdk

Zalo ZBS Template Message SDK for TypeScript/JavaScript.

Full coverage of Zalo ZBS Template Message API: template management, send by phone (plain/hash/RSA), send by UID, status/quota/quality, and rating.

## Install

```bash
npm install zalo-zns-sdk
```

## Quick Start

```typescript
import { ZaloClient } from "zalo-zns-sdk";

const client = new ZaloClient({
  appId: "your_app_id",
  secretKey: "your_secret_key",
  accessToken: "your_access_token",
});

// Send by phone
const result = await client.messagePhone.send({
  phone: "0912345678",
  templateId: "433555",
  templateData: {
    customer_name: "Nguyen Van A",
    order_id: "12345",
  },
});
```

## API Reference

### Template Management

```typescript
// List templates
const templates = await client.template.list({ offset: 0, limit: 10 });

// Get template detail
const detail = await client.template.detail({ templateId: "12345" });

// Upload image
const image = await client.template.uploadImage(fileStream);

// Get customer rating info
const rating = await client.template.getRating({ templateId: "12345" });
```

### Send by Phone

```typescript
// Plain phone (auto-normalized to 84xxxxxxxxx)
await client.messagePhone.send({
  phone: "0912345678",
  templateId: "433555",
  templateData: { key: "value" },
  trackingId: "optional-tracking-id",
});

// Hash phone (SHA256)
await client.messagePhone.sendHash({
  hash: "sha256_hash_of_phone",
  templateId: "433555",
  templateData: { key: "value" },
});

// RSA encrypted
await client.messagePhone.sendEncrypted({
  phone: "0912345678",
  templateId: "433555",
  templateData: { key: "value" },
});
```

### RSA Key Management

```typescript
// Generate new RSA key pair
await client.rsa.generateKey();

// Get existing public key
const { public_key } = await client.rsa.getKey();
```

### Send by UID

```typescript
await client.messageUID.send({
  userId: "3485904339058348590",
  templateId: "433555",
  templateData: { key: "value" },
});
```

### Status & Quality

```typescript
// Get message status
const status = await client.status.getMessage({ messageId: "msg_123" });

// Get remaining quota
const quota = await client.status.getQuota();

// Get sending quality
const quality = await client.status.getQuality({ oaId: "oa_123" });
```

## Phone Utilities

```typescript
import { normalizePhone, isValidPhone, hashPhone } from "zalo-zns-sdk";

normalizePhone("0912345678"); // "84912345678"
isValidPhone("0912345678");   // true
hashPhone("0912345678");      // SHA256 hex string
```

## Error Handling

```typescript
import { ZaloError, ZaloErrorCode } from "zalo-zns-sdk";

try {
  await client.messagePhone.send({ ... });
} catch (error) {
  if (error instanceof ZaloError) {
    if (error.code === ZaloErrorCode.EXCEEDED_LIMIT) {
      // Handle rate limit
    }
    console.log(error.message);  // Human-readable message
    console.log(error.raw);      // Full API response
  }
}
```

## Configuration

```typescript
const client = new ZaloClient({
  appId: "your_app_id",
  secretKey: "your_secret_key",
  accessToken: "your_access_token",
  timeout: 30000,    // Request timeout (default: 30s)
  retries: 3,        // Retry count for 429/5xx (default: 3)
});
```

## License

MIT
