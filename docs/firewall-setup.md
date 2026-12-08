# Switching on a web application firewall

For the person deploying the site. A firewall sits in front of the website and blocks attacks and
floods before they reach it. Pick **one** of the two routes below. Menu names change now and then,
so if one is missing, search the provider's dashboard for the heading.

## Already built into the site

- Security headers: content policy, HTTPS-only (HSTS), no framing, strict referrer (`next.config.ts`)
- Form checks: same-site only, size limit, input cleaning, hidden bot trap (`src/lib/server/security.ts`)
- Rate limit: 8 submissions per visitor per 10 minutes, per server instance
- Bot check: Cloudflare Turnstile, off until you add keys (below)

The rate limit is held in each server's memory. On hosts that run many instances it is only a
first line, which is why the firewall rule below matters.

## Route A: Cloudflare (works with any host)

1. Create a Cloudflare account, add your domain and change the nameservers at your registrar.
2. In **DNS**, point the domain to your host with the record **Proxied** (orange cloud).
3. In **SSL/TLS**, set the mode to **Full (strict)**, and turn on **Always Use HTTPS**.
4. In **Security → WAF**, turn on the **Cloudflare Managed Ruleset** (the free ruleset on free plans).
5. Add a **rate limiting rule**: path starts with `/api/`, more than 10 requests in 10 seconds from
   one IP, action **Block**.
6. Turn on **Bot Fight Mode** under **Security → Bots**, then send a test booking to make sure real
   requests still pass.

## Route B: Vercel Firewall (if the site is hosted on Vercel)

1. Open the project, then **Firewall**.
2. Turn on the managed rules offered on your plan.
3. Add a rate limit rule: request path starts with `/api/`, 10 requests per 60 seconds per IP,
   action **Deny**.
4. Keep **Attack Challenge Mode** off in normal use; switch it on only during an attack.

Do not put Cloudflare's proxy in front of Vercel as well unless you know you need it.

## Turnstile keys

1. Cloudflare dashboard → **Turnstile** → **Add widget**, and enter your domain.
2. Set the two values in the host's environment settings, then rebuild and redeploy:

   ```
   NEXT_PUBLIC_TURNSTILE_SITE_KEY=...   (public)
   TURNSTILE_SECRET_KEY=...             (secret: never put it in code)
   ```

3. Send a test enquiry and a test booking.

## After going live

- Set `NEXT_PUBLIC_SITE_URL` to the `https://` address and rebuild.
- Check the headers at <https://securityheaders.com>.
- Run `npm audit` monthly and update when it reports anything.
