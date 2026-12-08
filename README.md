# Akash Lavish Resort

Resort website with packages, stays, a cart and booking requests. Next.js (App Router), React,
TypeScript, Motion, Lenis. Node.js 22.18 or newer (`npm test` reads TypeScript directly).

## Commands
On Windows PowerShell, use `npm.cmd` if scripts are blocked.

| Command                    | Purpose                                              |
| -------------------------- | ---------------------------------------------------- |
| `npm install`              | Install dependencies                                 |
| `npm run dev`              | Development server (do not judge speed here)         |
| `npm run build`            | Production build                                     |
| `npm start`                | Serve the production build                           |
| `npm test`                 | Check the price calculations                         |
| `npm run lint`             | ESLint                                               |
| `npm run typecheck`        | TypeScript check                                     |
| `npm run media`            | Rebuild web images from the originals (needs ffmpeg) |
| `npm run media -- --video` | Also re-encode the video loops                       |

Copy `.env.example` to `.env.local` and fill it in.

## Booking layer (ready for a CRM)

- `src/lib/booking/catalog.ts`: the only way pages read packages, stays and rates
- `src/lib/booking/availability.ts`: always "on request" until a calendar is connected
- `src/lib/booking/service.ts`: every booking and enquiry; add the CRM write here

A database can feed these without changing page layouts. Pages read rates directly today, so
that switch also means loading them asynchronously.

Security and firewall steps: `docs/firewall-setup.md`.

## Where to change things
| What                                  | File                    |
| ------------------------------------- | ----------------------- |
| Packages, inclusions, add-ons         | `src/data/packages.ts`  |
| Stays, rates, extra bed               | `src/data/stays.ts`     |
| How totals are worked out             | `src/lib/pricing.ts`    |
| Contact details, address              | `src/data/resort.ts`    |
| FAQ (also feeds the chat assistant)   | `src/data/faq.ts`       |
| Chat keywords                         | `src/data/knowledge.ts` |
| Guest reviews (genuine only)          | `src/data/reviews.ts`   |
| Gallery order and captions            | `src/data/gallery.ts`   |

Pages, the chat assistant, `/llms.txt` and the server's price check all read the same data.
Run `npm test` after changing any price.

`public/images/` holds the originals. The site serves optimised copies from `public/media/` and
`public/videos/`; `.vercelignore` keeps the originals out of a Vercel upload.

Open items: [INFO-NEEDED.md](INFO-NEEDED.md).
