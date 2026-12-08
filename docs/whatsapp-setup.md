# WhatsApp

## What works now

Every WhatsApp button opens `https://wa.me/919886421299` with a prefilled message. No setup or API key is needed.

## Not built

`src/app/api/whatsapp/webhook/route.ts` returns "501 Not Implemented". Automated replies through the WhatsApp Business Platform would need a Meta business account, a verified number, an access token and request signature checks.
