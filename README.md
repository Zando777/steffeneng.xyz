# Alex Builds Beyond - Personal Portfolio

Personal portfolio website hosted on AWS S3 with Cloudflare CDN.

**Live site:** https://steffeneng.xyz

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn-ui
- **Hosting:** AWS S3 (static website hosting)
- **CDN/DNS/SSL:** Cloudflare (free tier)
- **Domain Registrar:** Namecheap

## Hosting Architecture

```
User Request
     |
     v
Cloudflare (DNS + CDN + SSL)
     |
     v (HTTP)
AWS S3 Static Website
(steffeneng.xyz bucket)
```

### How It Works

1. **Cloudflare** handles DNS resolution, SSL termination, and CDN caching
2. **S3** serves the static files (HTML, CSS, JS, images)
3. SSL mode is set to **Flexible** (HTTPS user-to-Cloudflare, HTTP Cloudflare-to-S3)

## Development

### Prerequisites

- Node.js & npm
- AWS CLI configured with `AlexSteffen` profile

### Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

### Deployment

Deploy changes to production:

```bash
npm run deploy
```

This command:
1. Builds the project (`vite build`)
2. Syncs the `dist/` folder to S3

### Manual Deployment

If you need to deploy manually:

```bash
# Build
npm run build

# Sync to S3
aws s3 sync dist/ s3://steffeneng.xyz --delete --profile AlexSteffen
```

## AWS Configuration

### S3 Bucket Details

- **Bucket name:** `steffeneng.xyz`
- **Region:** `ap-southeast-2` (Sydney)
- **AWS Account:** `890742564698` (AlexSteffen profile)
- **Website endpoint:** `http://steffeneng.xyz.s3-website-ap-southeast-2.amazonaws.com`

### S3 Bucket Settings

- Static website hosting: Enabled
- Index document: `index.html`
- Error document: `index.html` (for SPA routing)
- Public access: Enabled
- Bucket policy: Public read for all objects

### Bucket Policy

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::steffeneng.xyz/*"
    }
  ]
}
```

## Cloudflare Configuration

### DNS Records

| Type  | Name | Content | Proxy |
|-------|------|---------|-------|
| CNAME | @    | steffeneng.xyz.s3-website-ap-southeast-2.amazonaws.com | Proxied |
| CNAME | www  | steffeneng.xyz | Proxied |
| MX    | @    | (Namecheap email forwarding records) | DNS only |
| TXT   | @    | SPF record for email | DNS only |

### SSL/TLS Settings

- **Encryption mode:** Flexible
- **Always Use HTTPS:** Recommended to enable
- **Automatic HTTPS Rewrites:** Recommended to enable

### Nameservers

Domain nameservers (configured at Namecheap):
- `teresa.ns.cloudflare.com`
- `toby.ns.cloudflare.com`

## Costs

This setup is **free**:

| Service | Cost |
|---------|------|
| S3 Storage | Free tier (5GB) / ~$0.023/GB after |
| S3 Requests | Free tier (20k GET/month) / minimal after |
| Cloudflare | Free forever |
| Domain | ~$1-10/year depending on TLD |

For a personal portfolio, expect **under $1/month** after AWS free tier expires.

## Troubleshooting

### Site not loading / DNS errors

1. Check Cloudflare DNS records are correct
2. Verify nameservers at Namecheap point to Cloudflare
3. Flush local DNS cache:
   ```bash
   sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
   ```

### 522 Connection Timed Out

Cloudflare can't reach S3. Check:
- SSL mode is set to **Flexible** (not Full)
- S3 bucket website hosting is enabled
- S3 bucket is publicly accessible

### 404 NoSuchBucket

CNAME is pointing to wrong bucket. Ensure target is:
```
steffeneng.xyz.s3-website-ap-southeast-2.amazonaws.com
```

### Changes not appearing

1. Ensure you ran `npm run deploy`
2. Clear Cloudflare cache: Caching > Configuration > Purge Everything
3. Hard refresh browser (Cmd+Shift+R)

## Useful Commands

```bash
# Check AWS CLI profile
aws sts get-caller-identity --profile AlexSteffen

# List bucket contents
aws s3 ls s3://steffeneng.xyz --profile AlexSteffen

# Test S3 endpoint directly
curl -I http://steffeneng.xyz.s3-website-ap-southeast-2.amazonaws.com

# Check DNS resolution
dig steffeneng.xyz
```

## Future Improvements

- [ ] Set up GitHub Actions for automatic deployment on push
- [ ] Add Cloudflare Page Rules for caching optimisation
- [ ] Configure custom error pages
- [ ] Add Cloudflare Analytics
