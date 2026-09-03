# Rule 06: Security & Privacy Governance

## 1. Zero Personal Data Exposure (PII Protection)
- **Strict Prohibition**: Never store, display, or commit personal residential addresses, personal telephone numbers, date of birth, family details, or government IDs.
- **Single Public Contact Point**: Only the official CSJMU institutional email (`gayatrirajpoot@csjmu.ac.in`) and the Department of IT / UIET office address are permissible for public display.
- **Harvesting Mitigation**: Implement text obfuscation (e.g. CSS directional reversing or JavaScript mailto injection) to protect the institutional email address from automated harvester bots.

## 2. Secrets & Git Repository Cleanliness
- **Zero Secrets Policy**: Never commit `.env` files, API tokens, webhook URLs, or SSH keys to the Git repository.
- **Pre-commit Inspection**: Inspect all changed files before staging to ensure no secrets or sensitive build keys are included.
- **Environment Separation**: If contact proxy services are used, credentials must exist solely within host-level environment secrets.

## 3. Web & Runtime Hardening
- **Input Sanitization**: Client forms must strictly strip HTML, JavaScript, and malicious characters.
- **Honeypot & Rate Limiting**: All client inquiry interfaces must feature invisible honeypot fields and client-side cooldown counters to prevent automated spam loops.
- **Content Security Policy (CSP)**: Ensure markup and server configurations enforce strict CSP without arbitrary `unsafe-eval`.
- **Self-Hosted Assets**: Prevent external tracking and DNS compromise by self-hosting webfonts and icon assets rather than relying on third-party CDNs.
