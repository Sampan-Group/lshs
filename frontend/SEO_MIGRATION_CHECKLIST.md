# LSHS Domain Migration Checklist & URL Redirect Mapping

**Current production domain:** `https://cips.lshs.co.uk`  
**Future primary domain:** `https://lshs.co.uk`  
**CRM subdomain (unchanged, non-indexed):** `https://crm.lshs.co.uk`

> [!IMPORTANT]
> Do **not** activate domain redirects, change DNS, modify CRM settings, or switch `NEXT_PUBLIC_SITE_URL` to `https://lshs.co.uk` until migration day.

---

## 1. Old-to-New URL Redirect Mapping (301 Permanent)

All public routes preserve their exact path structure during migration from `https://cips.lshs.co.uk` to `https://lshs.co.uk`:

| Old URL (`cips.lshs.co.uk`) | New URL (`lshs.co.uk`) | Status | Notes |
| --- | --- | --- | --- |
| `https://cips.lshs.co.uk/` | `https://lshs.co.uk/` | 301 | Primary homepage |
| `https://cips.lshs.co.uk/courses` | `https://lshs.co.uk/courses` | 301 | CIPS courses overview |
| `https://cips.lshs.co.uk/brochure` | `https://lshs.co.uk/brochure` | 301 | Dedicated brochure download page |
| `https://cips.lshs.co.uk/courses/level-4-certificate` | `https://lshs.co.uk/courses/level-4-certificate` | 301 | Flagship CIPS Level 4 Diploma |
| `https://cips.lshs.co.uk/courses/level-2-certificate` | `https://lshs.co.uk/courses/level-2-certificate` | 301 | Course detail route |
| `https://cips.lshs.co.uk/courses/level-3-certificate` | `https://lshs.co.uk/courses/level-3-certificate` | 301 | Course detail route |
| `https://cips.lshs.co.uk/courses/level-5-certificate` | `https://lshs.co.uk/courses/level-5-certificate` | 301 | Course detail route |
| `https://cips.lshs.co.uk/courses/level-6-certificate` | `https://lshs.co.uk/courses/level-6-certificate` | 301 | Course detail route |
| `https://cips.lshs.co.uk/about` | `https://lshs.co.uk/about` | 301 | About LSHS |
| `https://cips.lshs.co.uk/contact` | `https://lshs.co.uk/contact` | 301 | Contact & admissions |
| `https://cips.lshs.co.uk/apprenticeships` | `https://lshs.co.uk/apprenticeships` | 301 | Apprenticeships overview |
| `https://cips.lshs.co.uk/apprenticeships/level-2` … `level-6` | `https://lshs.co.uk/apprenticeships/level-2` … `level-6` | 301 | Apprenticeship levels |
| `https://cips.lshs.co.uk/contextual-learning-assessment` | `https://lshs.co.uk/contextual-learning-assessment` | 301 | Readiness assessment |
| `https://cips.lshs.co.uk/cips-assessment` | `https://lshs.co.uk/contextual-learning-assessment` | 301 | Legacy broken nav path |
| `https://cips.lshs.co.uk/privacy` | `https://lshs.co.uk/privacy` | 301 | Privacy Policy |
| `https://cips.lshs.co.uk/terms` | `https://lshs.co.uk/terms` | 301 | Terms & Conditions |
| `https://cips.lshs.co.uk/refund` | `https://lshs.co.uk/refund` | 301 | Return & Refund Policy |
| `https://cips.lshs.co.uk/sitemap.xml` | `https://lshs.co.uk/sitemap.xml` | 301 | Dynamic sitemap |
| `https://cips.lshs.co.uk/robots.txt` | `https://lshs.co.uk/robots.txt` | 301 | Dynamic robots |

### Excluded / Unchanged Routes
- `https://crm.lshs.co.uk/*` — Remains on its own subdomain; do not redirect to `lshs.co.uk`.
- `/dashboard/*`, `/signin`, `/pay/*`, `/api/*`, `/alumni` — Marked `noindex, nofollow` and excluded from `sitemap.xml`.

---

## 2. Pre-Migration Checklist

- [ ] Verify both `https://cips.lshs.co.uk` and `https://lshs.co.uk` are verified properties in Google Search Console (using `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel if needed).
- [ ] Confirm SSL certificates are provisioned in Vercel for `lshs.co.uk` and `www.lshs.co.uk`.
- [ ] Confirm `https://crm.lshs.co.uk` DNS and CORS/auth settings are independent and will not be disrupted.
- [ ] Back up current Google Search Console performance baseline (clicks, impressions, indexed pages).

---

## 3. Migration-Day Execution Steps

1. **Update Environment Variable in Vercel:**
   - Set `NEXT_PUBLIC_SITE_URL=https://lshs.co.uk` in Vercel Project Settings -> Environment Variables (Production).
   - Optionally set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token>` if using meta tag verification.
2. **Switch Primary Domain & DNS:**
   - Point `lshs.co.uk` (apex A/ALIAS) and `www.lshs.co.uk` (CNAME) to Vercel as instructed in the Vercel Domains dashboard.
   - Set `https://lshs.co.uk` as the Primary Domain in Vercel.
3. **Redeploy Production:**
   - Trigger a production redeploy so `SITE_URL`, canonical URLs, Open Graph URLs, JSON-LD `@id`/`url`, `sitemap.xml`, and `robots.txt` all resolve to `https://lshs.co.uk`.
4. **Enable Host-Level 301 Redirects:**
   - Configure `cips.lshs.co.uk` in Vercel Domains to **301 Permanent Redirect** to `https://lshs.co.uk` (preserving path and query string).
   - Configure `www.lshs.co.uk` to **301 Permanent Redirect** to `https://lshs.co.uk`.
5. **Google Search Console:**
   - Submit `https://lshs.co.uk/sitemap.xml` in the `lshs.co.uk` Search Console property.
   - Run the **Change of Address** tool from `cips.lshs.co.uk` to `lshs.co.uk`.

---

## 4. Post-Migration Verification

- [ ] `curl -I https://cips.lshs.co.uk/` returns `301` -> `https://lshs.co.uk/`.
- [ ] `curl -I https://cips.lshs.co.uk/courses/level-4-certificate` returns `301` -> `https://lshs.co.uk/courses/level-4-certificate`.
- [ ] `https://lshs.co.uk/robots.txt` lists `Sitemap: https://lshs.co.uk/sitemap.xml`.
- [ ] `https://lshs.co.uk/sitemap.xml` contains `https://lshs.co.uk/...` URLs only.
- [ ] View-source on `/`, `/courses/level-4-certificate`, `/about`, and `/contact` confirms self-referencing `<link rel="canonical" href="https://lshs.co.uk/...">` and updated JSON-LD URLs.
- [ ] Test CRM login (`/signin`, `/dashboard`), payment links (`/pay/[token]`), enquiry form, and brochure modal.
