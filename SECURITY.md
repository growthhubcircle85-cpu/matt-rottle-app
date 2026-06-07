# Security Headers for Matt'Rottle

## Content Security Policy (CSP)
Add this meta tag to index.html:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'none';
```

## Additional Security Headers (for hosting provider)

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

## What These Do:
- **CSP**: Prevents XSS attacks, controls what scripts/styles can load
- **X-Content-Type-Options**: Prevents MIME type sniffing
- **X-Frame-Options**: Prevents clickjacking (site can't be embedded in iframes)
- **X-XSS-Protection**: Enables browser XSS filter
- **Referrer-Policy**: Controls how much referrer info is shared
- **Permissions-Policy**: Blocks unnecessary permissions (camera, mic, location)
- **HSTS**: Forces HTTPS connections
