# Security & Privacy Policy

## 1. Core Principles
The web platform for Gayatri Rajpoot is engineered under a **Zero-Trust, Privacy-First Academic Architecture**.
As an institutional faculty website, it handles public academic dissemination while strictly safeguarding institutional integrity and personal privacy.

---

## 2. Personal Identifiable Information (PII) Protection
- **Zero Residential / Personal Data Exposure**: Under no circumstances will residential addresses, personal phone numbers, date of birth, family information, or personal financial identifiers be collected, stored, or exposed.
- **Institutional Email Verification**: The only authorized contact address displayed publicly is the official institutional address: `gayatrirajpoot@csjmu.ac.in`.
- **Harvesting Protection**: Institutional email links in public DOM will implement obfuscation/anti-scraping protection against automated spam bot crawlers.

---

## 3. Secret Management & Version Control Hygiene
- **Never Commit Secrets**: No API keys, server tokens, email service credentials, SSH keys, or environment files (`.env`, `.env.*`) will ever be committed to Git.
- **Pre-commit Checks**: All staged files are verified prior to commit for accidental token inclusion.
- **Secret Separation**: Any external service integrations (e.g. contact dispatchers or analytics) must rely on serverless proxy endpoints or environment variables managed strictly in the hosting platform's secure vault.

---

## 4. Content Security Policy (CSP) & HTTP Headers
When deployed to production, the static hosting environment must be configured with robust HTTP security headers:

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self';
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
```

---

## 5. Contact Interface Hardening
Any interactive communication element (e.g., academic collaboration inquiry modal):
1. **Client-Side Input Sanitization**: All text inputs must be sanitized to neutralize HTML injection, script tags, and SQL/NoSQL payload strings.
2. **Bot & Spam Mitigation**:
   - Implementation of invisible honeypot fields.
   - Client-side rate-limiting / cooldown timers (e.g., maximum 1 transmission per 60 seconds per client).
3. **No Direct Database Exposure**: Forms will not query internal databases directly; communications will route through stateless, rate-limited edge functions or direct verified mailto triggers.

---

## 6. Dependency & Third-Party Library Integrity
- **Local Asset Hosting**: Fonts, icons, and shaders must be self-hosted locally within the project assets to eliminate third-party CDN supply-chain interception and user tracking.
- **Subresource Integrity (SRI)**: If any external script is deemed strictly necessary, it must include cryptographic SRI hashes (`integrity="sha384-..."`).
- **Routine Audits**: Continuous vulnerability screening via `npm audit` on all development and production dependencies.

---

## 7. WebGL & 3D Resource Security
- **Context Loss Recovery**: WebGL canvas contexts must gracefully handle `webglcontextlost` events without crashing the browser or leaking memory buffers.
- **Resource Limits**: Shaders and buffer allocations must be capped to prevent GPU denial-of-service or memory exhaustion on client machines.
